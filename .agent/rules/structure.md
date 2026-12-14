---
trigger: always_on
---

# Project structure

Next.js 16 (App Router) storefront and admin for Tiệm Mộc Lành / The Gentle Nature. TypeScript, Tailwind CSS 4, motion, Vitest. Data lives in the NestJS API in the sibling repository `../the-gentle-nature-api` (PostgreSQL, product photos, chat answers, consult delivery, admin sign-in). This app renders pages, handles SEO and hosts the admin screens.

## Source map

```text
src/
  app/                        Routing only: thin pages, layouts, metadata files
    layout.tsx                Root layout: fonts, global metadata, <html lang="vi">
    (shop)/layout.tsx         Storefront shell: providers, Header, Footer, ChatWidget
    (shop)/page.tsx           Home page
    (shop)/products/[slug]/   Product detail page and its not-found page
    admin/login/              Admin sign-in
    admin/(protected)/        Admin screens (products, chat topics); the layout requires the token cookie
    robots.ts, sitemap.ts, icon.png, apple-icon.png, favicon.ico, opengraph-image.png
    globals.css               Tailwind import, theme tokens (@theme), keyframes
  lib/
    site.ts                   siteConfig: name, URL, currency, fanpage, Zalo contacts
    apiUrl.ts                 API_URL (plain module, also read by next.config.ts)
    api.ts                    fetchApi, ApiError, ApiUnavailableError, renderWithApi (server only)
    cacheTags.ts              Cache tags of storefront reads (products, chat-topics)
  features/
    shop/                     Catalog, favorites, home sections, product page
      api/products.ts         getProducts, getProductBySlug, getPrerenderSlugs (GET /api/products...)
      components/, hooks/, assets/
      categories.ts           Category ids, names, colors, illustrations (ids match the API's categories.ts)
      products.ts             Product types and pure helpers (formatPrice, productHref, ...)
      content.ts, shipping.ts, variantTones.ts, scrollToSection.ts, seo.ts, motion.ts, theme.ts
    chat/                     Chat assistant
      api/chatData.ts         Server: getChatSuggestions (GET /api/chat/suggestions)
      api/chatClient.ts       Browser: requestChatReply -> POST /api/chat (rewritten to the API)
      toChatReply.ts          Fills {{placeholders}} and adds product links to an API reply
      suggestTopics.ts        Suggestions while typing, MAX_MESSAGE_LENGTH
      normalizeText.ts        Accent-insensitive text matching
      components/, hooks/     ChatWidget, robot avatar, messages, useChat
    consult/                  "Cần tư vấn" form; api/consultClient.ts -> POST /api/consult (rewritten to the API)
    admin/                    Admin screens
      api/adminSession.ts     Token cookie (HttpOnly, path /admin)
      api/adminApi.ts         Calls to /api/admin/* with the admin token, never cached
      actions/                Server Actions; each expires the storefront cache (expireStorefront.ts)
      components/, hooks/     Forms, image manager, nav
      productForm.ts, chatTopicForm.ts, formText.ts   Text fields <-> API payloads (one item per line)
  test/setup.ts               jsdom stubs and next/image mock
  test/fixtures.ts            Snapshot of the catalog and chat questions for tests (fixtures/*.json)
Dockerfile, docker-compose.yml   Storefront image; compose runs the whole site and includes the API's compose file
```

## Where new code goes
- A new page: a thin file under `src/app/(shop)/...` that loads data through a feature API module and renders feature components.
- A new feature: `src/features/<feature>/` with its own `api/`, `components/`, `hooks/` and types. Import other features only through their public modules (API functions, types, shared components).
- New data or business rules belong in the API (`../the-gentle-nature-api`): an entity, a migration, a Zod schema and an endpoint there, then a function in the feature's `api/` module here.
- Shared UI used by more than one feature (`Button`, `Reveal`, `SectionHeading`, `FacebookLink`, `JsonLd`) currently lives in `features/shop/components`. If a third feature needs them, move them to `src/components/ui/` in one refactor.
- App-wide configuration goes in `src/lib/`.

## Data flow

```text
PostgreSQL + photos --> NestJS API --fetch, tagged cache--> features/*/api/* --> pages --> components
                          ^   ^-- /api/chat, /api/consult, /uploads/* (rewrites in next.config.ts) <-- browser
                          '------ /api/admin/* with the admin token <-- admin Server Actions
```

## Commands
- `npm run dev` / `npm run build` / `npm start` (the API must be running for live data; `docker compose up -d db api` in the API repo)
- `npm run lint`, `npx tsc --noEmit`, `npm test`
- `docker compose up -d --build`: the whole site

## Working on Windows (agents)
- PowerShell blocks `npm.ps1`: call `npm.cmd` and `npx.cmd`.
- Write files as UTF-8 without BOM. A BOM in `package.json` breaks Turbopack.
- When editing with PowerShell string replacement, pass a list of pairs and check every match before writing. A single pair `@(@("a","b"))` flattens into two strings and replaces single characters.
