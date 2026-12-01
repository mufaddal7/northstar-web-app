# Northstar Project Guidance

## Scope & Architecture
- **Workspace:** Work only in the active Next.js App Router codebase; ignore legacy `v1`, `v2`, and `v3` folders.
- **Brand & Tokens:** Maintain Northstar’s navy-and-gold palette, theme tokens, logos, fonts, and light/dark mode support. Never hard-code surface colors where theme variables exist.
- **Components & Styling:** Compose pages using `Shell`, `Section`, `PageHero`, `SectionHeading`, `ButtonLink`, and `CtaBand`. Scope Tailwind/CSS locally; modify global CSS only for site-wide tokens or base styles.
- **Component Organization:** Keep components grouped by responsibility or domain under `components/`, including `ui` for stateless reusable primitives, `icons`, `layout`, `forms`, `back-office`, `lead-capture`, and page/domain groups. Each group must expose its public components through an `index.ts` barrel, and consumers should import from the group barrel rather than individual implementation files. Add new stateful components to the most specific domain group instead of the `ui` library.
- **Data & Security:** Keep secrets in environment variables. Use durable external storage (never local filesystem) for persistent state on Vercel.
- Back-office data and identity records must use the Neon-backed stores. Never expose them through public routes or `NEXT_PUBLIC_*` variables.
- The restricted back office is entered only through `/back-office/login`; do not add a public navigation link to it.
- Enforce access with the permission registry in `lib/back-office/rbac.ts` and server-side guards on every portal page or API route. Do not rely on hidden UI links as authorization.
- Back-office sessions must remain HTTP-only, same-site, revocable and server-validated. Passwords must remain salted and hashed with the existing server-side crypto approach.
- Use the hybrid back-office session model: verify the two-minute HMAC-signed access token for ordinary portal reads, refresh it through `/api/back-office/session/refresh`, and retain the database-backed opaque session as the source of truth.
- Never authorize state-changing actions from the access token alone. User management, password changes, lead mutations, logout, refresh, and protected API actions must force fresh database session and permission validation.
- Keep `BACK_OFFICE_JWT_SECRET` in deployment environment variables; never expose tokens, signing secrets, roles, or permissions through `NEXT_PUBLIC_*` variables.
- Keep RBAC permissions explicit and least-privilege. Add a permission before adding a new protected capability, and audit changes to user access.
- The back-office lead inbox is the internal view of website inquiries, maturity scans and newsletter subscriptions. Do not introduce a separate leads micro-app or URL unless the product scope explicitly changes.

## Responsive Design, UX & Accessibility
- **Breakpoints & Large Screens:** Design mobile-first (`360px+`) and scale cleanly across `1920×1080` (FHD), `2560×1440` (QHD), `3440×1440` (ultrawide), and `3840×2160` (4K/high-DPI). Cap readable content with `max-width` containers (`1200px–1440px`) while letting section backgrounds bleed full-width. Use fluid units (`clamp()`, Grid/Flexbox), sharp SVG/high-DPI assets, and balanced vertical heights (`min-height` over rigid `100vh`). Prevent horizontal overflow.
- **Accessibility & Motion:** Use semantic HTML, valid heading hierarchy, descriptive links, visible focus states, accessible control labels, and comfortable touch targets. Keep animations subtle and respect `prefers-reduced-motion`.

## Copy & SEO
- **Voice:** Write clear, business-focused copy leading with reader problems and practical outcomes. Define technical terms/acronyms. Avoid filler, hype, unverified claims, and **em dashes (`—`)**.
- **Page Intent:** Give every page a single clear goal, relevant low-pressure CTA, and natural internal links.
- **GEO-friendly structure:** Make pages useful to both people and answer engines by answering the primary question early, defining terms on first use, using explicit comparison language, showing concrete scenarios, keeping claims visible and verifiable, and linking related guidance naturally. Use clear headings and concise takeaway blocks instead of keyword repetition.
- **Metadata & Indexing:** Use the shared metadata helper on all public pages for unique titles, descriptions, canonical URLs, and OG/Twitter cards (using the branded share-card generator unless a custom cover adds clear value). Avoid `meta keywords` and keyword stuffing.
- **Crawling & Schema:** Keep `app/sitemap.ts` and `app/robots.ts` synced with indexable routes. Set `noindex` on utility/offline/404 pages and exclude them from the sitemap. Ensure JSON-LD structured data strictly reflects visible on-page facts.

## Verification
- Reuse existing TypeScript/Tailwind utilities rather than duplicating logic.
- Run the narrowest relevant check after changes: `yarn lint`, `yarn typecheck`, or `yarn build`.
- If `yarn build` modifies `next-env.d.ts`, restore its tracked state before finishing.
- For back-office changes, verify unauthenticated redirects, permission-denied redirects, session invalidation, and the database bootstrap path in addition to the normal TypeScript and lint checks.