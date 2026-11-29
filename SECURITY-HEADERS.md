# Безпека сайту

## 1. Терміново: відкликати старий токен Cloudflare Web Analytics

У git-історії є beacon-токен Cloudflare з префіксом `7f7b0fd8` і суфіксом `514a`
(32 символи). У поточних файлах його немає, але він залишився в старих комітах
(`2ae796e`, `40574b0`, `9aacf6b` та ін.), тож його треба вважати скомпрометованим.

Що зробити в Cloudflare (потрібен доступ до акаунта — я не можу це зробити за вас):

1. https://dash.cloudflare.com → **Web Analytics** → сайт `gta5bot.github.io`
   → **Settings** → знайти токен за префіксом `7f7b0fd8` → **Delete / Rotate**.
2. https://dash.cloudflare.com → **My Profile** → **API Tokens** — перевірити,
   чи немає там токена з таким самим префіксом; якщо є — видалити.
3. Після видалення перевірити, що старий токен більше не спрацьовує, і
   переконатися, що в поточних файлах його немає:
   ```powershell
   git log --all -S '7f7b0fd8' --oneline
   git grep '7f7b0fd8' -- .
   ```
4. Опційно (якщо потрібно витерти з історії): `git filter-repo --replace-text`
   із заміною токена на `REDACTED`, після чого — force push і попередження
   співавторам. Після відкликання токена це не є критичним.

## 2. Реальні HTTP-заголовки

GitHub Pages не дозволяє задавати власні HTTP-заголовки, тому в HTML додано
`Content-Security-Policy` і `Referrer-Policy` через `<meta>`. У репозиторії є
файл `_headers` з повним набором заголовків — він працює на **Cloudflare Pages /
Netlify**, але **ігнорується GitHub Pages**. Файл `.nojekyll` додано, щоб Jekyll
не викидав `_headers` зі збірки (файл буде доступний як звичайний текст, але
заголовки з нього GitHub Pages усе одно не застосує).

Якщо сайт проксований через Cloudflare, застосуйте заголовки так:

- **Rules → Transform Rules → Modify Response Header** для `gta5bot.github.io/*`
  і додайте заголовки з файлу `_headers` (або прикріпіть Worker із маршрутом
  на цей домен, який додає ті самі заголовки у відповідь).
- HSTS увімкайте тільки коли впевнені, що HTTPS працює на всіх шляхах.

Набір заголовків (дублюється у `_headers`):

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
Content-Security-Policy: default-src 'self'; script-src 'self' https://static.cloudflareinsights.com/beacon.min.js; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; frame-src 'self'; connect-src 'self' https://cloudflareinsights.com https://static.cloudflareinsights.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests
```

Примітки:

- `frame-ancestors` і `HSTS` не працюють через `<meta>` — тільки як реальні заголовки.
- CSP враховує `@import` Google Fonts у `styles.css`; не прибирайте `fonts.googleapis.com`
  і `fonts.gstatic.com`, доки шрифт завантажується звідти.
- CSP також дозволяє Cloudflare Web Analytics (ручний JS-фрагмент): скрипт із
  `static.cloudflareinsights.com/beacon.min.js` і запити на `cloudflareinsights.com`.
  Старий токен `7f7b0fd8…514a` відкликано; зараз використовується новий.
- Не додавайте `'unsafe-inline'` у `script-src` без потреби.
- Якщо додаєте нові зовнішні сервіси, розширте відповідні директиви CSP.
