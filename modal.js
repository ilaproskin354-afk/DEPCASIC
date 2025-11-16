
function showModal(title, text, okLabel='OK'){
  let back = document.getElementById('__modal_back');
  if(!back){
    back = document.createElement('div'); back.id='__modal_back'; back.className='modal-back';
    const m = document.createElement('div'); m.className='modal'; m.innerHTML = '<h4 id="__modal_title"></h4><div id="__modal_text"></div><button id="__modal_ok" class="ok"></button>';
    back.appendChild(m); document.body.appendChild(back);
    document.getElementById('__modal_ok').addEventListener('click', ()=>{ hideModal(); });
  }
  document.getElementById('__modal_title').textContent = title;
  document.getElementById('__modal_text').innerHTML = text;
  document.getElementById('__modal_ok').textContent = okLabel;
  back.classList.add('show');
}
function hideModal(){ const b=document.getElementById('__modal_back'); if(b) b.classList.remove('show'); }
