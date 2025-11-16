
document.getElementById('admLoginBtn').addEventListener('click', ()=>{
  const u=document.getElementById('admUser').value.trim();
  const p=document.getElementById('admPass').value.trim();
  if(u==='adminrobux' && p==='1234'){ document.getElementById('loginBlock').classList.add('hidden'); document.getElementById('panelBlock').classList.remove('hidden'); loadExisting(); } else showModal('Notice','Неверный логин');
});

function loadExisting(){
  const arr = JSON.parse(localStorage.getItem('rbx_custom_tabs')||'[]');
  const out = document.getElementById('existingTabs'); out.innerHTML='';
  arr.forEach((t,i)=>{ const row=document.createElement('div'); row.className='card'; row.style.margin='8px 0'; row.innerHTML = '<strong>'+t.title+'</strong><div class="small" style="margin-top:6px">'+(t.content.length>120? t.content.substr(0,120)+'...':t.content)+'</div><div style="margin-top:8px"><button class="btn" data-i="'+i+'">Открыть на главной</button> <button class="btn ghost" data-del="'+i+'">Удалить</button></div>'; out.appendChild(row); });
  out.querySelectorAll('button[data-i]').forEach(b=>b.addEventListener('click', e=>{ const i=Number(e.target.dataset.i); const arr=JSON.parse(localStorage.getItem('rbx_custom_tabs')||'[]'); const t=arr[i]; // push to main page saved tabs
    const saved = JSON.parse(localStorage.getItem('rbx_custom_tabs')||'[]'); // already saved, just reload
    showModal('Notice','Вкладка уже сохранена, откройте главную и она появится'); }));
  out.querySelectorAll('button[data-del]').forEach(b=>b.addEventListener('click', e=>{ const i=Number(e.target.dataset.del); const arr=JSON.parse(localStorage.getItem('rbx_custom_tabs')||'[]'); arr.splice(i,1); localStorage.setItem('rbx_custom_tabs', JSON.stringify(arr)); loadExisting(); }));
}

document.getElementById('createTabBtn').addEventListener('click', ()=>{
  const title = document.getElementById('newTabTitle').value.trim();
  const content = document.getElementById('newTabContent').value.trim();
  if(!title || !content){ showModal('Notice','Заполните поля'); return; }
  const arr = JSON.parse(localStorage.getItem('rbx_custom_tabs')||'[]');
  const id = Date.now();
  arr.push({id, title, content});
  localStorage.setItem('rbx_custom_tabs', JSON.stringify(arr));
  showModal('Notice','Вкладка создана. Перейдите на главную и она загрузится автоматически.');
  document.getElementById('newTabTitle').value=''; document.getElementById('newTabContent').value='';
  loadExisting();
});
