---
trigger: always_on
---

# Project structure

Next.js 16 (App Router) storefront for Tiệm Mộc Lành / The Gentle Nature. TypeScript, Tailwind CSS 4, motion, Vitest. There is no backend yet: an Excel workbook acts as the database and route handlers act as the API.

## Source map

```text
data/products.xlsx            Temporary database (sheets: products, guide, chat)
scripts/excel-to-json.mts     npm run data:build: validates the workbook, writes src/data/*.json
public/images/products/<slug>/  Product photos (main.png, 01.webp, 02.webp, ..., certificate.webp)

src/
  app/                        Routing only: thin pages, layouts, route handlers, metadata files
    layout.tsx                Root layout: fonts, global metadata, <html lang="vi">
    (shop)/layout.tsx         Storefront shell: providers, Header, Footer, ChatWidget
    (shop)/page.tsx           Home page
    (shop)/products/[slug]/   Product detail page and its not-found page
    api/products/             GET /api/products, GET /api/products/[slug]
    api/chat/                 POST /api/chat
    robots.ts, sitemap.ts, icon.png, apple-icon.png, favicon.ico, opengraph-image.png
    globals.css               Tailwind import, theme tokens (@theme), keyframes
  data/                       Generated JSON (products.json, chat.json). Do not edit by hand
  lib/site.ts                 siteConfig: name, URL, currency, fanpage
  features/
    shop/                     Catalog, cart, home sections, product page
      api/products.ts         getProducts, getProductBySlug (the only reader of products.json)
      data/parseProductSheet.ts  Product sheet parser used by the data script
      components/             Shop UI (cards, grid, gallery, cart, variant picker and popup, SectionLink, header, footer, sections)
      hooks/                  useAutoplay
      assets/                 logo-mark.png
      categories.ts           Category ids, names, colors (no imports, read by Node)
      products.ts             Product types and pure helpers (formatPrice, productHref, ...)
      content.ts              Static copy: nav links, hero slides, combo, reviews
      shipping.ts             FREE_SHIPPING_THRESHOLD, FREE_SHIPPING_TEXT
      cart.ts                 Cart line helpers (one line per product and variant)
      variantTones.ts         Variant button tones (no imports, read by Node)
      scrollToSection.ts      Click handler for same-page "/#section" links
      seo.ts                  JSON-LD builders
      motion.ts, theme.ts     Motion presets, color helpers
    chat/                     Chat assistant
      api/chatData.ts         Server: getChatSuggestions, answerChat (swap point for real AI)
      api/chatClient.ts       Browser: requestChatReply -> POST /api/chat
      data/parseChatSheet.ts  Chat sheet parser used by the data script
      chatEngine.ts           Keyword matching, suggestions, reply building (pure)
      normalizeText.ts        Accent-insensitive text matching
      components/, hooks/     ChatWidget, robot avatar, messages, useChat
  test/setup.ts               jsdom stubs and next/image mock
```

## Where new code goes
- A new page: a thin file under `src/app/(shop)/...` that loads data through a feature API module and renders feature components.
- A new feature: `src/features/<feature>/` with its own `api/`, `components/`, `hooks/`, `data/` and types. Import other features only through their public modules (API functions, types, shared components), never their JSON.
- Shared UI used by more than one feature (`Button`, `Reveal`, `SectionHeading`, `FacebookLink`, `JsonLd`) currently lives in `features/shop/components`. If a third feature needs them, move them to `src/components/ui/` in one refactor.
- App-wide configuration goes in `src/lib/`.
- New data columns: add them to the parser's column list, the `guide` sheet and the TypeScript type, then run `npm run data:build`.

## Data flow

```text
data/products.xlsx --npm run data:build--> src/data/*.json --> features/*/api/* --> pages and route handlers --> components
                                                                                 \--> /api/* --> browser (chat)
```

## Commands
- `npm run dev` / `npm run build` / `npm start`
- `npm run lint`, `npx tsc --noEmit`, `npm test`
- `npm run data:build` after editing `data/products.xlsx`

## Working on Windows (agents)
- PowerShell blocks `npm.ps1`: call `npm.cmd` and `npx.cmd`.
- Write files as UTF-8 without BOM. A BOM in `package.json` breaks Turbopack.
- When editing with PowerShell string replacement, pass a list of pairs and check every match before writing. A single pair `@(@("a","b"))` flattens into two strings and replaces single characters.