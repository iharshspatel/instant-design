/* ============================================================
   InstantDesign — shared shell + behaviors
   ============================================================ */

/* ---- Theme (persisted) ---- */
function setTheme(t){
  document.documentElement.setAttribute('data-theme', t);
  try{ localStorage.setItem('id-theme', t); }catch(e){}
  syncThemeToggle();
}
function syncThemeToggle(){
  var t = document.documentElement.getAttribute('data-theme') || 'light';
  var l = document.getElementById('tLight'), d = document.getElementById('tDark');
  if(l) l.classList.toggle('on', t==='light');
  if(d) d.classList.toggle('on', t==='dark');
}

/* ---- Sidebar (injected so nav stays identical across pages) ---- */
const ID_NAV = [
  {key:'dashboard',  label:'Dashboard',   href:'dashboard.html',   ic:'◧', badge:'3'},
  {key:'calendar',   label:'Calendar',    href:'calendar.html',    ic:'▦'},
  {key:'brand',      label:'Brand Brain', href:'brand-brain.html', ic:'◆'},
  {key:'performance',label:'Performance', href:'performance.html', ic:'↗'},
  {key:'connections',label:'Connections', href:'connections.html', ic:'⊞'},
  {key:'settings',   label:'Settings',    href:'settings.html',    ic:'⚙'},
];

function idPendingCount(){
  try{
    var raw = localStorage.getItem('id-proto-v1');
    if(!raw) return 3;
    var s = JSON.parse(raw);
    return s.posts.filter(function(p){return p.status==='needs-approval';}).length;
  }catch(e){ return 3; }
}

function mountSidebar(active){
  var el = document.getElementById('sidebar');
  if(!el) return;
  var pend = idPendingCount();
  var links = ID_NAV.map(function(n){
    var badge = (n.key==='dashboard' && pend>0) ? '<span class="badge">'+pend+'</span>' : '';
    return '<a class="'+(n.key===active?'on':'')+'" href="'+n.href+'">'+
           '<span class="ic">'+n.ic+'</span> '+n.label+ badge +'</a>';
  }).join('');
  var refs = [
    {key:'design',     label:'Design System', href:'design-system.html', ic:'❖'},
    {key:'onboarding', label:'Onboarding',    href:'onboarding.html',    ic:'✦'},
  ].map(function(n){
    return '<a class="'+(n.key===active?'on':'')+'" href="'+n.href+'">'+
           '<span class="ic">'+n.ic+'</span> '+n.label+'</a>';
  }).join('');
  el.innerHTML =
    '<a class="logo" href="dashboard.html"><div class="coredot"><div class="ring"></div><div class="core"></div></div>InstantDesign</a>'+
    '<div class="nav-label">Workspace</div>'+
    '<nav class="nav">'+links+'</nav>'+
    '<div class="nav-label">Reference</div>'+
    '<nav class="nav">'+refs+'</nav>'+
    '<div class="side-foot">'+
      '<div class="agent-card">'+
        '<div class="av"><div class="n"></div></div>'+
        '<div class="txt"><b>Your agent</b><small id="sideStatus">● WORKING · 4 DRAFTED</small></div>'+
      '</div>'+
    '</div>';
}

/* ---- Topbar theme toggle markup (call to keep it consistent) ---- */
function themeToggleHTML(){
  return '<div class="themetog">'+
    '<button id="tLight" onclick="setTheme(\'light\')" title="Light">☀</button>'+
    '<button id="tDark" onclick="setTheme(\'dark\')" title="Dark">☾</button>'+
    '</div>';
}

/* ---- Boot ---- */
function IDBoot(active){
  mountSidebar(active);
  syncThemeToggle();
}
