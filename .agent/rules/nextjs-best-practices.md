---
trigger: always_on
---

# Next.js + React best practices (e-commerce)

Adapted from the `vite-react-best-practices` skill and updated with the decisions made in this project. See `structure.md` for where code lives and `product.md` for content rules.

Before writing Next.js code, read the matching guide in `node_modules/next/dist/docs/`. This is Next.js 16 and its APIs differ from older versions (see "Next.js 16 specifics").

## Code quality
- Follow standard patterns. Write clear, maintainable code that a new teammate can follow.
- DRY: if the same logic or markup appears twice, extract it into a shared component, hook, helper or constant. Repeated colors, class strings, numbers and copy belong in one place (theme tokens in `globals.css`, `content.ts`, `shipping.ts`, `siteConfig`).
- A business number lives in exactly one constant (`FREE_SHIPPING_THRESHOLD`, `COMBO_DISCOUNT_PERCENT`). Text that mentions it reads the constant; chat answers stored in the API use a `{{placeholder}}` filled in code (`toChatReply.ts`).
- Keep data (products, slides, reviews, chat answers, nav links) out of components. Components render data and do not own it.
- One component, hook or helper per file. Name by what it does. Keep functions short with one job.
- Do not use regular expressions when a simple approach gives the same result (`includes`, `startsWith`, `split`, `replaceAll`, `indexOf`, `Intl`, `URL`, `String.normalize`). Use a regex only when the logic cannot be written clearly without one, and explain why in a comment.
- No dead code, no commented-out code, no unused assets, no `any`. Use explicit types at module boundaries.

## Naming
- All code identifiers are in English: variables, constants, functions, methods, hooks, components, types, interfaces, enums, props, CSS classes, test names, file names, folder names, route segments, API paths, HTML ids, JSON keys, spreadsheet sheet names and column headers. No Vietnamese or other languages, with or without diacritics (no `sanPham`, `gioHang`, `huong-dan`, `/san-pham`).
- Vietnamese belongs only in user-facing content: UI text, metadata, product and chat data, error messages shown to users and product slugs inside the data. Keep that copy in data or content files, not in identifiers.
- Names must say what the thing is or does. Avoid vague names (`data`, `info`, `temp`, `handle`, `doStuff`, `utils2`) and unclear abbreviations (`prd`, `qty2`, `cfg`). Common short forms are fine (`id`, `url`, `api`, `i` for a loop index).
- Casing:
  - `PascalCase` for React components, their files (`ProductCard.tsx`), types and interfaces.
  - `camelCase` for variables, functions, methods, hooks (`useAutoplay`) and non-component files (`productForm.ts`).
  - `UPPER_SNAKE_CASE` for module-level constants that are fixed values (`MAX_QUANTITY`).
  - `kebab-case` for folders, route segments, URL paths, CSS custom properties, HTML ids and chat topic ids.
  - Next.js reserved files keep their required names (`page.tsx`, `layout.tsx`, `route.ts`, `not-found.tsx`).
- Functions and methods start with a verb (`getProducts`, `formatPrice`, `parseBenefits`, `openCart`). Booleans read as a yes/no question (`isOpen`, `hasDiscount`, `canSubmit`, `inStock`). Event handler props use `onX`, and the functions passed to them use `handleX`.
- Collections are plural (`products`, `categoryIds`), single items are singular (`product`). Units go in the name when a value has one (`AUTOPLAY_MS`, `SWIPE_DISTANCE_PX`).
- Use one name per concept everywhere: the same word in the type, the variable, the file and the API (for example `product`, not `item` in one place and `goods` in another).
- Test files sit next to the code and are named after it (`products.test.ts`).
- Comments and commit messages are in English.

