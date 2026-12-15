(()=>{
const path=location.pathname.split('/').pop()||'overview.html';
const active=['community-profile.html','community-post.html'].includes(path)?'community.html':path;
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

})();