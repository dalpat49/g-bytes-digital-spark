## Migration: TanStack Start → Vite + React Router (JSX only)

### What changes

1. **Build system**
   - Replace `vite.config.ts` (uses `@lovable.dev/vite-tanstack-config`) with a plain `vite.config.js` using `@vitejs/plugin-react` only.
   - Add `index.html` at project root (Vite SPA entry).
   - Remove TanStack Start packages: `@tanstack/react-start`, `@tanstack/react-router`, `@tanstack/react-query` (keep query if still useful — optional).
   - Add `react-router-dom`.
   - Delete `tsconfig.json`, `src/server.ts`, `src/start.ts`, `src/router.tsx`, `src/routeTree.gen.ts`, `wrangler.jsonc`, `src/lib/error-page.ts`, `src/lib/error-capture.ts`.
   - Remove the `tsx` plugin block / cloudflare plugin entirely — output will be a static SPA build (`dist/`) with only client code.

2. **Entry & routing**
   - New `src/main.jsx` → mounts `<BrowserRouter><App/></BrowserRouter>`.
   - New `src/App.jsx` → defines all `<Route>`s with `react-router-dom` v6.
   - Replace every `createFileRoute(...)` in `src/routes/*.tsx` with plain page components in `src/pages/*.jsx`.
   - Replace TanStack `<Link to="/x">` with React Router `<Link to="/x">` (similar API, but no `params={{...}}` — use template strings for dynamic segments like `/blog/${slug}`).
   - Replace `Route.useParams()` with `useParams()` from `react-router-dom`.
   - SEO `head()` exports → use `react-helmet-async` OR just set `document.title` in a small effect (simpler, no extra dep). I'll use a tiny `useDocumentTitle` hook to keep it dependency-light.

3. **JSX-only conversion**
   - Convert all `.tsx` → `.jsx`, all `.ts` → `.js`. Strip type annotations, interfaces, generics.
   - Keep shadcn `src/components/ui/*` as JSX too (convert the ones actually used; remove the rest to keep the project lean).
   - `components.json` → set `"tsx": false`.
   - Update `tailwind` setup to v4 the same way it currently works (CSS-driven via `src/styles.css` `@import`), no config file needed.

4. **Files produced**
   - `index.html`, `vite.config.js`, `jsconfig.json` (for `@/*` alias + editor support).
   - `src/main.jsx`, `src/App.jsx`.
   - `src/pages/` — Home, About, Services (+ 7 sub-pages), Portfolio (+ slug), Blog (+ slug), Pricing, Contact, Careers, Team, FAQ, Support, Privacy, Terms, Technologies, Testimonials, NotFound.
   - `src/components/site/*.jsx` — navbar, footer, sections, effects, theme, counter, service-template (converted).
   - `src/lib/site-data.js`, `src/lib/utils.js`.
   - `src/styles.css` — kept as-is (already light theme).

5. **Build output**
   - `bun run build` produces a static `dist/` with only `index.html` + hashed JS/CSS chunks — no server bundle, no Worker, no SSR.

### Trade-offs you should know
- **Lovable's template is built around TanStack Start.** Going off-template still works (Vite SPAs build & preview fine), but the auto-managed Cloudflare Worker / SSR niceties go away. You get a pure SPA — refresh on deep links works because Lovable's hosting handles SPA fallback.
- **No SSR = weaker SEO out-of-the-box.** Per-page `<title>`/meta is set via JS only. Fine for an agency site, not ideal if SEO is critical.
- **Lovable Cloud / server functions** won't be wired through `createServerFn` anymore — you'd call edge functions or Supabase directly from the client.

### Scope question
Converting all 30+ existing pages 1:1 is doable but heavy. Confirm one of:
- **(A) Full migration** — convert every existing page/component as-is.
- **(B) Lean rebuild** — keep the same pages but trim unused shadcn components and the rarely-touched legal/support pages to keep the project tight.

Reply **A** or **B** (or tweak) and I'll execute.
