# Сайт SYNQED! (статическая копия)

Простой лендинг без сборки: `index.html`, `styles.css`, `script.js` и папка `assets/` с картинками. Открывается двойным кликом по `index.html`.

- **Проекты** — список лежит в начале `script.js` (массив `PROJECTS`: название, описание, ссылка на Vimeo/YouTube, постер). Чтобы добавить работу, положите картинку в `assets/`, добавьте запись в `PROJECTS` и карточку `<button class="card" data-i="N">` в `index.html`.
- **Форма** — пока открывает почтовую программу (mailto). Чтобы письма приходили сами, заведите бесплатную форму (Formspree или Web3Forms) и вставьте её адрес в константу `FORM_ENDPOINT` в начале `script.js`.
- **Контакты** — почта в `index.html` и `script.js` (`CONTACT_EMAIL`).
- **CNAME** — для GitHub Pages: домен `www.synqed.xyz`. В GoDaddy нужна CNAME-запись `www` → `<логин>.github.io`.

Хостинг: GitHub Pages, Cloudflare Pages или Netlify — все бесплатные. Ничего пока не опубликовано.
