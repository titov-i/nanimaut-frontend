# Frontend track
Proposed stack: Next.js App Router, TypeScript strict, pnpm, CSS/Tailwind if justified, ESLint, Vitest or equivalent, Playwright for browser tests. Pin verified versions and lockfile, avoid speculative dependencies. Russian UI, responsive, accessible, fast. Design system: restrained visual hierarchy, reusable vacancy cards, filters and typography. Brand: Nanimaut (technical name may remain JobSearch).

## Milestones
F0 (owner authorization): initialize the frontend repository root, lockfile, lint/typecheck/test/build scripts, CI job, minimal layout and offline fixture adapter. No production endpoints or fabricated live listings.
F1: search/listing, job detail, employer directory/detail, occupation pages and filter state. SSR/SSG as appropriate; test loading/empty/error states, keyboard navigation, mobile and desktop. Mock data visibly labeled; no indexable mock deployment.
F2: after agreed M9 API, integrate typed read-only client, error handling, pagination, cache and freshness. Test real contracts via local backend, not external network. Remove mock production path.
F3: production SEO verification and performance, after owner approval and rights checks. No mass-generated thin pages.

## SEO requirements
Stable paths e.g. /vakansii/, /vakansii/backend/, /kompanii/{slug}/, /vakansiya/{id}-{slug}/. Proposed routes, not implemented. Semantic server-rendered HTML with links, unique title/H1, canonical URLs, crawlable pagination. Whitelist indexable filter combinations with real inventory and value; arbitrary query permutations noindex as appropriate. Sitemap contains canonical indexable pages only, accurate lastmod. No fake freshness. JobPosting only on eligible individual active job pages, with matching visible factual content; omit if required fields/rights absent. Remove markup when closed; show honest archive or return 404/410 according to policy. No markup on listing pages. Staging and fixtures not indexable; robots policy alone is not security. Verify rendered HTML and metadata with tests.

## UX and security
Direct original apply link, employer/source, observed freshness distinct from publication date, unknown salary/format shown as unknown. Do not conflate profession and skills. Sanitize any allowed HTML; no unsanitized dangerouslySetInnerHTML. Validate outbound links, no open redirects, no secrets in browser bundle, no direct DB access. Use accessible form labels, focus, semantic headings and keyboard interactions. Test empty, stale, closed, missing salary, pagination and API failure.

## Proposed gates
`pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm test:e2e` (define scripts at F0 and report exact working commands). Offline means no external data calls during tests/build; dependencies may be restored with approved network access. No remote font fetching at build. Browser tests use local app and fixtures.
