# AGENTS.md

Arabic-first (RTL) marketing site for the Riyadh massage/spa brand "درة المساج / درة سبا". Static Vite 7 + React 19 + Tailwind v4 multi-page app; no backend, tests, lint config, or CI.

## Entries (Vite multi-page, see `vite.config.ts`)
- `/` → `index.html` → `src/main.tsx` → `src/App.tsx` — main center landing. Styling is mostly hand-written CSS in `src/index.css`, not Tailwind utilities.
- `/home/` → `home/index.html` → `src/home/main.tsx` → `src/home/App.tsx` — home-service landing. Tailwind utilities + `src/home/index.css`.
- `/gifts/` → `gifts/index.html` → `src/gifts/main.tsx` → `src/gifts/App.tsx` — gift packages. Tailwind utilities + `src/gifts/index.css`.
- `/home-winter/` → `home-winter/index.html` → `src/home-winter/main.tsx` → `src/home-winter/App.tsx` — winter redesign of the home-service landing (single-page, own Tailwind `src/home-winter/index.css`, images in `public/home-winter/images/`).
- `/al-yasmin/` → `al-yasmin/index.html` → `src/al-yasmin/main.tsx` → `src/al-yasmin/App.tsx` — standalone branch landing copied from the supplied project; its images live in `public/al-yasmin/images/` and use `/al-yasmin/images/` URLs.
- `/Irqah/` → `Irqah/index.html` → `src/irqah/main.tsx` → `src/irqah/App.tsx` — standalone Arqah branch landing; its images live in `public/Irqah/images/` and use `/Irqah/images/` URLs.
- `/dhahrat-laban/` → `dhahrat-laban/index.html` → `src/labn/main.tsx` → `src/labn/App.tsx` — standalone Dhahrat Laban branch landing; its images live in `public/dhahrat-laban/images/` and use `/dhahrat-laban/images/` URLs.
- `/winter/` → `winter/index.html` — self-contained winter campaign landing (inline CSS/JS, no React entry); local assets in `public/winter/images/`.
- `/ash-shifa/` → `ash-shifa/index.html` → `src/ash-shifa/main.tsx` → `src/ash-shifa/App.tsx` — standalone Ash-Shifa branch landing copied from `shifaaaa`; its images live in `public/ash-shifa/images/`.
- The pages are self-contained: separate components and CSS entries. Only share code across the trees if a change really requires it.
- The dev-only middleware in `vite.config.ts` rewrites `/home`, `/gifts`, `/home-winter`, `/winter`, `/al-yasmin`, `/Irqah`, `/dhahrat-laban`, and `/ash-shifa` to trailing-slash paths; production relies on the built directory `index.html` files.
- Canonical/OG URLs use `https://durtalmsaj.sa`; root sitemap at `public/sitemap.xml` lists `/`, `/home/`, `/gifts/`, `/home-winter/`, `/al-yasmin/`, `/Irqah/`, `/dhahrat-laban/`, and `/ash-shifa/`.

## Commands
- `npm run dev` / `npm run build` / `npm run preview`. Use npm: `node_modules` was installed by npm (`node_modules/.package-lock.json`), though `pnpm-lock.yaml` is also tracked — don't casually delete either lockfile.
- `npm run build` does not typecheck. Run `npx tsc --noEmit`; it currently fails with 5 pre-existing TS6133 unused-variable errors in `src/home/components/ResponsiveImage.tsx` and `vite.config.ts` (strict `noUnusedLocals`/`noUnusedParameters`).
- `npm run optimize-images` (sharp) reads `public/home/images/` and writes `public/home/images/optimized/` (not present in the repo). Only `ResponsiveImage.tsx` would consume it, and that srcset block is commented out — don't enable one side without generating the other.
- No test runner, linter, or formatter is configured; don't invent commands or config.

## Content rules
- `CONTENT_NOTES.md` is the decision log for copy, prices, offers, phone links, maps, and reviews. Read it before changing any of that; keep it updated when you do.
- All user-facing copy is Arabic; pages set `lang="ar" dir="rtl"`. Keep strings and direction intact.
- Phone conventions (documented but easy to break): `tel:` links use local Saudi numbers (`0501262512` branches, `0502076285` home); WhatsApp uses `wa.me/966...` with `encodeURIComponent`-encoded Arabic messages. Numbers are duplicated per page — `src/data.ts` (main), constants in `src/home/App.tsx`, `src/gifts/data/packages.ts` — update all copies together.
- Main-page package/service data lives in `src/data.ts`; review source data is the root-level `reviews.json`, imported by `src/components/ReviewCarousel.tsx`. Don't fabricate figures: unverified prices, dates, and totals were deliberately omitted.

