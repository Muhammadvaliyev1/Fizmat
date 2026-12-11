// 1) Анимации AOS
AOS.init({ duration: 800, once: true, offset: 60, easing: 'ease-out-cubic' });

// 2) Мобильное меню
const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
if (btn && menu) {
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('hidden');
    btn.setAttribute('aria-expanded', String(!open));
  });
}

// 3) Профиль: берём данные из формы регистрации (?ism=...&familiya=...)
const params = new URLSearchParams(location.search);
['ism', 'familiya', 'email', 'tel', 'indeks', 'sana', 'sinf', 'fan'].forEach((key) => {
  const el = document.getElementById('p-' + key);
  if (el && params.get(key)) el.textContent = params.get(key);
});
const fullName = document.getElementById('p-fullname');
if (fullName && (params.get('ism') || params.get('familiya'))) {
  fullName.textContent = `${params.get('ism') || ''} ${params.get('familiya') || ''}`.trim();
}

// 4) Регистрация: значение ползунка
const range = document.getElementById('daraja');
const out = document.getElementById('daraja-out');
if (range && out) range.addEventListener('input', () => (out.textContent = range.value));
