# Рекомендовані HTTP-заголовки для прода

GitHub Pages не дозволяє задавати власні HTTP-заголовки, тому в HTML додано
`Content-Security-Policy` і `Referrer-Policy` через `<meta>`. Справжні заголовки
можна виставити на Cloudflare/CDN або власному сервері. Скопіюйте це туди:

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; frame-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests
```

Примітки:
- `frame-ancestors` і `HSTS` не працюють через `<meta>` — тільки як реальні заголовки.
- Якщо додаєте інші зовнішні сервіси, розширте相应的 директиви CSP.
- Не додавайте `'unsafe-inline'` у `script-src` без потреби.