## Data and API layer
- The NestJS API (`../the-gentle-nature-api`) owns the data and the rules: products, photos, chat topics and matching, consult delivery, validation and admin sign-in. Its README lists the endpoints. Payloads are wrapped in a named key (`{ products }`, `{ product }`, `{ reply }`).
- Pages and components read data only through the feature API modules (`getProducts`, `getProductBySlug`, `getPrerenderSlugs` in `features/shop/api/products.ts`, `getChatSuggestions` in `features/chat/api/chatData.ts`). They call `fetchApi` from `src/lib/api.ts` with a cache tag from `src/lib/cacheTags.ts` and `revalidate` as a fallback.
- Storefront reads go through `renderWithApi`: when the API is not reachable during `next build` (a Docker image built before the API runs), the page renders on request instead of failing the build.
- The browser calls the API only through same-origin rewrites in `next.config.ts` (`/api/chat`, `/api/consult`, `/uploads/*`). There are no route handlers in this app and no CORS on the API. Add a rewrite when the browser needs another public endpoint.
- Admin screens call `/api/admin/*` from Server Actions with the token from the HttpOnly cookie (`features/admin/api`). Every action is a public POST endpoint: the API checks the token on every call. After a change, actions call `expireStorefront(tag)`.
- Browser-side checks (phone format, required fields) are for feedback only; the API validates again and its messages are shown when they are plain text.

## Server and client components
- Components are Server Components by default. Add `"use client"` only for state, effects, event handlers or browser APIs, and keep it as low in the tree as possible.
- Fetch data in Server Components (pages and layouts) and pass it down as props. Run independent fetches in parallel (`Promise.all`).
- Do not export constants or helpers that server code needs from a `"use client"` file. Server imports of a client module receive a client reference, not the value. Put shared values in a plain module (for example `features/shop/shipping.ts`).
- Do not call `new Date()` or `Math.random()` in Server Components. Next.js blocks this during prerender.
- Use TanStack Query only for client-side server state (polling, mutations, infinite lists). Declare queries once with `queryOptions`, and set `staleTime` deliberately.

## Next.js 16 specifics
- `params` and `searchParams` are Promises: `const { slug } = await params`. Type pages with `PageProps<"/products/[slug]">`, layouts with `LayoutProps<"/">` and route handlers with `RouteContext<"/api/products/[slug]">`.
- Pre-render dynamic routes with `generateStaticParams`. Product pages keep `dynamicParams` on, so products added in the admin render on first visit, and unknown slugs call `notFound()`.
- Expire cached data from Server Actions with `updateTag`, and also `revalidatePath("/", "layout")` for prerendered pages (see `expireStorefront.ts`). `revalidateTag` takes a second argument (`"max"`).
- The `priority` prop of `next/image` is deprecated. For the LCP image use `loading="eager"` with `fetchPriority="high"`.
- Turn a motion component into a Next link with `motion.create(Link)`. Internal navigation always uses `next/link`, also for hash links to another page (`/#products`).
- Links to a section of the home page use `SectionLink` (or `onClick={scrollToSectionOnClick}` on a motion link). Next.js does not scroll when the URL already has the same hash, and the unused hash then stops the next page from scrolling to the top.
- `globals.css` sets `scroll-behavior: smooth`, so `<html>` carries `data-scroll-behavior="smooth"`. Next.js 16 then turns smooth scrolling off during route changes, so a new page opens at the top.
- Tailwind CSS 4 runs through PostCSS (`postcss.config.mjs` with `@tailwindcss/postcss`). Theme tokens are declared in `@theme` inside `globals.css`.

## SEO (required for every public page)
- Set `metadataBase` once in the root layout. Export `metadata` or `generateMetadata` from each page with a unique title, description, canonical URL (`alternates.canonical`) and Open Graph and Twitter data, including the main product image on product pages.
- Keep `app/robots.ts`, `app/sitemap.ts` (home and every product) and the Open Graph image up to date.
- Add JSON-LD with the shared `JsonLd` component: `Organization` (with `logo` and `sameAs` for the fanpage), `WebSite`, `ItemList` on the home page, `Product` and `BreadcrumbList` on product pages. Never add `aggregateRating` without real reviews. Escape `<` when serializing.
- Use one `<h1>` per page and a correct heading order. Use semantic landmarks (`header`, `nav`, `main`, `footer`, `section`).
- Use real links for navigation. Every image needs meaningful `alt` text, or `alt=""` / `aria-hidden` when decorative.
- Read the site URL from `siteConfig.url` (`src/lib/site.ts`, fed by `NEXT_PUBLIC_SITE_URL`). Never hard-code the domain elsewhere.

