(()=> {
"use strict";
const $=id=>document.getElementById(id), ownerEmail="moubarkahmed467@gmail.com";
const state={user:null,profile:null,days:30,analytics:null,events:[],settings:{timezone:"Africa/Cairo",daily_digest:false,farm_alerts:false,system_alerts:false}};
const fmt=n=>Number(n||0).toLocaleString("en-US");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const date=s=>s?new Date(s).toLocaleString("en-GB",{dateStyle:"medium",timeStyle:"short"}):"—";
function message(el,text,type=""){el.textContent=text;el.className="message "+type;el.classList.remove("hidden")}
function appMessage(text,type=""){message($("appMessage"),text,type)}
function showLogin(){ $("loginView").classList.remove("hidden");$("appView").classList.add("hidden");}
function showApp(){ $("loginView").classList.add("hidden");$("appView").classList.remove("hidden");}
function pageTitle(key){const labels={overview:"Overview",analytics:"Website Analytics",visitors:"Visitors & Activity",clicks:"Button Interactions",users:"Registered Users",farms:"Farms",activity:"Activity Logs",requests:"Requests",admins:"Admin Management",broadcast:"Broadcast",settings:"Settings"};return labels[key]||"Overview"}
function navigate(key){if(state.profile?.platform_role!=="owner"&&["requests","admins","broadcast","settings"].includes(key)){key="overview";appMessage("This section is available to the platform owner only.","error")}document.querySelectorAll(".page").forEach(x=>x.classList.toggle("active",x.dataset.page===key));document.querySelectorAll(".nav button").forEach(x=>x.classList.toggle("active",x.dataset.nav===key));$("topTitle").textContent=pageTitle(key);$("sidebar").classList.remove("open");$("mobileOverlay").classList.remove("show");if(key==="visitors")renderVisitors();if(key==="clicks")renderClicks();if(key==="users")loadUsers();if(key==="farms")loadFarms();if(key==="activity")loadActivity();if(key==="settings")loadSettings();if(key==="requests")loadRequests();if(key==="admins")loadAdmins();}
function chart(data){if(!data?.length)return '<div class="empty">No analytics data for this period yet.</div>';const max=Math.max(1,...data.flatMap(x=>[+x.views||0,+x.clicks||0]));return data.map(d=>{const v=Math.max(2,(+d.views||0)/max*100),c=Math.max(2,(+d.clicks||0)/max*100);const label=new Date(d.date+"T12:00:00").toLocaleDateString("en",{day:"numeric",month:"short"});return '<div class="bar-col" title="'+esc(label)+': '+fmt(d.views)+' views, '+fmt(d.clicks)+' clicks"><div class="bar-pair"><i class="bar" style="height:'+v+'%"></i><i class="bar click" style="height:'+c+'%"></i></div><span class="bar-label">'+esc(label)+'</span></div>'}).join("")}
function rowsList(items,labelKey,valueKey){if(!items?.length)return '<div class="empty">No recorded data yet.</div>';const max=Math.max(1,...items.map(x=>+x[valueKey]||0));return items.map(x=>'<div><div class="list-row"><span>'+esc(x[labelKey]||"Unlabeled")+'</span><b>'+fmt(x[valueKey])+'</b></div><div class="progress"><i style="width:'+Math.max(2,(+x[valueKey]||0)/max*100)+'%"></i></div></div>').join("")}
async function requireOwner(user){if(!user?.email)throw Error("Could not verify the signed-in account.");const {data,error}=await db.from("profiles").select("id,full_name,platform_role,account_status").eq("id",user.id).maybeSingle();if(error)throw error;if(!data||data.account_status!=="active"||!["owner","admin"].includes(data.platform_role)){if(data?.platform_role==="user"||!data){const fullName=user.user_metadata?.full_name||user.user_metadata?.name||user.user_metadata?.display_name||null;const {error:requestError}=await db.rpc("request_admin_access",{p_email:user.email,p_full_name:fullName});if(requestError)throw Error("Your account does not have admin access. We could not submit the access request: "+requestError.message);throw Error("Your admin access request has been submitted. The NILORA owner will review it. You can sign in again after approval.");}throw Error("This account is not authorized to access the NILORA admin workspace.");}state.user=user;state.profile=data;const isOwner=data.platform_role==="owner";document.querySelectorAll('[data-owner-only="true"]').forEach(el=>el.classList.toggle("hidden",!isOwner));$("welcome").textContent=(data.full_name||user.email)+(isOwner?" · Platform Owner":" · Platform Admin");showApp();await loadAll()}
async function checkSession(){const {data,error}=await db.auth.getSession();if(error)throw error;if(!data.session){showLogin();return}try{await requireOwner(data.session.user)}catch(e){await db.auth.signOut();showLogin();message($("loginMessage"),e.message,e.message.includes("request has been submitted")?"success":"error")}}
async function signInPassword(){const username=$("adminUsername").value.trim();const password=$("adminPassword").value;if(username!=="nilora2026"){message($("loginMessage"),"Invalid admin username.","error");return}if(!password){message($("loginMessage"),"Enter your admin password.","error");return}const b=$("passwordLoginBtn");b.disabled=true;b.textContent="Signing in…";const {data,error}=await db.auth.signInWithPassword({email:ownerEmail,password});b.disabled=false;b.textContent="Sign in";if(error){message($("loginMessage"),"Sign-in failed. Check the password or use the authorized Google account. "+error.message,"error");return}try{await requireOwner(data.user)}catch(e){await db.auth.signOut();message($("loginMessage"),e.message,e.message.includes("request has been submitted")?"success":"error")}}
async function signIn(){const b=$("googleLoginBtn");b.disabled=true;b.textContent="Connecting…";const {error}=await db.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+"/admin.html",queryParams:{prompt:"select_account"}}});if(error){message($("loginMessage"),error.message,"error");b.disabled=false;b.textContent="Continue with Google"}}
async function loadAnalytics(){const {data,error}=await db.rpc("get_site_analytics",{p_days:state.days});if(error)throw error;state.analytics=data;renderAnalytics()}
function renderAnalytics(){const d=state.analytics||{};["views","clicks","visitors","users","farms","users2","analyticsViews","analyticsClicks","analyticsVisitors","analyticsUsers"].forEach((id,i)=>{const key=["page_views","clicks","unique_visitors","users","farms","users","page_views","clicks","unique_visitors","users"][i];if($(id))$(id).textContent=fmt(d[key])});$("dailyChart").innerHTML=chart(d.daily||[]);$("analyticsChart").innerHTML=chart(d.daily||[]);$("periodLabel").textContent=state.days+" days";$("topPages").innerHTML=rowsList(d.top_pages,"page","views");$("topClicks").innerHTML=rowsList(d.top_clicks,"label","clicks");$("analyticsTopPages").innerHTML=rowsList(d.top_pages,"page","views");$("analyticsTopClicks").innerHTML=rowsList(d.top_clicks,"label","clicks");$("usersBar").style.width=(d.users?Math.min(100,d.users/Math.max(d.users,d.farms,1)*100):0)+"%"}
async function loadEvents(){const since=new Date(Date.now()-state.days*86400000).toISOString();const {data,error}=await db.from("site_analytics_events").select("event_name,page_path,element_label,visitor_id,created_at").gte("created_at",since).order("created_at",{ascending:false}).limit(1500);if(error)throw error;state.events=data||[]}
function renderVisitors(){const map=new Map();state.events.forEach(e=>{let v=map.get(e.visitor_id);if(!v){v={id:e.visitor_id,count:0,last:e.created_at,pages:new Set()};map.set(e.visitor_id,v)}v.count++;v.pages.add(e.page_path);if(new Date(e.created_at)>new Date(v.last))v.last=e.created_at});const q=($("visitorSearch").value||"").toLowerCase();const list=[...map.values()].filter(v=>(v.id+" "+[...v.pages].join(" ")).toLowerCase().includes(q));$("visitorCount").textContent=fmt(map.size)+" anonymous visitors";$("visitorRows").innerHTML=list.length?list.map(v=>'<tr><td><code>'+esc(v.id.slice(0,8))+'…</code></td><td>'+fmt(v.count)+'</td><td>'+fmt(v.pages.size)+'</td><td>'+esc(date(v.last))+'</td></tr>').join(""):'<tr><td colspan="4" class="empty">No visitors match this filter.</td></tr>'}
function renderClicks(){const clicks=state.events.filter(e=>e.event_name==="click");$("clickRows").innerHTML=clicks.length?clicks.slice(0,100).map(e=>'<tr><td>'+esc(e.element_label||"Unlabeled")+'</td><td><code>'+esc(e.page_path)+'</code></td><td>'+esc(date(e.created_at))+'</td></tr>').join(""):'<tr><td colspan="3" class="empty">No button or link clicks recorded yet.</td></tr>'}
async function loadUsers(){const host=$("userRows");host.innerHTML='<tr><td colspan="5" class="empty">Loading users…</td></tr>';const {data,error}=await db.from("profiles").select("id,full_name,role,organization,created_at,account_status").order("created_at",{ascending:false}).limit(200);if(error){host.innerHTML='<tr><td colspan="5" class="empty">'+esc(error.message)+'</td></tr>';return}host.innerHTML=data?.length?data.map(u=>'<tr><td>'+esc(u.full_name||"Unnamed user")+'</td><td>'+esc(u.role||"—")+'</td><td>'+esc(u.organization||"—")+'</td><td>'+esc(date(u.created_at))+'</td><td><span class="status-pill">'+esc(u.account_status||"active")+'</span></td></tr>').join(""):'<tr><td colspan="5" class="empty">No registered profiles yet.</td></tr>'}
async function loadFarms(){const host=$("farmRows");host.innerHTML='<tr><td colspan="6" class="empty">Loading farms…</td></tr>';const {data,error}=await db.from("farms").select("name,governorate,locality,area_feddan,water_source,created_at").order("created_at",{ascending:false}).limit(200);if(error){host.innerHTML='<tr><td colspan="6" class="empty">'+esc(error.message)+'</td></tr>';return}host.innerHTML=data?.length?data.map(f=>'<tr><td>'+esc(f.name)+'</td><td>'+esc(f.governorate||"—")+'</td><td>'+esc(f.locality||"—")+'</td><td>'+esc(f.area_feddan??"—")+'</td><td>'+esc(f.water_source||"—")+'</td><td>'+esc(date(f.created_at))+'</td></tr>').join(""):'<tr><td colspan="6" class="empty">No farms have been registered yet.</td></tr>'}
async function loadActivity(){const host=$("activityRows");host.innerHTML='<tr><td colspan="4" class="empty">Loading activity logs…</td></tr>';const {data,error}=await db.from("audit_events").select("action,target_type,target_id,created_at,details").order("created_at",{ascending:false}).limit(150);if(error){host.innerHTML='<tr><td colspan="4" class="empty">'+esc(error.message)+'</td></tr>';return}host.innerHTML=data?.length?data.map(a=>'<tr><td>'+esc(a.action)+'</td><td>'+esc(a.target_type||"—")+'</td><td>'+esc(a.target_id||"—")+'</td><td>'+esc(date(a.created_at))+'</td></tr>').join(""):'<tr><td colspan="4" class="empty">No audit events recorded yet.</td></tr>'}
async function loadSettings(){const {data,error}=await db.from("platform_settings").select("key,value").in("key",["admin_timezone","admin_notifications"]);if(error){appMessage("Settings could not be loaded: "+error.message,"error");return}for(const r of data||[]){if(r.key==="admin_timezone")state.settings.timezone=typeof r.value==="string"?r.value:"Africa/Cairo";if(r.key==="admin_notifications")state.settings={...state.settings,...(r.value||{})}}$("ownerName").value=state.profile?.full_name||"";$("ownerEmail").value=state.user?.email||"";$("ownerTimezone").value=state.settings.timezone||"Africa/Cairo";$("dailyDigest").checked=!!state.settings.daily_digest;$("farmAlerts").checked=!!state.settings.farm_alerts;$("systemAlerts").checked=!!state.settings.system_alerts;try{const {data}=await db.auth.mfa.listFactors();$("mfaStatus").textContent=(data?.totp?.some(x=>x.status==="verified")||data?.phone?.some(x=>x.status==="verified"))?"MFA enabled on this account":"MFA is not enabled on this account"}catch{$("mfaStatus").textContent="MFA status unavailable"}}
async function saveSettings(){const btn=$("saveSettings");btn.disabled=true;try{const fullName=$("ownerName").value.trim();if(!fullName)throw Error("Please enter your name.");const {error:profileError}=await db.from("profiles").update({full_name:fullName}).eq("id",state.user.id);if(profileError)throw profileError;const prefs={daily_digest:$("dailyDigest").checked,farm_alerts:$("farmAlerts").checked,system_alerts:$("systemAlerts").checked};const records=[{key:"admin_timezone",value:$("ownerTimezone").value,updated_by:state.user.id,description:"Owner dashboard timezone"},{key:"admin_notifications",value:prefs,updated_by:state.user.id,description:"Owner notification preferences"}];const {error}=await db.from("platform_settings").upsert(records,{onConflict:"key"});if(error)throw error;state.profile.full_name=fullName;state.settings={...prefs,timezone:$("ownerTimezone").value};$("welcome").textContent=fullName+" · Platform Owner";appMessage("Settings saved successfully.","success")}catch(e){appMessage("Could not save settings: "+e.message,"error")}finally{btn.disabled=false}}

