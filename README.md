# toriqbagus.com

Situs portfolio pribadi Toriq Bagus Setiawan. Static Vite + React, tanpa backend.

- Ubah teks: `src/content.ts`
- Dev: `npm run dev`
- Build: `npm run build` → folder `dist/`

Deploy: Hostinger (deploy otomatis dari branch `main`, output `dist/`).
`public/.htaccess` memblokir file PHP, URL WordPress lama, dan memasang header keamanan (CSP, HSTS).
