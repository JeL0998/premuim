# Azure Cove — Premium v3 (includes v2)

## Quickstart
```bash
npm i
cp .env.example .env # set SMTP if you want email delivery
npm run dev
# build
npm run build
npm start
```

- Inquiry form posts to `/api/inquiry` (Zod-validated). If SMTP env present, an email is sent; otherwise it logs to server.
- v3 adds shadcn-style UI (Sheet, Tabs), RHF+Zod, Testimonials, CSP, and sitemap/robots via `next-sitemap`.
- v2 features (snap sections, hero, carousels, dot-rail, sticky header) are fully integrated.
