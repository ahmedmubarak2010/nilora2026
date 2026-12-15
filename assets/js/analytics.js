(()=> {
  const SCRIPT_CDN = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
  const load = src => new Promise((resolve,reject)=>{const s=document.createElement("script");s.src=src;s.onload=resolve;s.onerror=reject;document.head.appendChild(s)});
  const getClient = async()=>{
    if(window.db) return window.db;
    if(!window.supabase) await load(SCRIPT_CDN);
    if(!window.NILORA_CONFIG) await load("/config.js");
    const c=window.NILORA_CONFIG;
    if(!c?.supabaseUrl||!c?.supabaseAnonKey) throw new Error("Analytics config unavailable");
    window.db=window.supabase.createClient(c.supabaseUrl,c.supabaseAnonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
    return window.db;
  };
  const visitor=()=>{
    try{
      let id=localStorage.getItem("nilora_analytics_visitor");
      if(!id){id=crypto.randomUUID?crypto.randomUUID():("v-"+Date.now()+"-"+Math.random().toString(36).slice(2));localStorage.setItem("nilora_analytics_visitor",id)}
      return id;
    }catch{return "session-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2)}
  };
  const send=async(eventName,label=null)=>{
    try{
      const client=await getClient();
      await client.from("site_analytics_events").insert({
        event_name:eventName,
        page_path:(location.pathname||"/").slice(0,200),
        element_label:label?String(label).replace(/\\s+/g," ").trim().slice(0,120):null,
        visitor_id:visitor()
      });
    }catch(err){console.debug("NILORA analytics unavailable",err?.message||err)}
  };
  if(location.pathname.endsWith("/admin.html")) return;
  send("page_view");
  document.addEventListener("click",event=>{
    const target=event.target?.closest?.("button,a,[role='button'],input[type='submit']");
    if(!target||target.disabled||target.closest("[data-no-analytics]")) return;
    const label=target.dataset.analyticsLabel||target.getAttribute("aria-label")||target.innerText||target.value||target.id||target.getAttribute("href")||"Button";
    send("click",label);
  },true);
})();