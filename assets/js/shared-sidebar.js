(()=>{
const rawPath=location.pathname.split('/').filter(Boolean).pop()||'overview';
const route=rawPath.toLowerCase().replace(/\\.html$/,'');
const routeAliases={'chat':'ai-assistant','ai':'ai-assistant','community-profile':'community','community-post':'community'};
const active=(routeAliases[route]||route)+'.html';
const hash=location.hash;
const isActive=href=>{const parts=href.split('#'),page=parts[0],anchor=parts[1]||'';if(page!==active)return false;if(anchor)return hash==='#'+anchor;if(page==='farmer-dashboard.html')return hash!=='#fields';if(page==='overview.html')return hash!=='#weather';return true;};
const links=[
 ['overview.html','solar:widget-2-linear','Overview'],
 ['farmer-dashboard.html','solar:map-point-linear','My Farm Profile'],
 ['recommendations.html','solar:lightbulb-bolt-linear','Smart Recommendations'],
 ['satellite-map.html','solar:satellite-linear','Satellite Map'],
 ['ai-assistant.html','solar:chat-round-dots-linear','NILORA AI'],
 ['baraka-ai.html','solar:bot-linear','Baraka Robot'],
 ['reports.html','solar:chart-square-linear','Reports'],
 ['data-resources.html','solar:database-linear','Data Resources'],
 ['agri-marketplace.html','solar:shop-2-linear','Agri Marketplace'],
 ['community.html','solar:users-group-rounded-linear','Community'],
 ['notifications.html','solar:bell-linear','Notifications'],
];
let sidebar=document.querySelector('aside.sidebar');
if(!sidebar){sidebar=document.createElement('aside');document.body.prepend(sidebar)}
sidebar.id='sidebar';sidebar.className='sidebar nilora-shared-sidebar';
sidebar.innerHTML='<a class="brand" href="overview.html"><img src="Assets/NILORA Eco-Tech Landscape Logo.png" alt="NILORA"><span><b>NILORA</b><small>Smart Agro Intelligence</small></span></a><div class="connection"><i></i><span>NASA Earthdata · Smart Agriculture</span></div><nav class="nav">'+links.map(([href,icon,label])=>'<a href="'+href+'" class="'+(isActive(href)?'active':'')+'"><iconify-icon icon="'+icon+'"></iconify-icon>'+label+'</a>').join('')+'</nav><div class="profile"><div class="profile-row"><div class="avatar" id="account-avatar">N</div><div><div class="profile-name" id="user-name">NILORA Member</div><div class="profile-role" id="user-email">Signed-in account</div></div></div><button class="logout" id="logout-btn"><iconify-icon icon="solar:logout-2-linear"></iconify-icon> Sign out</button></div><button class="mobile-menu" id="mobile-menu" aria-label="Toggle navigation"><iconify-icon icon="solar:hamburger-menu-linear"></iconify-icon></button>';
document.body.classList.add('has-nilora-sidebar');
requestAnimationFrame(()=>{const nav=sidebar.querySelector('.nav');if(nav)nav.scrollTop=0;});
const style=document.createElement('style');style.textContent=`.nilora-shared-sidebar{position:fixed!important;inset:0 auto 0 0!important;width:264px!important;height:100dvh!important;z-index:999!important;background:#2f3d28!important;color:#fff!important;padding:17px 14px!important;display:flex!important;flex-direction:column!important;gap:14px!important;overflow:hidden!important;box-sizing:border-box!important}.nilora-shared-sidebar .brand{display:flex!important;align-items:center!important;gap:11px!important;padding:5px 9px 18px!important;border-bottom:1px solid #ffffff20!important;color:#fff!important;text-decoration:none!important;flex:none!important}.nilora-shared-sidebar .brand img{width:46px!important;height:42px!important;object-fit:contain!important}.nilora-shared-sidebar .brand b{display:block!important;font:800 20px Montserrat,Arial,sans-serif!important;letter-spacing:.04em!important}.nilora-shared-sidebar .brand small{display:block!important;color:#d8c9a9!important;font-size:10px!important;margin-top:3px!important}.nilora-shared-sidebar .connection{display:flex!important;align-items:center!important;gap:8px!important;padding:9px 10px!important;border-radius:9px!important;background:#ffffff12!important;color:#dce5d3!important;font-size:10px!important;flex:none!important}.nilora-shared-sidebar .connection i{width:7px!important;height:7px!important;border-radius:50%!important;background:#a4ac86!important}.nilora-shared-sidebar .nav{display:grid!important;gap:4px!important;flex:1!important;align-content:start!important;overflow-y:auto!important;min-height:0!important;scrollbar-width:thin!important}.nilora-shared-sidebar .nav a{display:flex!important;align-items:center!important;gap:11px!important;min-height:40px!important;padding:9px 11px!important;border-radius:9px!important;color:#dce5d3!important;font:600 11.5px Inter,Arial,sans-serif!important;text-decoration:none!important}.nilora-shared-sidebar .nav a iconify-icon{font-size:18px!important;flex:none!important}.nilora-shared-sidebar .nav a:hover,.nilora-shared-sidebar .nav a.active{background:#556d4a!important;color:#fff!important}.nilora-shared-sidebar .profile{margin-top:auto!important;padding:11px!important;border:1px solid #ffffff1c!important;border-radius:12px!important;background:#ffffff12!important;flex:none!important}.nilora-shared-sidebar .profile-row{display:flex!important;align-items:center!important;gap:10px!important;min-width:0!important}.nilora-shared-sidebar .avatar{width:36px!important;height:36px!important;border-radius:50%!important;background:#d8c9a9!important;color:#2f3d28!important;display:grid!important;place-items:center!important;font-weight:800!important;overflow:hidden!important;flex:none!important}.nilora-shared-sidebar .avatar img{width:100%!important;height:100%!important;object-fit:cover!important}.nilora-shared-sidebar .profile-name{font-size:12px!important;font-weight:700!important;color:#fff!important;max-width:165px!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}.nilora-shared-sidebar .profile-role{font-size:9px!important;color:#d8c9a9!important;margin-top:3px!important;max-width:165px!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}.nilora-shared-sidebar .logout{margin-top:10px!important;width:100%!important;border:0!important;background:#ffffff12!important;color:#f0e8da!important;border-radius:8px!important;padding:9px!important;font-size:11px!important;font-weight:700!important;cursor:pointer!important}.nilora-shared-sidebar .mobile-menu{display:none!important}.has-nilora-sidebar .workspace{margin-left:264px!important}.has-nilora-sidebar .shell{margin-left:264px!important;max-width:none!important}.has-nilora-sidebar>.layout{margin-left:264px!important;width:calc(100% - 264px)!important;max-width:none!important}.has-nilora-sidebar>main:not(.shell){margin-left:264px!important}@media(max-width:760px){.nilora-shared-sidebar{width:100%!important;height:58px!important;inset:0 0 auto!important;padding:9px 14px!important;display:flex!important;flex-direction:row!important;align-items:center!important;overflow:visible!important}.nilora-shared-sidebar .brand{border:0!important;padding:0!important}.nilora-shared-sidebar .brand img{width:36px!important;height:34px!important}.nilora-shared-sidebar .brand b{font-size:17px!important}.nilora-shared-sidebar .brand small,.nilora-shared-sidebar .connection,.nilora-shared-sidebar .nav,.nilora-shared-sidebar .profile{display:none!important}.nilora-shared-sidebar .mobile-menu{display:block!important;margin-left:auto!important;background:transparent!important;color:#fff!important;border:0!important;font-size:23px!important}.nilora-shared-sidebar.open{height:auto!important;max-height:100dvh!important;align-items:stretch!important;flex-direction:column!important;overflow:visible!important}.nilora-shared-sidebar.open .nav{display:grid!important;overflow:auto!important}.nilora-shared-sidebar.open .profile{display:block!important}.nilora-shared-sidebar.open .connection{display:flex!important}.has-nilora-sidebar .workspace{margin:58px 0 0!important}.has-nilora-sidebar .shell{margin:58px 0 0!important;padding-top:20px!important}.has-nilora-sidebar .layout{margin:58px 0 0!important;width:100%!important}.has-nilora-sidebar>main:not(.shell){margin:58px 0 0!important}}`;

style.textContent+=`
.nilora-shared-sidebar{padding:20px 15px!important;gap:15px!important;box-shadow:10px 0 35px #17231818!important;border-right:1px solid #ffffff12!important}
.nilora-shared-sidebar .brand{padding:7px 10px 19px!important;gap:12px!important}
.nilora-shared-sidebar .brand img{width:49px!important;height:46px!important;filter:drop-shadow(0 4px 8px #0002)!important}
.nilora-shared-sidebar .brand b{font-size:21px!important;letter-spacing:.07em!important}
.nilora-shared-sidebar .brand small{font-size:9px!important;letter-spacing:.07em!important}
.nilora-shared-sidebar .connection{padding:10px 12px!important;border:1px solid #ffffff12!important;background:linear-gradient(110deg,#ffffff14,#ffffff08)!important;font-size:10px!important;line-height:1.5!important}
.nilora-shared-sidebar .connection i{box-shadow:0 0 0 4px #a4ac8620!important}
.nilora-shared-sidebar .nav{gap:5px!important;padding:2px 0!important}
.nilora-shared-sidebar .nav a{position:relative!important;min-height:43px!important;padding:10px 12px!important;border:1px solid transparent!important;border-radius:10px!important;font-size:12px!important;transition:background .18s ease,border-color .18s ease,transform .18s ease!important}
.nilora-shared-sidebar .nav a iconify-icon{font-size:19px!important;opacity:.9!important}
.nilora-shared-sidebar .nav a:hover{background:#ffffff10!important;border-color:#ffffff12!important;transform:translateX(2px)!important}
.nilora-shared-sidebar .nav a.active{background:linear-gradient(100deg,#637b55,#4b6241)!important;border-color:#ffffff20!important;box-shadow:0 5px 14px #17231825!important;color:#fff!important}
.nilora-shared-sidebar .nav a.active:before{content:""!important;position:absolute!important;left:0!important;top:10px!important;bottom:10px!important;width:3px!important;border-radius:0 4px 4px 0!important;background:#e2d2ae!important}
.nilora-shared-sidebar .profile{padding:13px!important;border:1px solid #ffffff24!important;border-radius:14px!important;background:linear-gradient(145deg,#ffffff16,#ffffff08)!important;box-shadow:0 8px 22px #17231818!important}
.nilora-shared-sidebar .profile-row{gap:11px!important}
.nilora-shared-sidebar .avatar{position:relative!important;width:42px!important;height:42px!important;border:2px solid #e5dfc9!important;background:linear-gradient(135deg,#e9e2cf,#b9c5a8)!important;color:#2f3d28!important;font-size:15px!important;box-shadow:0 3px 10px #0002!important}
.nilora-shared-sidebar .avatar:empty:after{content:"N"!important}
.nilora-shared-sidebar .avatar img{display:block!important;width:100%!important;height:100%!important;object-fit:cover!important}
.nilora-shared-sidebar .profile-name{font-size:12px!important;max-width:158px!important;letter-spacing:.01em!important}
.nilora-shared-sidebar .profile-role{font-size:9px!important;color:#d9dfce!important;max-width:158px!important}
.nilora-shared-sidebar .logout{display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;margin-top:12px!important;padding:10px!important;border:1px solid #ffffff16!important;background:#17231830!important;transition:background .2s ease!important}
.nilora-shared-sidebar .logout:hover{background:#8d5148!important}
.nilora-shared-sidebar .logout iconify-icon{font-size:16px!important}
@media(max-width:760px){
.nilora-shared-sidebar{padding:8px 14px!important;box-shadow:0 6px 22px #17231822!important;overflow:visible!important}
.nilora-shared-sidebar.open{padding:12px 14px 18px!important;gap:12px!important}
.nilora-shared-sidebar.open .brand{padding-bottom:8px!important;overflow:visible!important}
.nilora-shared-sidebar.open .nav{gap:4px!important;padding:4px 0!important}
.nilora-shared-sidebar.open .nav a{min-height:41px!important}
.nilora-shared-sidebar.open .profile{margin-top:0!important}
}
`;

style.textContent+=`
.nilora-shared-sidebar{padding:15px 12px!important;gap:10px!important;overflow:visible!important}
.nilora-shared-sidebar .brand{padding:3px 9px 12px!important;position:relative!important;overflow:visible!important}
.nilora-shared-sidebar .brand img{width:46px!important;height:40px!important}
.nilora-shared-sidebar .connection{padding:8px 10px!important;font-size:9.5px!important}
.nilora-shared-sidebar .nav{gap:2px!important;padding:0!important;overflow-y:auto!important;scrollbar-width:none!important;overscroll-behavior:contain!important}
.nilora-shared-sidebar .nav::-webkit-scrollbar{display:none!important}
.nilora-shared-sidebar .nav a{min-height:36px!important;padding:7px 10px!important;font-size:11.5px!important;gap:10px!important}
.nilora-shared-sidebar .nav a iconify-icon{font-size:18px!important}
.nilora-shared-sidebar .profile{padding:10px!important}
.nilora-shared-sidebar .avatar{width:40px!important;height:40px!important}
.nilora-shared-sidebar .logout{margin-top:9px!important;padding:8px!important}
`;
document.head.appendChild(style);
document.getElementById('mobile-menu').addEventListener('click',()=>sidebar.classList.toggle('open'));
document.getElementById('logout-btn').addEventListener('click',async()=>{try{if(window.db?.auth)await db.auth.signOut()}finally{location.replace('signup.html')}});
(async()=>{try{if(!window.db?.auth)return;const {data:{user},error}=await window.db.auth.getUser();if(error||!user)return;let p=null;try{const result=await window.db.from('profiles').select('full_name,avatar_url,role').eq('id',user.id).maybeSingle();p=result.data||null}catch(_){p=null}const meta=user.user_metadata||{};const name=p?.full_name||meta.full_name||meta.name||user.email?.split('@')[0]||'NILORA Member';const avatar=document.getElementById('account-avatar');const nameEl=document.getElementById('user-name');const roleEl=document.getElementById('user-email');nameEl.textContent=name;nameEl.title=name;roleEl.textContent=p?.role?String(p.role).replace(/[_-]/g,' '):(user.email||'NILORA Member');roleEl.title=user.email||'';const initials=String(name).trim().split(/\s+/).slice(0,2).map(part=>part[0]).join('').toUpperCase()||'N';avatar.textContent=initials;const pic=p?.avatar_url||meta.avatar_url||meta.picture||meta.avatar;if(pic){const img=document.createElement('img');img.src=pic;img.alt=name+' profile photo';img.referrerPolicy='no-referrer';img.onerror=()=>{img.remove();avatar.textContent=initials};avatar.textContent='';avatar.append(img)}}catch(e){console.warn('Sidebar profile unavailable',e)}})();


/* Account notification bell and unread indicator */
(()=>{
 if(document.getElementById('nilora-notification-root'))return;
 const root=document.createElement('div');
 root.id='nilora-notification-root';
 root.innerHTML='<button class="nilora-bell-button" id="nilora-bell-button" type="button" aria-label="Notifications" aria-expanded="false" title="Notifications"><iconify-icon icon="solar:bell-linear"></iconify-icon><span class="nilora-bell-dot" id="nilora-bell-dot" hidden></span></button><section class="nilora-notification-popover" id="nilora-notification-popover" aria-label="Recent notifications" hidden><header class="nilora-popover-head"><div><b>Notifications</b><span id="nilora-unread-label">You are all caught up</span></div><button type="button" id="nilora-mark-all" class="nilora-mark-all">Mark all read</button></header><div class="nilora-popover-list" id="nilora-popover-list"><div class="nilora-popover-empty">Loading notifications…</div></div><a class="nilora-view-all" href="notifications.html">View all notifications <iconify-icon icon="solar:arrow-right-linear"></iconify-icon></a></section>';
 sidebar.appendChild(root);
 root.style.cssText='position:absolute;top:20px;right:15px;margin:0';
 const mobileBellStyle=document.createElement('style');
 mobileBellStyle.textContent='@media(max-width:760px){#nilora-notification-root{top:9px!important;right:60px!important}}';
 document.head.appendChild(mobileBellStyle);
 const css=document.createElement('style');
 css.textContent=`#nilora-notification-root{position:relative;display:flex;align-items:center;flex:none;margin-left:auto;z-index:1201;font-family:Inter,Arial,sans-serif}
.nilora-bell-button{position:relative;width:40px;height:40px;display:grid;place-items:center;border:1px solid #718366;border-radius:11px;background:#405238;color:#e8e1cf;cursor:pointer;transition:background .18s,border-color .18s}
.nilora-bell-button:hover{background:#556d4a;border-color:#a4ac86}
.nilora-bell-button>iconify-icon{font-size:21px}
.nilora-bell-dot{position:absolute;top:5px;right:5px;width:10px;height:10px;border:2px solid #2f3d28;border-radius:50%;background:#e5484d}
.nilora-bell-dot[hidden]{display:none}
.nilora-notification-popover[hidden]{display:none!important}\n.nilora-notification-popover{position:fixed;z-index:10050;width:min(370px,calc(100vw - 24px));max-height:min(520px,calc(100dvh - 100px));display:flex;flex-direction:column;overflow:hidden;border:1px solid #d8c9a9;border-radius:14px;background:#f7f5ec;color:#2f3d28;box-shadow:0 18px 55px #17231835;font-family:Inter,Arial,sans-serif}
.nilora-notification-popover[hidden]{display:none}
.nilora-popover-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 16px;border-bottom:1px solid #e2ddcc;background:#ede8d9}
.nilora-popover-head b{display:block;color:#2f3d28;font:700 14px Montserrat,Inter,sans-serif}
.nilora-popover-head span{display:block;margin-top:4px;color:#68745e;font-size:10px}
.nilora-mark-all{border:0;background:transparent;color:#556d4a;font-size:10px;font-weight:800;cursor:pointer;white-space:nowrap}
.nilora-popover-list{overflow:auto;padding:7px 9px;min-height:70px}
.nilora-popover-item{display:flex;gap:10px;padding:12px 8px;border-bottom:1px solid #e7e3d6;cursor:pointer}
.nilora-popover-item:last-child{border-bottom:0}
.nilora-popover-item.unread{background:#e9eee2;border-radius:9px}
.nilora-popover-icon{width:31px;height:31px;display:grid;place-items:center;flex:none;border-radius:9px;background:#dce5d3;color:#405238}
.nilora-popover-icon iconify-icon{font-size:17px}
.nilora-popover-copy{min-width:0;flex:1}
.nilora-popover-copy b{display:block;color:#2f3d28;font-size:11px;line-height:1.5}
.nilora-popover-copy p{margin:4px 0 0;color:#596451;font-size:10px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
.nilora-popover-copy time{display:block;margin-top:6px;color:#7d8676;font-size:9px}
.nilora-popover-item.unread .nilora-popover-copy b:after{content:"";display:inline-block;width:6px;height:6px;margin-left:6px;border-radius:50%;background:#e5484d;vertical-align:middle}
.nilora-popover-empty{padding:28px 12px;text-align:center;color:#68745e;font-size:11px}
.nilora-view-all{display:flex;align-items:center;justify-content:center;gap:7px;padding:13px;border-top:1px solid #e2ddcc;background:#ede8d9;color:#405238;font-size:10px;font-weight:800;text-decoration:none}
.nilora-view-all iconify-icon{font-size:14px}`;
 document.head.appendChild(css);
 const $=id=>document.getElementById(id);
 const button=$('nilora-bell-button'),panel=$('nilora-notification-popover'),dot=$('nilora-bell-dot'),list=$('nilora-popover-list'),unreadLabel=$('nilora-unread-label');
 let currentUser=null,rows=[],channel=null,pollId=null;
 const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const formatDate=value=>{const date=new Date(value);return Number.isNaN(date.getTime())?'':date.toLocaleString('en',{dateStyle:'medium',timeStyle:'short'})};
 const positionPanel=()=>{const rect=button.getBoundingClientRect();const width=Math.min(370,window.innerWidth-24);const left=Math.max(12,Math.min(rect.left,window.innerWidth-width-12));const top=Math.max(12,Math.min(rect.bottom+10,window.innerHeight-Math.min(520,window.innerHeight-100)-12));panel.style.position='fixed';panel.style.top=top+'px';panel.style.left=left+'px';panel.style.right='auto';panel.style.width=width+'px';panel.style.maxHeight='min(520px, calc(100dvh - 100px))';panel.style.zIndex='10050';};
 document.body.appendChild(panel);
 const setOpen=open=>{panel.hidden=!open;button.setAttribute('aria-expanded',String(open));if(open)positionPanel();};
 window.addEventListener('resize',()=>{if(!panel.hidden)positionPanel();});
 window.addEventListener('scroll',()=>{if(!panel.hidden)positionPanel();},true);
 const render=unreadCount=>{
  dot.hidden=unreadCount===0;
  unreadLabel.textContent=unreadCount?unreadCount+' unread notification'+(unreadCount===1?'':'s'):'You are all caught up';
  $('nilora-mark-all').disabled=unreadCount===0;
  $('nilora-mark-all').style.opacity=unreadCount===0?'.45':'1';
  list.innerHTML=rows.length?rows.map(n=>'<article class="nilora-popover-item '+(n.read_at?'':'unread')+'" data-notification-id="'+esc(n.id)+'" role="button" tabindex="0"><span class="nilora-popover-icon"><iconify-icon icon="solar:bell-linear"></iconify-icon></span><div class="nilora-popover-copy"><b>'+esc(n.title)+'</b><p>'+esc(n.body)+'</p><time>'+esc(formatDate(n.created_at))+'</time></div></article>').join(''):'<div class="nilora-popover-empty">No notifications yet. New NILORA updates will appear here.</div>';
 };
 async function refresh(){
  if(!currentUser||!window.db)return;
  const results=await Promise.all([
   db.from('notifications').select('id,title,body,kind,read_at,created_at').eq('user_id',currentUser.id).order('created_at',{ascending:false}).limit(7),
   db.from('notifications').select('id',{count:'exact',head:true}).eq('user_id',currentUser.id).is('read_at',null)
  ]);
  const recent=results[0],countResult=results[1];
  if(recent.error){console.warn('Could not load NILORA notifications:',recent.error.message);list.innerHTML='<div class="nilora-popover-empty">Could not load notifications. Please try again.</div>';unreadLabel.textContent='Connection issue';dot.hidden=true;return;}
  rows=recent.data||[];
  render(countResult.error?rows.filter(n=>!n.read_at).length:(countResult.count||0));
 }
 async function markRead(id){
  if(!currentUser||!id)return;
  const {error}=await db.from('notifications').update({read_at:new Date().toISOString()}).eq('id',id).eq('user_id',currentUser.id);
  if(error){console.warn('Could not mark notification as read:',error.message);return;}
  await refresh();
 }
 button.addEventListener('click',async event=>{event.stopPropagation();const opening=panel.hidden;setOpen(opening);if(opening)await refresh();});
 panel.addEventListener('click',event=>event.stopPropagation());
 document.addEventListener('click',event=>{if(!root.contains(event.target)&&!panel.contains(event.target))setOpen(false);});
 document.addEventListener('keydown',event=>{if(event.key==='Escape')setOpen(false);});
 list.addEventListener('click',event=>{const item=event.target.closest('[data-notification-id]');if(item)markRead(item.dataset.notificationId);});
 list.addEventListener('keydown',event=>{if((event.key==='Enter'||event.key===' ')&&event.target.matches('[data-notification-id]')){event.preventDefault();markRead(event.target.dataset.notificationId);}});
 $('nilora-mark-all').addEventListener('click',async()=>{
  if(!currentUser)return;
  const {error}=await db.from('notifications').update({read_at:new Date().toISOString()}).eq('user_id',currentUser.id).is('read_at',null);
  if(error){console.warn('Could not mark all notifications as read:',error.message);return;}
  await refresh();
 });
 (async()=>{
  try{
   if(!window.db?.auth)return;
   const {data,error}=await db.auth.getUser();
   if(error||!data?.user)return;
   currentUser=data.user;
   await refresh();
   channel=db.channel('nilora-user-notifications-'+currentUser.id)
    .on('postgres_changes',{event:'INSERT',schema:'public',table:'notifications',filter:'user_id=eq.'+currentUser.id},payload=>{
     const incoming=payload.new;
     if(!incoming||incoming.user_id!==currentUser.id)return;
     rows=[incoming,...rows.filter(item=>item.id!==incoming.id)].slice(0,7);
     refresh();
    })
    .subscribe(status=>{if(status==='CHANNEL_ERROR'||status==='TIMED_OUT')console.info('NILORA notifications are using periodic refresh.');});
   pollId=window.setInterval(refresh,30000);
   window.addEventListener('focus',refresh);
  }catch(error){console.warn('NILORA notification bell could not initialize:',error);}
 })();
 window.addEventListener('beforeunload',()=>{if(pollId)clearInterval(pollId);if(channel)db.removeChannel(channel);});
})();

})();