## Images
- Product photos are uploaded in the admin and stored by the API (a local volume or Cloudflare R2), never hot-linked from another site. The API re-encodes uploads to WebP (max 2000 px, quality 90) and serves them at `/uploads/...`, which this app rewrites to the API so photos stay on the shop's domain.
  - The first photo is the main photo. The order and alt texts are edited in the admin.
  - The seeded photos keep their original files: the shop's marketing image is a lossless PNG, supplier photos are 1200x1200 WebP, certificates are listed last.
- Use `next/image`, not `<img>`, for photos. Render product photos through `ProductThumbnail` (it falls back to the `Bottle` illustration when a product has no image). Inline SVG is fine for small decorative art.
- Give every image `width` and `height`, or `fill` inside a sized, positioned parent (`relative aspect-square`), to prevent layout shift.
- Mark only the one LCP image per page as high priority (see Next.js 16 specifics). Leave all other images lazy.
- Set `sizes` to the real rendered width at each breakpoint, and keep it in a named constant next to the component (`CARD_IMAGE_SIZES`).
- Product photos carry text, so they are requested with `quality={PRODUCT_IMAGE_QUALITY}` (90). `next.config.ts` allows `qualities: [75, 90]` and serves AVIF and WebP. Stored photos have unique names and are cached as immutable by the API.
- Logos with a non-white background are cut out against a locally estimated background (exact float averages, not an 8-bit blur), keeping only pixels darker than the background. Check the result on dark and light backgrounds before using it.

## Animation and performance
- Animate only `transform` and `opacity`. Never animate layout properties. Heavy effects that caused lag (the 3D sprite-stack viewer) were removed; do not reintroduce per-frame work for decoration.
- Share motion presets from `features/shop/motion.ts` (`SPRING_SNAPPY`, `EASE_OUT_EXPO`, `VIEWPORT_ONCE`) and the `Reveal` wrapper instead of redefining transitions.
- Pause autoplay and decorative loops when they are not visible or when the user hovers. Respect `prefers-reduced-motion` (the `MotionProvider` and the rule in `globals.css`).
- Prefer static rendering with tagged, revalidated data. Only the admin screens are dynamic.
- Load fonts with `next/font`. Keep client JavaScript small.

## Responsive
- Build mobile first and check phones (360 px), tablets (768 px) and desktop (1280 px). No horizontal scroll.
- Inputs use 16 px text on phones so iOS does not zoom. Touch targets are at least 44 px.
- Fixed elements must not cover each other: the chat launcher moves up on product pages because of the mobile sticky add-to-cart bar, and the cart toast sits above the launcher. Respect `env(safe-area-inset-bottom)` on bottom bars.

## Memoization
- Do not add `useMemo`/`useCallback`/`memo` by default.
- Add them only for profiled hot paths, or when a value feeds an effect dependency array and must stay stable.

## Environment variables
- Variables are server-only by default. Only `NEXT_PUBLIC_*` values are inlined into the browser bundle at build time, so never put secrets there, and rebuild or restart `next dev` after changing them.
- Current variables: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FACEBOOK_URL` (must start with `https://`, links hide when empty), `API_URL` (the NestJS API, server only; also baked into the rewrites at build time). Secrets (admin password, Telegram, Zalo) live in the API's `.env`, not here.
- Keep real values in `.env.local` (git-ignored). Keep `.env.example` committed with placeholders.

## Testing and validation (required before reporting work as done)
- Write tests with Vitest and Testing Library for new logic and interactive components: API modules (with a stubbed `fetch`), form parsers, helpers, hooks, sliders, galleries and SEO output. Components use the catalog snapshot in `src/test/fixtures.ts`, never the network. Data rules, chat matching and endpoints are tested in the API repository.
- Browser APIs missing in jsdom (`IntersectionObserver`, `Element.scrollTo`) and `next/image` are stubbed in `src/test/setup.ts`. Add new stubs there, not in production code.
- Run all of these and fix every failure before saying the work is finished: `npm run lint`, `npx tsc --noEmit`, `npm test`, `npm run build` (with the API running, so pages prerender). Changes to the API also need its `npm run lint`, `npm run typecheck`, `npm test` and `npm run test:e2e`.
- For SEO, links and API behaviour, also check the built site with `next start` and real HTTP requests.
- Report which checks ran and their results, and what was not checked (for example visual review in a browser). Do not claim success for a check that was not run.