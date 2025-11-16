
const PANELS = {}; // id -> element
function makeTab(id, title, contentHTML){
  const tabs = document.getElementById('tabs');
  const tab = document.createElement('div'); tab.className='tab'; tab.id='tab_'+id;
  const tspan = document.createElement('span'); tspan.className='title'; tspan.textContent = title;
  const close = document.createElement('button'); close.className='close'; close.textContent='✕';
  close.addEventListener('click', ()=>closePanel(id));
  tab.appendChild(tspan); tab.appendChild(close); tabs.appendChild(tab);
  const panels = document.getElementById('panels');
  const panel = document.createElement('div'); panel.className='panel'; panel.id='panel_'+id;
  const h = document.createElement('h3'); h.textContent = title; panel.appendChild(h);
  const btnClose = document.createElement('button'); btnClose.className='close-btn'; btnClose.textContent='✕'; btnClose.addEventListener('click', ()=>closePanel(id));
  panel.appendChild(btnClose);
  const inner = document.createElement('div'); inner.className='panel-inner'; inner.innerHTML = contentHTML;
  panel.appendChild(inner);
  panels.appendChild(panel);
  PANELS[id] = {tab, panel};
}

function closePanel(id){
  const p = PANELS[id];
  if(!p) return;
  p.tab.remove(); p.panel.remove(); delete PANELS[id];
}

function openOrFocus(id, title, contentHTML){
  if(PANELS[id]){
    PANELS[id].panel.scrollIntoView({behavior:'smooth'});
  } else {
    makeTab(id, title, contentHTML);
    PANELS[id].panel.scrollIntoView({behavior:'smooth'});
  }
}

const TEMPLATES = {
  slot: `<div><p>Слот: нажми крутить на отдельной странице или тут.</p><iframe src="slot.html" style="width:100%;height:420px;border:none;border-radius:8px"></iframe></div>`,
  cases: `<div><iframe src="cases.html" style="width:100%;height:520px;border:none;border-radius:8px"></iframe></div>`,
  shop: `<div><iframe src="shop.html" style="width:100%;height:520px;border:none;border-radius:8px"></iframe></div>`,
  profile: `<div><iframe src="profile.html" style="width:100%;height:520px;border:none;border-radius:8px"></iframe></div>`,
  inv: `<div><iframe src="inventory.html" style="width:100%;height:520px;border:none;border-radius:8px"></iframe></div>`,
  withdraw: `<div><iframe src="withdraw.html" style="width:100%;height:360px;border:none;border-radius:8px"></iframe></div>`
};

document.getElementById('openSlot').addEventListener('click', ()=>openOrFocus('slot','Слот', TEMPLATES.slot));
document.getElementById('openCases').addEventListener('click', ()=>openOrFocus('cases','Кейсы', TEMPLATES.cases));
document.getElementById('openShop').addEventListener('click', ()=>openOrFocus('shop','Магазин кейсов', TEMPLATES.shop));
document.getElementById('openProfile').addEventListener('click', ()=>openOrFocus('profile','Профиль', TEMPLATES.profile));
document.getElementById('openInv').addEventListener('click', ()=>openOrFocus('inv','Инвентарь', TEMPLATES.inv));
document.getElementById('openWithdraw').addEventListener('click', ()=>openOrFocus('withdraw','Вывод', TEMPLATES.withdraw));

function loadCustomTabs(){
  const saved = JSON.parse(localStorage.getItem('rbx_custom_tabs')||'[]');
  for(const t of saved){
    openOrFocus('custom_'+t.id, t.title, t.content);
  }
}
loadCustomTabs();