## Page-specific gotchas
- Timed overlays differ per page: main shows a call prompt after 35 s (`src/components/DelayedCallPrompt.tsx`); gifts opens a gift popup after 120 s, forceable for testing with `?popup=true` or `#popup` (`src/gifts/components/GiftWhatsAppPopup.tsx`, dismissal stored in sessionStorage). Home and home-winter have no timed overlay — their WhatsApp CTAs are plain `wa.me` links (sticky bar + floating button).
- Animation imports differ per page: main uses `motion/react`, home uses `framer-motion` (both v13, same library). Match the page you're editing.
- Gifts fonts load from external CDNs (`arbfonts.com`, `db.onlinewebfonts.com`, Google Fonts), declared in both `gifts/index.html` and `src/gifts/index.css`.
- SEO: all pages use `https://durtalmsaj.sa` in canonical/OG/Twitter tags with absolute image URLs and trailing-slash paths; root `public/sitemap.xml` and `public/robots.txt` serve the four pages. The old `public/home/sitemap.xml` and `public/home/robots.txt` are served at `/home/...` (not root) and are kept in sync manually.

## Vercel team, projects, and deployment targeting
- Active Vercel auth is `$env:VERCEL_TOKEN` (prefix `vcp_5V5D`, 60 chars). Always pass `--scope dorh-spa`; the CLI default scope `dorratalmasaj-9893` is stale and returns `Error: Not authorized: Trying to access resource under scope "dorratalmasaj-9893"`. The old personal scope `idrissimahdi2020gmailcoms-projects` is superseded.
- Team `dorh-spa` / `DORH SPA` projects:
  - `sadamjasid` `prj_stfSN3WfpVsEvAFZ63A1frcc2ov4` → `https://durtalmsaj.sa` (this workspace's live site).
  - `durra-spa-landing-page` `prj_ZqMlj5N3S8YD4AlnIAFUPpEjBU57` → `https://dorhspa.sa` (source: `C:\Users\mahdi\Desktop\client Projects\durra-spa-landing-page-design`).
  - `main-url` `prj_jJA1gohkVvHYs7YH1YtvCCwOTY3L` → `https://dohfloward.com`.
- Deploys are Git-based (Vercel GitHub integration), so `.vercel/project.json` is irrelevant to production deploys: `sadamjasid` is linked to `mahdi6534/sadamjasid` (production branch `main`, `rootDirectory` empty), and `durra-spa-landing-page` is linked to `mahdi6534/durra-spa-landing-page` (production branch `master`, `rootDirectory` empty). Pushing a commit to those branches builds and deploys the site automatically.
- Stale local link: `.vercel/project.json` in this repo still points to the old personal-scope project `prj_yKLMcQhDIQtFCDQuO61pOBWEcIj7` / `team_FeFw6swfsFKSFLsYrcgGjUo1`, and `durra-spa-landing-page-design` has no `.vercel/project.json`. This only affects manual CLI deploys (`vercel --prod`); if using the CLI, pass `--scope dorh-spa --project sadamjasid` / `--project durra-spa-landing-page` explicitly rather than relying on the local link.
- Deleted dead project `institutional-academy-website-design` `prj_obW3T809vvDpU4ObMouCRL3XsdkE`; `abdelrahmanamr-academy.com` still needs its Vercel nameservers (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`) removed at the registrar before `vercel domains rm` will succeed (409 otherwise).

## CDN caching policy (decided: fix caching only, do NOT touch billing)
- Diagnosis (Dec 1–23, `vercel metrics --scope dorh-spa`): 2,045,664 CDN requests, 67,033,476,555 bytes FDT; 1,347,266 on `durra-spa-landing-page` (66%), 683,270 on `sadamjasid` (34%), 96% from Saudi Arabia. `font/woff2` = 668,546 (33%, biggest single content type) and `httpStatus=304` = 591,629 (29%, mostly cache revalidations of those same fonts/assets). `cacheResult=HIT` = 2,026,613, so CDN caching works; the problem is browser cache headers. Both `dorhspa.sa` and `durtalmsaj.sa` returned `cache-control: public, max-age=0, must-revalidate`.
- Root-cause fix: add `vercel.json` `headers` in **both** `C:\Users\mahdi\Desktop\client Projects\durra-spa-landing-page-design` (`dorhspa.sa`, 66%, exact Tajawal/Amiri/Cormorant `.woff2` files in `public/fonts/`) and this repo (`durtalmsaj.sa`, 34%). No `/(.*)` catch-all — HTML keeps Vercel's default `public, max-age=0, must-revalidate` so deploys go live immediately. Rules:
  - `/assets/(.*)` (Vite content-hashed JS/CSS; no `public/assets/` in either repo, `vite.config.ts` uses Vite defaults `assets/[name]-[contenthash].[ext]`) → `public, max-age=31536000, immutable` (safe: new deploy = new filename).
  - `/fonts/(.*)` and `/(.+)/fonts/(.*)` → `public, max-age=31536000` (no `immutable`; rename file if a font changes).
  - `/images/(.*)`, `/(.+)/images/(.*)`, `/favicon(.*)`, `/(.+)/favicon(.*)`, `/apple-touch-icon.png`, `/site.webmanifest` → `public, max-age=86400` (1-day TTL, no `immutable` — images/favicons may be swapped later in place). The `/(.+)/...` rules cover nested branch dirs for all 9 pages (`/winter/`, `/home-winter/`, `/gifts/`, `/al-yasmin/`, `/Irqah/`, `/dhahrat-laban/`, `/ash-shifa/`, `/home/`). Covers 156/160 files in `public/`; only `robots.txt` and `sitemap.xml` (root + `/home/`) stay uncached by default.
- 304 breakdown (Dec 1–23 = 23 days, 2,045,664 total CDN requests ≈ 2.67M/full month, 591,629 304s ≈ 25,723/day; top 100 paths = 588,495 = 99.5%, remaining 3,134 spread over other paths). Mutually exclusive file-type breakdown of the top 100 paths (sums to 588,495): `.woff2` 320,257 (23 files), `.js` 85,131 (36), `.jpg` 43,224 (12), `.png` 34,854 (7, includes favicon PNGs), `.css` 32,937 (7), HTML `/` + `/home` 22,363 (2), `site.webmanifest` 15,585 (1), `.svg` 11,368 (2), `.ico` 11,190 (1), `.webp` 7,234 (8), `.ttf` 4,352 (1).
- By rule: `/fonts/` 293,348 + `/home/fonts/` 5,237 = 298,585 (50.6%), `/assets/` 181,364 (30.7%), long-cached total 479,949 (81.2% best case — requires returning visitors with intact browser caches; new visitors always fetch all assets). `/images/` 15,125 + `/home/images/` 3,038 + favicons/apple-touch-icon 52,323 + `site.webmanifest` 15,585 = 86,071 (14.6%) cut to at most one revalidation/day. Only HTML 22,363 + `/home` 200 stay uncached by default.
- One `dorhspa.sa` page load requests **12 distinct font files**, all with `crossorigin` on the 6 `<link rel="preload">` tags in `index.html` and matching URLs in `src/assets/fonts/fonts.css` (19 `@font-face` rules total; 7 `latin-ext` subsets not triggered for Arabic/Latin text). No double downloads.
- Verify after deploy with `HEAD` on both domains (font, image, hashed asset, `/`) and re-check the 304 share via `vercel metrics --scope dorh-spa --all vercel.cdn_request.count` and `... httpStatus`.
- Google Fonts CDN was evaluated as an alternative (removes font requests from Vercel's meter entirely, `fonts.gstatic.com` serves `max-age=31536000` with `unicode-range` subsets), but rejected for now: extra external origins/reliability risk for a 96%-Saudi audience, visitor IP shared with Google, and custom `Hacen-Tunisia` fonts are not on Google Fonts. Self-hosting + the 1-year font TTL already removes nearly all repeat font requests.
- Billing facts (read-only, do not change): Vercel auto-upgraded `Flat Rate CDN 1M` → `Flat Rate CDN 10M` ($20/mo) after December exceeded 1M requests; no on-demand CDN/FDT overage. Pro is $20/mo, so total is $40/mo under `Flat Rate CDN 10M`. CLI has no `vercel billing`/`invoices`; use `$env:VERCEL_TOKEN` against `GET https://api.vercel.com/v1/billing/charges?from=...&to=...&teamId=dorh-spa`. Observability Plus errors and `Costs not found (404)` only occur under the old personal scope.
