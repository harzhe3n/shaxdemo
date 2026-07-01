# Shax Store — Vercel Demo (frontend only, no backend)

This is a **standalone demo** version of Shax Store. It runs entirely in the
browser with **fake, built-in data** — no server, no database, no Telegram.
It's meant for showing off the design and shopping flow (a sample site),
**not** your real store.

## What works in the demo
- Browse products & categories, search, filter
- Product popups with sizes, prices, shipping (free / paid)
- Cart: add / remove / quantity, shipping totals, checkout form
- Multi-language (English / Kurdish / Arabic) with RTL
- 3D lightning hero, animations, mobile layout
- "Place order" and "sign in" — but these are **simulated**: they're saved
  only in your own browser (localStorage) and disappear if you clear it.
- **Admin & sponsor panels are viewable** — see below.

## Previewing the panels
The demo lets you open every panel. On the store, click the account icon →
sign in with one of these emails (**any password works**):

| Email | What you see |
|-------|--------------|
| `admin@demo.com`   | Super admin — full admin panel (dashboard, products, orders, categories, sponsors, admin accounts) |
| `staff@demo.com`   | Regular admin — same panel but no "Admin Accounts" or Telegram token |
| `sponsor@demo.com` | Sponsor panel — set up a store + manage products |
| anything else      | Normal customer |

You can also go straight to `/admin/` or `/sponsor/` and sign in there.
Everything in the panels shows realistic sample data. Changes (adding a
product, changing an order status) update on screen but are **not saved** —
refreshing resets them, because there's no real database.

## What does NOT work (on purpose)
- No real accounts, no real orders, no Telegram notifications
- Image uploads (need the real server)
- Nothing is saved to any server — this is a sample only

## Deploy to Vercel

**Option A — drag & drop (easiest):**
1. Go to [vercel.com](https://vercel.com) and sign in.
2. Click **Add New → Project**.
3. Drag this whole folder into the upload area (or connect a GitHub repo
   containing these files).
4. Vercel auto-detects it as a static site — just click **Deploy**.
   No build command or framework needed.

**Option B — Vercel CLI:**
```
npm i -g vercel
cd this-folder
vercel
```
Follow the prompts. It publishes as a static site.

That's it — you'll get a free `something.vercel.app` URL.

## Editing the demo products
Open `demo-data.js` and edit `DEMO_CATEGORIES` and `DEMO_PRODUCTS` near the
top. To use real images, drop them into `assets/` and set a product's
`image_url` to e.g. `"assets/my-hoodie.png"`.

## Relationship to the real project
This is a **separate** copy. Your real, full-featured store (with the Node +
MySQL backend, admin panel, Telegram, etc.) is the other project and is
unaffected by anything here.
