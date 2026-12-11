# FizMat — Tailwind CSS + AOS

## Запуск
1. `npm install` — ставит зависимости и копирует AOS в `dist/aos`
2. `npm run dev` — следит за изменениями и пересобирает CSS
3. `npm run build` — продакшн-сборка (минификация)
4. Откройте `index.html` в браузере

## Структура
- `index.html`, `imkoniyatlar.html`, `register.html`, `profile.html` — страницы
- `src/input.css` — Tailwind + свои компоненты (`.btn-gradient`, `.card`, `.nav-link`, `.input`)
- `tailwind.config.js` — цвета ink / snow / brand, шрифт Manrope
- `js/main.js` — AOS.init, мобильное меню, данные профиля
- `scripts/copy-aos.js` — копирует AOS из node_modules в `dist/aos`
- `img/` — логотип, favicon.ico, картинки
- `dist/` — собранный CSS и AOS

## AOS
Добавьте атрибут к любому элементу: `data-aos="fade-up"`, задержка — `data-aos-delay="150"`.
