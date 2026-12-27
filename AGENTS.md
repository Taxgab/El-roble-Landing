# AGENTS.md

Static, single-page marketing site for Carpintería El Roble (custom woodworking, Buenos Aires). No framework, no build step, no package manager, no tests. Three hand-written files plus images.

## Preview

There is no dev server, bundler, or npm script. Open `index.html` directly in a browser, or serve the folder with any static server. Do not add tooling or run `npm install` — the site is intentionally dependency-free.

## Layout

- `index.html` — the entire page, one `<section>` per block. Copy is Spanish (`lang="es"`).
- `styles.css` — all styles, authored as a **single minified line** (~17.5 KB).
- `script.js` — classic (non-module) script loaded at the end of `<body>`. Only mobile/compat menu (Escape/click-outside dismissal, scroll lock, a focus trap that cycles between the toggle button and the menu links so Tab cannot escape to covered content, and a `matchMedia` listener that closes the menu with `setMenu(false, false)` when the viewport leaves the compact breakpoint, so scroll lock is released and focus is not sent to a hidden button), the marquee pause toggle, scroll-reveal (feature-checked IntersectionObserver with synchronous fallback), stat counters, and footer year.
- `assets/` — live files only. `.webp` sources + `.jpg` `<picture>` fallbacks for every photo. The seven re-shot photos carry a `-v2` suffix (clean crops without the printed marketing frame) and `tv-nuevo` keeps its name; each has its original width (1086 or 941, `tv-nuevo` 577) plus `-800` and `-480` variants wired through `srcset`/`sizes` (no variant is upscaled); `og-cover.jpg` (1200x630 OG/Twitter image), `logo-mark.png`/`.webp` (wordmark), `favicon-32.png` + `apple-touch-icon.png`, and `assets/fonts/*.woff2` (self-hosted). All original big PNGs, unreferenced jpg/png art, and `assets/source/` were deleted.
- `robots.txt` + `sitemap.xml` — root-level, single page, canonical domain `https://www.elroble.ar/` (canonical, `og:url`, sitemap and robots all point at `www`).
- `vercel.json` — sets `Cache-Control: public,max-age=31536000,immutable` for `/assets/(.*)` and 308-redirects the bare host `elroble.ar` to `www.elroble.ar` (`has` matched with the exact `eq` form, never as a regex). HTML caching is untouched (Vercel default).

## Gotchas

- `styles.css` is one line on purpose. Append rules to that same line; do not pretty-print or reformat it (noisy huge diffs, and line-based readers truncate it). Read it with a raw/streaming method, not a single-line viewer.
- Scroll-reveal is gated on a `js` class: CSS hides `.js .reveal`, and `script.js` adds `.visible` via `IntersectionObserver` (queries `.reveal` once at load). The `js` class comes from an inline `<script>` in `<head>`; the `script.js` tag's `onerror` removes it, so content stays visible if the script fails to load. New content must carry `class="reveal"` and be in the DOM at load to be observed.
- The WhatsApp number `5491131370003` appears **nine times** in `index.html` (nav CTA, hero CTA, one per service row, contact CTA, floating button); the JSON-LD `telephone` carries the matching `+54 9 11 3137-0003`. wa.me format is country code with no `+`, spaces, or dashes. Each link carries its own URL-encoded `?text=` (the five service rows each have a service-specific inquiry).
- The compact menu (hamburger + dropdown nav) applies at **`max-width: 980px`**: CSS has a `@media(max-width:980px)` block (before the mobile block, which overrides `top` to 86px), and `script.js` uses the same `980px` value in `matchMedia`. Change one and the other must change with it. Between 761 and 980 the rest of the tablet layout is unchanged.
- `body::after` is a full-viewport film-grain overlay (`z-index:99`, `mix-blend-mode:overlay`, inline SVG noise). It renders above everything — anything meant to sit on top of the grain needs a higher `z-index`.
- The two manifesto stats animate from `[data-count]` / `data-suffix` attributes read by `script.js`; keep the attribute and the literal fallback text in sync.
- Photos share a warm colour grade applied via `filter` on `.hero-image`, `.feature-photo img`, `.card img`, `.contact-image`. New photos inherit it; do not add a second `filter`.
- Theme tokens live in `:root`: `--ink`/`--ink-soft`, `--paper`/`--paper-2`/`--paper-3`, `--warm` (sienna accent), `--brass`/`--brass-soft` (gold accent), `--brass-ink` (darkened brass for small text ≥4.5:1 on `--paper`), `--bone` (text on dark), `--line`, `--wa`/`--wa-hover`/`--wa-ink` (WhatsApp green), `--ig-a`…`--ig-e` (Instagram gradient stops), plus the `--display`/`--sans`/`--mono` font vars. There should be **no hardcoded hex outside `:root`**. Fonts are self-hosted: `@font-face` rules sit at the top of `styles.css` pointing to `assets/fonts/*.woff2` (DM Mono 400/500, Libre Caslon Display 400, Plus Jakarta Sans as one variable file declared `font-weight:400 700`). `index.html` preloads the var-sans and display faces; there is no Google Fonts request.
- `script.js` is defensive: `#year` is null-guarded and the menu button/nav use optional chaining, so removing those elements will not throw.
- Git: repo at `github.com/Taxgab/El-roble-Landing`, branch `main`. No CI, lint, or formatter config. `.atl/` is gitignored (auto-generated by gentle-ai); do not hand-edit it.

## Conventions

- Keep user-facing copy and `aria-label`s in neutral Spanish.
- Sections use a numbered kicker pattern (`01 El oficio`, `02 Proyectos a medida`, …); keep numbering consistent when inserting sections.
