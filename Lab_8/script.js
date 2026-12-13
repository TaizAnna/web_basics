// --- ЧАСТИНА 1: Перемикач темної/світлої теми ---
let styleMode = localStorage.getItem('styleMode');
const styleTogger = document.querySelector('.button');

const enableDarkStyle = () => {
    document.body.classList.add('dark-theme');
    localStorage.setItem('styleMode', 'dark');
    styleMode = 'dark';
}
const disableDarkStyle = () => {
    document.body.classList.remove('dark-theme');
    localStorage.setItem('styleMode', null);
    styleMode = null;
}

if (styleMode === 'dark') {
    enableDarkStyle();
}

styleTogger.addEventListener('click', () => {
  if (styleMode !== 'dark') {
    enableDarkStyle();
  } else {
    disableDarkStyle();
  }
});


// --- ЧАСТИНА 2: Валідація форми ---
const form = document.querySelector('#myForm');
const usernameInput = document.querySelector('#username');
const emailInput = document.querySelector('#email');
const message = document.querySelector('#formMessage');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();
  if (username.length < 2) {
    message.textContent = 'Помилка: ім’я має містити щонайменше 2 символи.';
    message.className = 'error';
    return;
  }
  if (!email.includes('@') || !email.includes('.')) {
    message.textContent = 'Помилка: введіть коректну електронну адресу.';
    message.className = 'error';
    return;
  }
  message.textContent = 'Форму успішно відправлено!';
  message.className = 'success';
  form.reset();
});