async function loadRequests(){
 const adminHost=$("adminRequestRows"),supportHost=$("supportRequestRows");
 adminHost.innerHTML='<tr><td colspan="5" class="empty">Loading access requests…</td></tr>';
 supportHost.innerHTML='<tr><td colspan="6" class="empty">Loading support requests…</td></tr>';
 const [ar,sr]=await Promise.all([
  db.from("admin_access_requests").select("user_id,email,full_name,status,created_at").order("created_at",{ascending:false}).limit(200),
  db.from("support_tickets").select("id,user_id,subject,message,status,priority,created_at,profiles(full_name)").order("created_at",{ascending:false}).limit(200)
 ]);
 if(ar.error)adminHost.innerHTML='<tr><td colspan="5" class="empty">'+esc(ar.error.message)+'</td></tr>';
 else adminHost.innerHTML=ar.data?.length?ar.data.map(r=>'<tr><td>'+esc(r.full_name||"Unnamed user")+'</td><td>'+esc(r.email)+'</td><td><span class="status-pill">'+esc(r.status)+'</span></td><td>'+esc(date(r.created_at))+'</td><td>'+(r.status==="pending"?'<button class="btn primary" data-review="approve" data-user="'+esc(r.user_id)+'">Approve</button> <button class="btn" data-review="reject" data-user="'+esc(r.user_id)+'">Reject</button>':'—')+'</td></tr>').join(""):'<tr><td colspan="5" class="empty">No admin access requests.</td></tr>';
 if(sr.error)supportHost.innerHTML='<tr><td colspan="6" class="empty">'+esc(sr.error.message)+'</td></tr>';
 else supportHost.innerHTML=sr.data?.length?sr.data.map(t=>'<tr><td>'+esc(t.profiles?.full_name||t.user_id.slice(0,8))+'</td><td>'+esc(t.subject)+'</td><td style="max-width:280px;white-space:pre-wrap">'+esc(t.message)+'</td><td>'+esc(t.priority)+'</td><td><select data-ticket-status="'+esc(t.id)+'"><option value="open" '+(t.status==="open"?"selected":"")+'>Open</option><option value="in_progress" '+(t.status==="in_progress"?"selected":"")+'>In progress</option><option value="resolved" '+(t.status==="resolved"?"selected":"")+'>Resolved</option><option value="closed" '+(t.status==="closed"?"selected":"")+'>Closed</option></select></td><td><button class="btn" data-ticket-save="'+esc(t.id)+'">Save</button></td></tr>').join(""):'<tr><td colspan="6" class="empty">No support requests yet.</td></tr>';
}
async function loadAdmins(){
 const host=$("platformAdminRows");
 host.innerHTML='<tr><td colspan="5" class="empty">Loading administrators…</td></tr>';
 const {data,error}=await db.from("profiles")
  .select("id,full_name,platform_role,account_status,created_at")
  .eq("platform_role","admin")
  .order("created_at",{ascending:false})
  .limit(200);
 if(error){host.innerHTML='<tr><td colspan="5" class="empty">'+esc(error.message)+'</td></tr>';return}
 host.innerHTML=data?.length?data.map(a=>'<tr><td>'+esc(a.full_name||"Unnamed administrator")+'</td><td><span class="status-pill">Admin</span></td><td>'+esc(a.account_status||"active")+'</td><td>'+esc(date(a.created_at))+'</td><td><button class="btn danger" data-revoke-admin="'+esc(a.id)+'" data-admin-name="'+esc(a.full_name||"this administrator")+'">Revoke access</button></td></tr>').join(""):'<tr><td colspan="5" class="empty">No platform administrators have been added.</td></tr>';
}
async function revokeAdminAccess(userId,adminName){
 if(!confirm("Revoke platform admin access from "+adminName+"? Their account will return to the regular User role. This does not delete their account or data."))return;
 const {error}=await db.rpc("owner_revoke_admin_access",{p_user_id:userId});
 if(error){appMessage("Could not revoke admin access: "+error.message,"error");return}
 appMessage("Admin access revoked. The account is now a regular user.","success");
 await loadAdmins();
}
async function reviewAdminRequest(userId,decision){
 if(!confirm("Are you sure you want to "+decision+" this admin access request?"))return;
 const {error}=await db.rpc("owner_review_admin_request",{p_user_id:userId,p_decision:decision});
 if(error){appMessage("Could not review request: "+error.message,"error");return}
 appMessage("Admin access request "+(decision==="approve"?"approved.":"rejected."),"success");await loadRequests();
}
async function saveSupportStatus(id){
 const select=document.querySelector('[data-ticket-status="'+CSS.escape(id)+'"]');if(!select)return;
 const {error}=await db.from("support_tickets").update({status:select.value,updated_at:new Date().toISOString()}).eq("id",id);
 if(error){appMessage("Could not update request: "+error.message,"error");return}
 appMessage("Support request status updated.","success");
}
function updateBroadcastPreview(){
 $("broadcastPreviewTitle").textContent=$("broadcastTitle").value.trim()||"Your message title";
 $("broadcastPreviewBody").textContent=$("broadcastBody").value.trim()||"Your message will appear here.";
}
async function sendBroadcast(){
 const title=$("broadcastTitle").value.trim(),body=$("broadcastBody").value.trim(),sendInApp=$("broadcastInApp").checked,sendEmail=$("broadcastEmail").checked;
 const msg=$("broadcastMessage");msg.classList.add("hidden");
 if(!title||!body){message(msg,"Add a title and message before sending.","error");return}
 if(!sendInApp&&!sendEmail){message(msg,"Choose at least one delivery method.","error");return}
 if(!confirm("Send this announcement to all registered NILORA users? This action cannot be undone."))return;
 const btn=$("sendBroadcast");btn.disabled=true;btn.textContent="Sending…";
 try{
  const {data,error}=await db.functions.invoke("owner-broadcast",{body:{title,body,sendInApp,sendEmail}});
  if(error)throw error;
  const parts=[];
  if(sendInApp)parts.push((data.inAppSent??0)+" in-platform notifications");
  if(sendEmail)parts.push(data.emailConfigured?(data.emailSent??0)+" emails sent": "email delivery is not configured");
  const failed=data.emailFailed?"; "+data.emailFailed+" email(s) failed":"";
  message(msg,"Broadcast completed: "+parts.join(" · ")+failed,"success");
 }catch(e){message(msg,"Broadcast failed: "+(e.message||String(e)),"error")}
 finally{btn.disabled=false;btn.textContent="Send announcement"}
}

