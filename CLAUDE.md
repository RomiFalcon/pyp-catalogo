# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A wholesale product catalog + admin panel for **P&P Distribuidora** (Argentine "dietética" wholesaler). Static frontend, no build step, no framework tooling — but backed by **Supabase** (Postgres + Auth + Storage) for product data and order logging. Deployed on Vercel from this repo's `main` branch (auto-deploys on every push); live at the project's `pyp-catalogo.vercel.app` domain.

There are two pages: `index.html` (the public catalog customers browse and order from) and `admin.html` (login-gated panel where the owner manages products and views orders).

## Running locally

There is no dev server config, package manager, or build step. Serve the directory with any static file server and open `index.html` or `admin.html`:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/index.html` (catalog) or `http://localhost:8000/admin.html` (admin panel). Use a fresh port (or a hard reload) after editing `catalog/CatalogApp.jsx` or `admin/AdminApp.jsx` — browsers aggressively cache `<script src>` tags for these files even across reloads, which can make edits appear not to have taken effect.

Both pages need real Supabase credentials in `catalog/supabaseClient.js` to load any data (see *Supabase backend* below) — without them, the catalog grid stays empty and the admin login will fail.

There is no lint, test, or build command — none are configured for this project.

## Architecture

### Public catalog (`index.html` / `catalog/`)

1. **`catalog/supabaseClient.js`** — creates `window.pypSupabase` from `SUPABASE_URL` + the public **anon key**. Loaded before everything else that talks to the database.
2. **`catalog/products.js`** — categories are a hardcoded local constant (fixed set, no admin UI to add/remove them); `products` is fetched async from Supabase (`select * from products where active = true`) into `window.PYP_CATALOG` (`{ whatsapp, categories, products }`). Once the fetch settles (success or failure) it fires a `pyp-catalog-ready` event on `window`.
3. **`catalog/CatalogApp.jsx`** — the React app (function components, no JSX build step — transformed in-browser by Babel standalone). Reads `window.PYP_CATALOG` **synchronously** at top-level (`const DATA = window.PYP_CATALOG`), so it must not be evaluated until the catalog fetch has resolved.
4. **`index.html`** — page shell, all CSS (inline `<style>` + `colors_and_type.css`), and script tags loading React/ReactDOM/Babel/Supabase-js from CDN. Because `CatalogApp.jsx` needs `PYP_CATALOG` ready before it runs, `index.html` does **not** load it via a static `<script type="text/babel" src="...">` tag — instead an inline script listens for `pyp-catalog-ready`, then fetches `CatalogApp.jsx`'s source as text, runs it through `Babel.transform`, and injects the compiled code as a new `<script>`. If you rename/move `CatalogApp.jsx`, update that inline loader too.

### Admin panel (`admin.html` / `admin/`)

- **`admin/AdminApp.jsx`** — Supabase Auth login (single owner account, created by hand in the Supabase dashboard — no public signup), a **Productos** tab (full list including hidden/inactive, add/edit form, image upload to the `product-images` Storage bucket, show/hide toggle), and a **Ventas** tab (read-only order list with today/7-day summary stats, expandable per-order detail). No category-creation UI — categories are the same fixed 6 from `catalog/products.js`, duplicated as a local `CATEGORIES` constant.
- Unlike the public catalog, `admin.html` loads `AdminApp.jsx` with a plain static `<script type="text/babel" src="admin/AdminApp.jsx">` — it doesn't need to wait for any async catalog fetch before evaluating (it fetches its own data inside `useEffect`, after mount).
- "Delete" a product = soft-delete: toggling the show/hide button flips `products.active`, it never issues a SQL `delete`.

### Supabase backend (`supabase/`)

- **`supabase/schema.sql`** — run once in the Supabase SQL Editor. Creates `products` and `orders` tables with Row Level Security (public can read active products / insert orders; only the authenticated admin can read everything and write products) and the public `product-images` Storage bucket.
- **`supabase/seed.sql`** — run once after `schema.sql`, to backfill the catalog that used to live hardcoded in `products.js`. Uses `on conflict (id) do update`, so it's safe to re-run.
- The `products` table's `description` column maps to the JS-side `desc` field (renamed in SQL because `desc` collides with the `ORDER BY ASC|DESC` keyword) — `catalog/products.js` does that mapping when it builds `window.PYP_CATALOG`.

### Product data model

