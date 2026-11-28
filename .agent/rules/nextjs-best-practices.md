---
trigger: always_on
---

# Next.js + React best practices (e-commerce)

Adapted from the `vite-react-best-practices` skill. Only rules that still apply to Next.js (App Router) are kept.

Before writing Next.js code, read the matching guide in `node_modules/next/dist/docs/`. This Next.js version differs from older versions.

## Code quality
- Follow standard patterns. Write clear, maintainable code that a new teammate can follow.
- DRY: if the same logic or markup appears twice, extract it into a shared component, hook, helper or constant. Repeated colors, class strings and copy belong in one place (theme tokens in `globals.css`, shared helpers, `content.ts`).
- Keep data (products, slides, reviews, nav links) out of components. Components render data and do not own it.
- One component, hook or helper per file. Name by what it does. Keep functions short with one job.
- Do not use regular expressions when a simple approach gives the same result (`includes`, `startsWith`, `split`, `replaceAll`, `Intl`, `URL`). Use a regex only when the logic cannot be written clearly without one, and explain why in a comment.
- No dead code, no commented-out code, no `any`. Use explicit types at module boundaries.

## Structure (colocation)
- Group code by feature, not by file type. Avoid one large `components/` or `hooks/` folder.
- Keep `src/app/**/page.tsx` and `layout.tsx` thin. They map a URL to a feature and hold no business logic.
- Put feature code in `src/features/<feature>/` (components, hooks, data, types). Put shared helpers in `src/lib/`.

## Server and client components
- Components are Server Components by default. Add `"use client"` only for state, effects, event handlers or browser APIs, and keep it as low in the tree as possible.
- Fetch data in Server Components where possible. Run independent fetches in parallel (`Promise.all`) to avoid waterfalls.
- Do not call `new Date()` or `Math.random()` in Server Components. Next.js blocks this during prerender.
- Use TanStack Query only for client-side server state (polling, mutations, infinite lists). Declare queries once with `queryOptions`, and set `staleTime` deliberately.

## SEO (required for every public page)
- Set `metadataBase` once in the root layout. Export `metadata` or `generateMetadata` from each page with a unique title, description, canonical URL (`alternates.canonical`) and Open Graph and Twitter data.
- Provide `app/robots.ts`, `app/sitemap.ts` and an Open Graph image (`opengraph-image`).
- Add JSON-LD structured data (`Organization`, `Product`, `ItemList`, `BreadcrumbList`). Escape `<` when serializing JSON into a script tag.
- Use one `<h1>` per page and a correct heading order. Use semantic landmarks (`header`, `nav`, `main`, `footer`, `section`).
- Use real `<a href>` links for navigation. Every image needs meaningful `alt` text, or `alt=""` / `aria-hidden` when decorative.
- Read the site URL from one source (`src/lib/site.ts`, fed by `NEXT_PUBLIC_SITE_URL`). Never hard-code the domain elsewhere.

## Images
- Use `next/image`, not `<img>`, for photos. Inline SVG is fine for small decorative art.
- Give every image `width` and `height` (or `fill` with a sized parent) to prevent layout shift (CLS).
- Add `priority` to the one hero/LCP image only. Leave all other images lazy.
- Set `sizes` to the real rendered width. A wrong `sizes` makes the browser download the largest candidate.
- Allow remote image hosts explicitly in `next.config.ts` (`images.remotePatterns`). Keep `images.formats` as AVIF and WebP.

## Caching and performance
- Prefer static rendering. Only make a route dynamic when it truly needs request-time data.
- Set `Cache-Control` headers in `next.config.ts` for files served from `public/`. Hashed files under `/_next/static` are already immutable.
- Load fonts with `next/font` (self-hosted, no layout shift). Keep client JavaScript small.
- Respect `prefers-reduced-motion` for every animation.

## Memoization
- Do not add `useMemo`/`useCallback`/`memo` by default.
- Add them only for profiled hot paths, or when a value feeds an effect dependency array and must stay stable.
- If React Compiler is enabled (`reactCompiler: true` plus `babel-plugin-react-compiler`), it handles most memoization. Leave existing memoization in place unless tested. `"use no memo"` opts a component out.

## Environment variables
- Variables are server-only by default. Only `NEXT_PUBLIC_*` values are inlined into the browser bundle, so never put secrets there.
- Keep secrets in `.env.local` (git-ignored). Commit a `.env.example` with names only.

## Testing and validation (required before reporting work as done)
- Write tests with Vitest and Testing Library for new logic and interactive components (data integrity, helpers, hooks, filters, sliders, SEO output).
- Run all of these and fix every failure before saying the work is finished: `npm run lint`, `npx tsc --noEmit`, `npm test`, `npm run build`.
- Report which checks ran and their results. Do not claim success for a check that was not run.
