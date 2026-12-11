# AISA_WEBSITE Project Guidelines

## Mandatory Responsive Design Rule
- **Every page, layout, modal, and component MUST be fully device-responsive** across:
  - Small & standard mobile phones (`320px` – `480px`)
  - Tablets (`640px` – `1023px`)
  - Laptops (`1024px` – `1366px`, including `768px` viewport height without unnecessary vertical scroll on auth/hero cards)
  - Wide desktops (`1440px+`)
- Prevent horizontal overflow (`overflow-x-hidden` on root, `min-w-0` + `break-words` inside flex/grid items, horizontal scroll only inside wide Markdown tables/code blocks).
- Keep navigation drawers slide-over below `lg` (`1024px`) and persistent on `lg+` inside `AppShell`.

## Architecture & Dev Notes
- Uses **Next.js App Router** (`next dev --turbopack`) with SEO metadata, canonical URLs (`https://aisa24.com`), `sitemap.ts`, `robots.ts`, and JSON-LD structured data.
- Shares the same backend API and MongoDB database as `AI_MAll_STANDALONE` via `Ai_MALL_BACKEND/AIMALL-Backend`.
- Do not run `npm run build` inside this directory while `npm run dev` is actively running, because `next build` overwrites `.next/` chunks used by `next dev`.

