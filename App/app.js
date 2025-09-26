//const socket = new WebSocket('ws://localhost:3000');
// Перемикання вкладок
document.getElementById('registerTab').addEventListener('click', () => {
  document.getElementById('registerForm').style.display = 'block';
  document.getElementById('loginForm').style.display = 'none';
  document.getElementById('registerTab').classList.add('active');
  document.getElementById('loginTab').classList.remove('active');
});

document.getElementById('loginTab').addEventListener('click', () => {
  document.getElementById('registerForm').style.display = 'none';
  document.getElementById('loginForm').style.display = 'block';
  document.getElementById('loginTab').classList.add('active');
  document.getElementById('registerTab').classList.remove('active');
});

// Реєстрація
document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('regUsername').value;
  const password = document.getElementById('regPassword').value;
  const confirm = document.getElementById('regConfirmPassword').value;

  if (password !== confirm) {
    alert('Паролі не співпадають!');
    return;
  }

  const res = await fetch('/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  if (res.ok) {
    window.location.href = 'chat.html';
  } else {
    alert('Даний користувач вже існує');
  }
});

// Вхід
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('loginUsername').value;
  const password = document.getElementById('loginPassword').value;

  const res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  if (res.ok) {
    window.location.href = 'chat.html';
  } else {
    alert('Невірний логін або пароль');
  }
});

//function sendMessage(event){
//    event.preventDefault()
//    const input = document.querySelector('input');
//    if(input.value){
//        socket.send(input.value);
//        input.value = "";
//    }
//    input.focus();
//}
//document.querySelector('form')
//    .addEventListener('submit', sendMessage);

//socket.addEventListener("message", ({data}) => {
//    const list = document.createElement('li');
//    list.textContent = data;
//    document.querySelector('ul').appendChild(list);
//})