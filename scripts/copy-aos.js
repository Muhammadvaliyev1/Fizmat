// Копирует файлы AOS из node_modules в dist/aos, чтобы сайт работал без CDN и без node_modules на сервере
const fs = require('fs');
const path = require('path');

const from = path.join(__dirname, '..', 'node_modules', 'aos', 'dist');
const to = path.join(__dirname, '..', 'dist', 'aos');

fs.mkdirSync(to, { recursive: true });
['aos.css', 'aos.js'].forEach((file) => {
  fs.copyFileSync(path.join(from, file), path.join(to, file));
});
console.log('AOS скопирован в dist/aos');