Each product (whether in `supabase/seed.sql` or edited via the admin panel) has:
```js
{ id, cat, brand, name, img, desc, tags: [...], price, variants?, active }
```
- `price` is a flat number (ARS), nullable when the product is priced entirely by variant.
- `variants` is optional and shows a flavor/size selector chip row on the card. Two shapes are supported, and can be mixed as needed:
  - Plain strings (`"Chocolate"`) — variant only changes the cart line label; price/image stay the product's base `price`/`img`.
  - Objects (`{ name, img?, price? }`) — a variant can carry its own image and/or its own price (e.g. Arroyito alfajores price by flavor, Miel Pampa price by size). Missing `price`/`img` on a variant falls back to the product's own. The admin form always saves variant objects (never bare strings).
- When a product line comes in more than one real flavor/format with its own photo and the business wants each browsable/orderable separately (the common case), model it as **separate product entries** with distinct `id`s rather than `variants` — that's the pattern used throughout (e.g. each Chok alfajor flavor, each Pepas Yaiza flavor, each Pan de Molde variety are their own product). Reserve `variants` for cases where a single SKU is sold as "pick one of these," or where the business explicitly wants one card with a size/flavor selector on it (Miel Pampa sizes, Arroyito flavors).
- `cat` must match a `categories[].id`. Categories are fixed (six of them, hardcoded in both `catalog/products.js` and `admin/AdminApp.jsx`'s `CATEGORIES` constant) — there's no admin UI to add/remove categories, so removing the last product in one leaves it as an empty chip in the public catalog.
- Product `id`s are kebab-case and roughly `<brand-abbrev>-<slug>` (`ac-brownie`, `ya-pepas-frutilla`, `pz-molde-centeno`). The admin form auto-slugifies the name if you leave the ID field blank when creating a product.

### Image handling

Product photos now live in the Supabase `product-images` Storage bucket, uploaded via the admin panel (which stores the resulting public URL directly in `products.img`). The historic `assets/catalog-pub/*.webp|png` files seeded via `supabase/seed.sql` still work as-is since they're relative paths served by Vercel — only *newly uploaded* photos go through Storage. The old `R()` / `__RES_IDS` / `window.__resources` indirection from the original claude.ai Design import has been removed; `img` is used directly.

### Cart, pricing, and WhatsApp checkout (`CatalogApp.jsx`)

- Cart state lives in `localStorage` (`pyp_pedido_v1`), keyed by `` `${productId}::${variantName}` `` when a variant is selected, or just `productId` otherwise (see `splitKey`/cart key construction). Comercio/zona/comentario form fields also persist to `localStorage` independently.
- `priceFor(product, selectedVariant)` is the single source of truth for "what does this line cost" — variant price if present, else product price. It's duplicated in three places (`ProductCard`, `OrderDrawer`, `App`'s FAB total) because there's no shared cart-derived-state hook; if you touch pricing logic, update all three call sites.
- The "Enviar pedido por WhatsApp" button builds a `wa.me` link with a prefilled, URL-encoded message (itemized by category, with per-line and grand total). On click it also fires an async, non-blocking insert into the Supabase `orders` table (see `logOrder` in `OrderDrawer`) — if that insert fails, the WhatsApp link still opens; order logging is best-effort tracking, not the checkout path itself.

## Deploy workflow

No CI config — deploys are pure `git push`:
```bash
git add -A
git commit -m "..."
git push origin main
```
Vercel picks this up automatically (no `vercel.json`, framework preset is "static/other"). After pushing, verify the live change with a **cache-busting fetch** before trusting a browser reload — Vercel/browser caching has repeatedly shown a stale `catalog/products.js` even after a successful deploy in this project's history:
```js
fetch('/catalog/products.js?bust=' + Date.now()).then(r => r.text()).then(t => t.includes('some-new-id'))
```
Then verify in a **freshly opened tab** (not a reloaded one) — reloading an existing tab has been unreliable for picking up the new `CatalogApp.jsx`/`products.js` in this project's testing.

Always test locally (see *Running locally*) before pushing when the change is non-trivial; this project has a history of iterating live with the user reviewing localhost before agreeing to deploy.

`catalog/supabaseClient.js` is committed with real project credentials (the anon key is safe to commit — RLS is what actually protects the data, see `supabase/schema.sql`). Never commit a Supabase `service_role` key anywhere in this repo.

Since **product edits now happen through `admin.html`**, not by hand-editing `catalog/products.js`, most day-to-day catalog changes (price updates, new products, hiding a discontinued item) no longer need a code change + git push at all — only structural changes (new category, new field on the data model, styling) do.
