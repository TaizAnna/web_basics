const themeBtn = document.querySelector('#themeBtn');

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

const form = document.querySelector('#quiz');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    document.getElementById('result').textContent = 'Дякуємо за заповнення форми!';
  });
}