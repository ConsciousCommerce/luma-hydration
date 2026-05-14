# LUMA Hydration — QR Landing Page

## LUMA CAN QR URL LOCK

The printed can QR code points to:
**https://lumahydration.com.au/pages/qr**

Do NOT delete, rename, or break this route after cans are printed.
The page content/design can be updated anytime, but the URL must remain live.
If the site platform changes, create a permanent 301 redirect preserving this destination.

## Development

```bash
npm install
npm run dev
```

Visit http://localhost:3000/pages/qr

## QR Code Assets

Generated in `public/qr/`:
- `luma-can-qr-pages-qr.svg` — vector for print
- `luma-can-qr-pages-qr.png` — 1024x1024 raster

Regenerate with:
```bash
npm run generate-qr
```

## Editing Page Content

All page copy lives in `lib/qr-content.ts`. Edit that file to change any text, headings, FAQ answers, etc.

## Redirects

- `/qr` → `/pages/qr` (301 permanent)
- `/scan` → `/pages/qr` (301 permanent)

Configured in `next.config.ts`.

## Route Structure

- `/pages/qr` — The QR landing page (canonical URL)
- `/` — Redirects to `/pages/qr`

## Can Placeholder Components

The `CanPlaceholder` component renders SVG-based can illustrations. Replace with real product photography when available by swapping in `<img>` tags or Next.js `<Image>` components pointed at files in `public/images/`.
