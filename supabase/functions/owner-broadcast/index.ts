import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.0";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
const esc=(s:string)=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return reply({error:"Method not allowed"},405);
 try{
  const url=Deno.env.get("SUPABASE_URL")??"",anon=Deno.env.get("SUPABASE_ANON_KEY")??"",service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")??"";
  if(!url||!anon||!service)return reply({error:"Server authentication is not configured."},500);
  const auth=req.headers.get("Authorization")??"";
  if(!auth.startsWith("Bearer "))return reply({error:"Authentication required."},401);
  const caller=createClient(url,anon,{global:{headers:{Authorization:auth}},auth:{persistSession:false,autoRefreshToken:false}});
  const {data:{user},error:userError}=await caller.auth.getUser();
  if(userError||!user)return reply({error:"Invalid or expired session."},401);
  const admin=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
  const {data:owner,error:ownerError}=await admin.from("profiles").select("platform_role").eq("id",user.id).maybeSingle();
  if(ownerError||owner?.platform_role!=="owner")return reply({error:"Only the NILORA platform owner can send announcements."},403);
  const payload=await req.json();
  const title=String(payload?.title??"").trim(),body=String(payload?.body??"").trim();
  const sendInApp=payload?.sendInApp===true,sendEmail=payload?.sendEmail===true;
  if(!title||title.length>120||!body||body.length>4000||(!sendInApp&&!sendEmail))return reply({error:"Invalid announcement. Check title, message, and delivery options."},400);
  let profileIds:string[]=[];let offset=0;
  while(true){const {data,error}=await admin.from("profiles").select("id").range(offset,offset+999);if(error)throw error;const page=data??[];profileIds.push(...page.map((p:any)=>p.id));if(page.length<1000)break;offset+=1000;if(offset>=20000)break;}
  let inAppSent=0;
  if(sendInApp){
   for(let i=0;i<profileIds.length;i+=500){
    const batch=profileIds.slice(i,i+500).map(user_id=>({user_id,title,body,kind:"system"}));
    if(!batch.length)continue;
    const {error}=await admin.from("notifications").insert(batch);if(error)throw error;inAppSent+=batch.length;
   }
  }
  let emailSent=0,emailFailed=0,emailConfigured=false,emailError:string|undefined;
  if(sendEmail){
   const key=Deno.env.get("RESEND_API_KEY")??"",from=Deno.env.get("RESEND_FROM_EMAIL")??"";
   emailConfigured=!!(key&&from);
   if(!emailConfigured)emailError="Set RESEND_API_KEY and RESEND_FROM_EMAIL in Supabase Edge Function secrets to enable email delivery.";
   else{
    const allowed=new Set(profileIds),emails:string[]=[];let page=1;
    while(true){const {data,error}=await admin.auth.admin.listUsers({page,perPage:1000});if(error)throw error;const users=data?.users??[];for(const u of users){if(allowed.has(u.id)&&u.email&&u.email_confirmed_at)emails.push(u.email)}if(users.length<1000)break;page++;if(page>20)break;}
    const html='<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:28px;color:#20251d"><div style="font-weight:800;letter-spacing:2px;color:#2f3d28">NILORA</div><h2 style="color:#2f3d28">'+esc(title)+'</h2><p style="line-height:1.8;white-space:pre-wrap">'+esc(body).replace(/\n/g,"<br>")+'</p><hr style="border:0;border-top:1px solid #e4e3d9;margin:28px 0"><small style="color:#687064">A platform announcement from NILORA.</small></div>';
    for(let i=0;i<emails.length;i+=100){
     const messages=emails.slice(i,i+100).map(to=>({from,to:[to],subject:title,html}));
     const response=await fetch("https://api.resend.com/emails/batch",{method:"POST",headers:{"Authorization":"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify(messages)});
     if(response.ok){emailSent+=messages.length}else{emailFailed+=messages.length;emailError="Email provider returned HTTP "+response.status;}
    }
   }
  }
  await admin.from("audit_events").insert({actor_id:user.id,action:"broadcast_sent",target_type:"platform",target_id:null,details:{title,body_length:body.length,in_app_sent:inAppSent,email_sent:emailSent,email_failed:emailFailed}});
  return reply({ok:true,recipientProfiles:profileIds.length,inAppSent,emailSent,emailFailed,emailConfigured,emailError});
 }catch(error){console.error("owner-broadcast error",error);return reply({error:error instanceof Error?error.message:"Unexpected server error"},500)}
});