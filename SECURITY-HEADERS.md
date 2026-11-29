# HTTP-заголовки безпеки

GitHub Pages не дозволяє задавати власні HTTP-заголовки, тому в HTML додано
`Content-Security-Policy` і `Referrer-Policy` через `<meta>`. У репозиторії є
файл `_headers` із повним набором заголовків — він працює на **Cloudflare Pages /
Netlify**, але **ігнорується GitHub Pages**. Файл `.nojekyll` додано, щоб Jekyll
не викидав `_headers` зі збірки (файл буде доступний як звичайний текст).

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
- CSP враховує `@import` Google Fonts у `styles.css` і JS-фрагмент Cloudflare Web
  Analytics. Не прибирайте `fonts.googleapis.com`, `fonts.gstatic.com` і
  `static.cloudflareinsights.com`, доки ці ресурси використовуються.
- Не додавайте `'unsafe-inline'` у `script-src` без потреби.
- Якщо додаєте нові зовнішні сервіси, розширте відповідні директиви CSP.