async function loadAll(){appMessage("Loading dashboard…");try{await Promise.all([loadAnalytics(),loadEvents()]);renderVisitors();renderClicks();appMessage("Data refreshed from Supabase.","success")}catch(e){appMessage("Some dashboard data could not be loaded: "+e.message,"error")}}
document.querySelectorAll("[data-nav]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.nav)));
$("googleLoginBtn").addEventListener("click",signIn);$("passwordLoginBtn").addEventListener("click",signInPassword);$("adminPassword").addEventListener("keydown",e=>{if(e.key==="Enter")signInPassword()});
$("logoutBtn").addEventListener("click",async()=>{await db.auth.signOut();showLogin()});
$("refreshBtn").addEventListener("click",loadAll);
$("range").addEventListener("change",async e=>{state.days=Number(e.target.value);await loadAll()});
$("visitorSearch").addEventListener("input",renderVisitors);
$("saveSettings").addEventListener("click",saveSettings);
$("refreshRequests").addEventListener("click",loadRequests);
$("adminRequestRows").addEventListener("click",e=>{const b=e.target.closest("[data-review]");if(b)reviewAdminRequest(b.dataset.user,b.dataset.review)});
$("refreshAdmins").addEventListener("click",loadAdmins);
$("platformAdminRows").addEventListener("click",e=>{const b=e.target.closest("[data-revoke-admin]");if(b)revokeAdminAccess(b.dataset.revokeAdmin,b.dataset.adminName)});
$("supportRequestRows").addEventListener("click",e=>{const b=e.target.closest("[data-ticket-save]");if(b)saveSupportStatus(b.dataset.ticketSave)});
$("broadcastTitle").addEventListener("input",updateBroadcastPreview);$("broadcastBody").addEventListener("input",updateBroadcastPreview);$("sendBroadcast").addEventListener("click",sendBroadcast);
$("mobileMenuBtn").addEventListener("click",()=>{$("sidebar").classList.add("open");$("mobileOverlay").classList.add("show")});
$("mobileOverlay").addEventListener("click",()=>{$("sidebar").classList.remove("open");$("mobileOverlay").classList.remove("show")});
const currentDate=$("currentDate");if(currentDate)currentDate.textContent=new Date().toLocaleDateString("en",{weekday:"long",year:"numeric",month:"long",day:"numeric"});
db.auth.onAuthStateChange((event,session)=>{if(event==="SIGNED_IN"&&session?.user)setTimeout(()=>checkSession().catch(e=>{showLogin();message($("loginMessage"),e.message,"error")}),0);if(event==="SIGNED_OUT")showLogin()});
checkSession().catch(e=>{showLogin();message($("loginMessage"),e.message,"error")});
})();