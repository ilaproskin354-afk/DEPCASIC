
document.getElementById('btnReg')?.addEventListener('click', ()=>{
  const nick = document.getElementById('regNick').value.trim();
  const pass = document.getElementById('regPass').value;
  if(!nick||!pass){ showModal('Notice', 'Введите ник и пароль'); return; }
  const users = JSON.parse(localStorage.getItem('rbx_users')||'{}');
  if(users[nick]){ showModal('Notice', 'Пользователь существует'); return; }
  users[nick] = {nick, pass, bal:5000};
  localStorage.setItem('rbx_users', JSON.stringify(users));
  localStorage.setItem('rbx_user', JSON.stringify({nick}));
  localStorage.setItem('rbx_balance', 5000);
  showModal('Notice', 'Зарегистрированы и вошли. Баланс: 5000 Robux (фейк)');
  location.href='index.html';
});
document.getElementById('btnLogin')?.addEventListener('click', ()=>{
  const nick = document.getElementById('loginNick').value.trim();
  const pass = document.getElementById('loginPass').value;
  const users = JSON.parse(localStorage.getItem('rbx_users')||'{}');
  if(users[nick] && users[nick].pass===pass){
    localStorage.setItem('rbx_user', JSON.stringify({nick}));
    localStorage.setItem('rbx_balance', users[nick].bal || 5000);
    showModal('Notice', 'Успешный вход');
    location.href='index.html';
  } else showModal('Notice', 'Неверный логин или пароль');
});
