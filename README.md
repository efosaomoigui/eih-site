# Ese Imperial Homes & Apartments — website

A Next.js + Tailwind CSS site for Ese Imperial Homes & Apartments (Lagos).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Notes

- Booking form sends details to WhatsApp (+234 903 663 9253) via a `wa.me` link.
  To change the number, edit `WHATSAPP_NUMBER` in `app/page.js`.
- "Manage prices" (footer link) opens a simple password-protected panel to edit
  nightly rates. Default password is `imperial2026` — change `ADMIN_PASSWORD`
  in `app/page.js`. Prices are saved to the browser's localStorage.
- Replace the Unsplash placeholder images in `app/page.js` with real photos of
  the apartments when ready.
- For production deployment, consider Vercel (`vercel.com`) — just push this
  folder to a GitHub repo and import it.
