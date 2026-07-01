/* ============================================================
   SHAX STORE — DEMO DATA + FAKE API  (Vercel / no backend)
   ------------------------------------------------------------
   This file makes the site work with NO server and NO database.
   It intercepts the fetch() calls the app makes to "/api/..." and
   answers them with fake, built-in data held in the browser.

   Nothing here is real: no real accounts, no real orders, no
   Telegram. Orders and the demo login are kept in localStorage
   so they survive a refresh, but they never leave the browser.

   To change the demo products/categories, edit DEMO_CATEGORIES
   and DEMO_PRODUCTS below.
   ============================================================ */
(function () {
  'use strict';

  /* ---- DEMO CATEGORIES ---- */
  const DEMO_CATEGORIES = [
    { id: 'hoodies',   name: 'Hoodies',    name_ku: 'هودی',      name_ar: 'هوديات',   image_url: null, owner_id: null },
    { id: 'tshirts',   name: 'T-Shirts',   name_ku: 'تیشێرت',    name_ar: 'تيشيرت',   image_url: null, owner_id: null },
    { id: 'shorts',    name: 'Shorts',     name_ku: 'شۆرت',      name_ar: 'شورت',     image_url: null, owner_id: null },
    { id: 'accessories', name: 'Accessories', name_ku: 'ئێکسسوار', name_ar: 'إكسسوارات', image_url: null, owner_id: null }
  ];

  /* ---- DEMO PRODUCTS ----
     price is in IQD. shipping 0 = free. Images use the placeholder
     (drop real images into /assets and set image_url to use them). */
  const DEMO_PRODUCTS = [
    { id: 1, name: 'Shax Performance Hoodie', name_ku: 'هودی شاخ', name_ar: 'هودي شاخ',
      category: 'hoodies', price: 35000, old_price: 45000, shipping: 0, badge: 'bestseller',
      description: 'Premium heavyweight hoodie built for training and the street. Soft brushed interior, athletic fit.',
      sizes: JSON.stringify(['S','M','L','XL','XXL']), in_stock: 1, image_url: null },

    { id: 2, name: 'Classic Gym Hoodie', name_ku: 'هودی ژیمناستیک', name_ar: 'هودي رياضي',
      category: 'hoodies', price: 30000, old_price: null, shipping: 2000, badge: null,
      description: 'Everyday hoodie with a relaxed fit and durable stitching. Perfect layer for cool days.',
      sizes: JSON.stringify(['M','L','XL']), in_stock: 1, image_url: null },

    { id: 3, name: 'Shax Training Tee', name_ku: 'تیشێرتی ڕاهێنان', name_ar: 'تيشيرت تدريب',
      category: 'tshirts', price: 15000, old_price: 20000, shipping: 0, badge: 'new',
      description: 'Breathable performance tee that wicks sweat and keeps you cool through any workout.',
      sizes: JSON.stringify(['S','M','L','XL']), in_stock: 1, image_url: null },

    { id: 4, name: 'Essential Cotton Tee', name_ku: 'تیشێرتی لۆکە', name_ar: 'تيشيرت قطن',
      category: 'tshirts', price: 12000, old_price: null, shipping: 0, badge: null,
      description: '100% cotton classic tee with a clean cut. A wardrobe staple in every color.',
      sizes: JSON.stringify(['S','M','L','XL','XXL']), in_stock: 1, image_url: null },

    { id: 5, name: 'Pro Training Shorts', name_ku: 'شۆرتی ڕاهێنان', name_ar: 'شورت تدريب',
      category: 'shorts', price: 18000, old_price: 22000, shipping: 0, badge: 'bestseller',
      description: 'Lightweight shorts with built-in liner and zip pockets. Move freely, train harder.',
      sizes: JSON.stringify(['S','M','L','XL']), in_stock: 1, image_url: null },

    { id: 6, name: 'Everyday Jogger Shorts', name_ku: 'شۆرتی ڕۆژانە', name_ar: 'شورت يومي',
      category: 'shorts', price: 16000, old_price: null, shipping: 1500, badge: null,
      description: 'Comfortable cotton-blend shorts for training or lounging. Adjustable drawstring waist.',
      sizes: JSON.stringify(['M','L','XL']), in_stock: 0, image_url: null },

    { id: 7, name: 'Shax Lifting Straps', name_ku: 'قایشی هەڵگرتن', name_ar: 'أحزمة رفع',
      category: 'accessories', price: 8000, old_price: null, shipping: 1000, badge: 'new',
      description: 'Heavy-duty cotton lifting straps for extra grip on your biggest pulls.',
      sizes: JSON.stringify(['ONE SIZE']), in_stock: 1, image_url: null },

    { id: 8, name: 'Gym Water Bottle 1L', name_ku: 'بۆتڵی ئاو', name_ar: 'زجاجة ماء',
      category: 'accessories', price: 6000, old_price: 9000, shipping: 0, badge: null,
      description: 'BPA-free 1 litre bottle with measurement marks and a leak-proof lid.',
      sizes: JSON.stringify(['ONE SIZE']), in_stock: 1, image_url: null }
  ];

  /* ---- Fake reviews so the "happy customers" stat looks alive ---- */
  const DEMO_REVIEWS = [
    { product_id: 1, rating: 5 }, { product_id: 1, rating: 5 }, { product_id: 1, rating: 4 },
    { product_id: 3, rating: 5 }, { product_id: 5, rating: 5 }, { product_id: 5, rating: 4 },
    { product_id: 8, rating: 5 }
  ];

  /* ---- Attach computed rating fields to products ---- */
  DEMO_PRODUCTS.forEach(p => {
    const rs = DEMO_REVIEWS.filter(r => r.product_id === p.id);
    p.avg_rating = rs.length ? rs.reduce((s, r) => s + r.rating, 0) / rs.length : 0;
    p.review_count = rs.length;
  });

  /* ---- localStorage-backed demo state (orders + logged-in user) ---- */
  const LS_ORDERS = 'shax_demo_orders';
  const LS_USER   = 'shax_demo_user';

  function getOrders() {
    try { return JSON.parse(localStorage.getItem(LS_ORDERS)) || []; } catch { return []; }
  }
  function saveOrders(o) { localStorage.setItem(LS_ORDERS, JSON.stringify(o)); }

  function jsonResponse(body, status) {
    return new Response(JSON.stringify(body), {
      status: status || 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  /* ---- Content strings used by the shipping page etc. ---- */
  const DEMO_CONTENT = {
    shipping_info: 'This is a DEMO store. Shipping is illustrative only. In the real store, delivery is available across Erbil, Slemani and Duhok, usually within 1–3 days. Free shipping on selected items.'
  };

  /* ============================================================
     THE FAKE API — intercepts fetch("/api/...")
     ============================================================ */
  const realFetch = window.fetch.bind(window);

  window.fetch = async function (input, init) {
    const url = typeof input === 'string' ? input : (input && input.url) || '';
    const method = ((init && init.method) || 'GET').toUpperCase();

    // Only intercept our own API; let anything else (fonts, etc.) go through.
    if (!url.includes('/api/')) return realFetch(input, init);

    const path = url.split('/api/')[1].split('?')[0];
    const query = url.includes('?') ? url.split('?')[1] : '';
    let body = {};
    try { if (init && init.body) body = JSON.parse(init.body); } catch {}

    // small delay so it feels real
    await new Promise(r => setTimeout(r, 120));

    /* ---- PRODUCTS ---- */
    if (path === 'products' && method === 'GET') {
      let list = DEMO_PRODUCTS.slice();
      const params = new URLSearchParams(query);
      const cat = params.get('category');
      if (cat && cat !== 'all') list = list.filter(p => p.category === cat);
      return jsonResponse(list.map(normaliseProduct));
    }
    if (path.startsWith('products/') && method === 'GET') {
      const id = parseInt(path.split('/')[1]);
      const p = DEMO_PRODUCTS.find(x => x.id === id);
      return p ? jsonResponse(normaliseProduct(p)) : jsonResponse({ error: 'Not found' }, 404);
    }

    /* ---- CATEGORIES ---- */
    if (path === 'categories' && method === 'GET') {
      return jsonResponse(DEMO_CATEGORIES.slice());
    }

    /* ---- STATS (homepage counters) ---- */
    if (path === 'stats' && method === 'GET') {
      const happy = new Set(DEMO_REVIEWS.filter(r => r.rating === 5).map(r => r.product_id)).size;
      return jsonResponse({
        products: DEMO_PRODUCTS.length,
        productCount: DEMO_PRODUCTS.length,
        happyCustomers: Math.max(happy * 37, 120), // inflate a little for the demo
        yearsActive: 2
      });
    }

    /* ---- CONTENT (shipping page, etc.) ---- */
    if (path.startsWith('content/') && method === 'GET') {
      const key = path.split('/')[1];
      return jsonResponse({ key, content: DEMO_CONTENT[key] || '' });
    }

    /* ---- AUTH (fake) ----
       In the demo, the EMAIL decides the role so people can preview each panel:
         admin@demo.com     → super admin (full admin panel)
         staff@demo.com     → regular admin (limited admin panel)
         sponsor@demo.com   → sponsor (sponsor panel)
         anything else      → normal customer
       Any password works. */
    if (path === 'auth/login' && method === 'POST') {
      const user = demoUserFrom(body.email || 'guest@demo.com');
      localStorage.setItem(LS_USER, JSON.stringify(user));
      return jsonResponse({ token: 'demo-token', user });
    }
    if (path === 'auth/signup' && method === 'POST') {
      const user = demoUserFrom(body.email || 'guest@demo.com', body.name);
      user.role = 'customer'; user.isAdmin = false;   // sign-ups are always customers
      localStorage.setItem(LS_USER, JSON.stringify(user));
      return jsonResponse({ token: 'demo-token', user });
    }
    if (path === 'auth/me' && method === 'GET') {
      const raw = localStorage.getItem(LS_USER);
      if (!raw) return jsonResponse({ error: 'Not logged in' }, 401);
      return jsonResponse(JSON.parse(raw));
    }

    /* ---- ORDERS (fake, stored in localStorage) ---- */
    if (path === 'orders' && method === 'POST') {
      const orders = getOrders();
      const id = 'SX' + Date.now();
      const itemsTotal = (body.items || []).reduce((s, i) => s + (i.unit_price || 0) * (i.quantity || 1), 0);
      // shipping per distinct product
      const seen = new Set(); let shipping = 0;
      (body.items || []).forEach(i => {
        const p = DEMO_PRODUCTS.find(x => x.id === i.product_id);
        if (p && !seen.has(p.id)) { seen.add(p.id); shipping += parseFloat(p.shipping) || 0; }
      });
      const order = {
        id, status: 'pending', createdAt: new Date().toISOString(),
        customer_name: body.customer_name, phone: body.phone, city: body.city,
        address: body.address, note: body.note || '',
        total: itemsTotal + shipping, shipping_total: shipping,
        items: (body.items || []).map(i => ({
          product_name: i.product_name, size: i.size, quantity: i.quantity, unit_price: i.unit_price
        }))
      };
      orders.unshift(order);
      saveOrders(orders);
      return jsonResponse({ orderId: id, message: 'Order placed (demo).' }, 201);
    }
    if (path === 'orders/my' && method === 'GET') {
      return jsonResponse(getOrders());
    }
    if (path.startsWith('orders/my/') && method === 'DELETE') {
      const id = path.split('/')[2];
      let orders = getOrders();
      const found = orders.find(o => o.id === id);
      if (!found) return jsonResponse({ error: 'Order not found.' }, 404);
      if (found.status === 'delivered') return jsonResponse({ error: 'Delivered orders cannot be cancelled.' }, 409);
      orders = orders.filter(o => o.id !== id);
      saveOrders(orders);
      return jsonResponse({ message: 'Order cancelled (demo).' });
    }

    /* ---- REVIEWS (read-only in demo) ---- */
    if (path.startsWith('reviews/') && method === 'GET') {
      const id = parseInt(path.split('/')[1]);
      return jsonResponse(DEMO_REVIEWS.filter(r => r.product_id === id)
        .map((r, idx) => ({ id: idx + 1, rating: r.rating, comment: '', user_name: 'Demo Customer', created_at: new Date().toISOString() })));
    }
    if (path === 'reviews' && method === 'POST') {
      // Pretend it worked.
      return jsonResponse({ message: 'Review submitted (demo).' }, 201);
    }

    /* ============================================================
       ADMIN PANEL endpoints (fake data — display only)
       ============================================================ */
    if (path === 'admin/dashboard' && method === 'GET') {
      const orders = getOrders();
      const delivered = orders.filter(o => o.status === 'delivered');
      const revenue = delivered.reduce((s, o) => s + (o.total || 0), 0);
      return jsonResponse({
        totalRevenue: revenue || 0,
        totalProfit : Math.round(revenue * 0.35),
        totalCost   : Math.round(revenue * 0.65),
        orderCount  : orders.length,
        productCount: DEMO_PRODUCTS.length,
        userCount   : 42,
        sponsorCount: 1,
        pendingCount: orders.filter(o => o.status === 'pending').length,
        recentOrders: orders.slice(0, 5).map(o => ({
          id: o.id, customer: o.customer_name, email: 'demo@customer.com',
          total: o.total, status: o.status, date: o.createdAt
        })),
        outOfStock: DEMO_PRODUCTS.filter(p => !p.in_stock).map(p => ({ id: p.id, name: p.name, category: p.category }))
      });
    }
    if (path === 'admin/categories' && method === 'GET') {
      return jsonResponse(DEMO_CATEGORIES.map(c => ({ ...c, owner_name: c.owner_id ? 'Demo Sponsor' : null })));
    }
    if (path === 'admin/sponsors' && method === 'GET') {
      return jsonResponse([
        { id: 99, name: 'Demo Sponsor', email: 'sponsor@demo.com', storeName: 'Demo Sponsor Store', categoryId: 'sponsor-store', productCount: 2, createdAt: new Date().toISOString() }
      ]);
    }
    if (path === 'admin/admins' && method === 'GET') {
      return jsonResponse([
        { id: 1, name: 'admin', email: 'admin@demo.com', role: 'super_admin', isSuperAdmin: true, createdAt: new Date().toISOString() },
        { id: 2, name: 'staff', email: 'staff@demo.com', role: 'admin', isSuperAdmin: false, createdAt: new Date().toISOString() }
      ]);
    }
    if (path === 'admin/settings' && method === 'GET') {
      return jsonResponse({ telegram_chat_id: '(demo)', store_name: 'Shax Store', has_telegram_token: false });
    }
    if (path.startsWith('admin/content/') && method === 'GET') {
      const key = path.split('/')[2];
      return jsonResponse({ key, content: DEMO_CONTENT[key] || '' });
    }
    // Orders list for admin (reuse the same fake orders)
    if (path === 'orders' && method === 'GET') {
      return jsonResponse(getOrders().map(o => ({
        id: o.id, customer_name: o.customer_name, email: 'demo@customer.com',
        phone: o.phone, city: o.city, address: o.address, note: o.note,
        total: o.total, shipping_total: o.shipping_total, status: o.status,
        taken_by: o.taken_by || null, taken_by_name: o.taken_by_name || null,
        latitude: o.latitude || null, longitude: o.longitude || null,
        created_at: o.createdAt,
        items: o.items
      })));
    }
    // Order status change (works on the local fake orders)
    if (path.match(/^orders\/[^/]+\/status$/) && method === 'PUT') {
      const id = path.split('/')[1];
      const orders = getOrders();
      const o = orders.find(x => x.id === id);
      if (o) { o.status = body.status; saveOrders(orders); }
      return jsonResponse({ message: 'Status updated (demo).' });
    }
    // Take / release order (local)
    if (path.match(/^orders\/[^/]+\/take$/) && method === 'PUT') {
      const id = path.split('/')[1];
      const orders = getOrders();
      const o = orders.find(x => x.id === id);
      const me = JSON.parse(localStorage.getItem(LS_USER) || '{}');
      if (o && !o.taken_by) { o.taken_by = me.id || 1; o.taken_by_name = me.name || 'admin'; saveOrders(orders); }
      return jsonResponse({ message: 'Taken (demo).', takenBy: me.name || 'admin' });
    }
    if (path.match(/^orders\/[^/]+\/release$/) && method === 'PUT') {
      const id = path.split('/')[1];
      const orders = getOrders();
      const o = orders.find(x => x.id === id);
      if (o) { o.taken_by = null; o.taken_by_name = null; saveOrders(orders); }
      return jsonResponse({ message: 'Released (demo).' });
    }
    // Delete order(s)
    if (path === 'orders/clear' && method === 'DELETE') {
      saveOrders([]);
      return jsonResponse({ message: 'Cleared (demo).' });
    }
    if (path.match(/^orders\/[^/]+$/) && method === 'DELETE') {
      const id = path.split('/')[1];
      saveOrders(getOrders().filter(o => o.id !== id));
      return jsonResponse({ message: 'Deleted (demo).' });
    }
    // Product create/update/delete (local, so the admin table reacts)
    if (path === 'products' && method === 'POST') {
      const id = Math.max(0, ...DEMO_PRODUCTS.map(p => p.id)) + 1;
      DEMO_PRODUCTS.push(demoProductFromBody(id, body));
      return jsonResponse({ id, message: 'Product created (demo).' }, 201);
    }
    if (path.match(/^products\/\d+$/) && method === 'PUT') {
      const id = parseInt(path.split('/')[1]);
      const idx = DEMO_PRODUCTS.findIndex(p => p.id === id);
      if (idx >= 0) DEMO_PRODUCTS[idx] = demoProductFromBody(id, body);
      return jsonResponse({ message: 'Product updated (demo).' });
    }
    if (path.match(/^products\/\d+$/) && method === 'DELETE') {
      const id = parseInt(path.split('/')[1]);
      const idx = DEMO_PRODUCTS.findIndex(p => p.id === id);
      if (idx >= 0) DEMO_PRODUCTS.splice(idx, 1);
      return jsonResponse({ message: 'Product deleted (demo).' });
    }
    // Telegram test/resend — pretend
    if (path.startsWith('admin/telegram/')) {
      return jsonResponse({ error: 'Telegram is disabled in the demo.' }, 400);
    }
    // Uploads not supported without a server
    if (path === 'admin/upload' || path === 'sponsor/upload') {
      return jsonResponse({ error: 'Image upload needs the real server — not available in the demo.' }, 400);
    }
    // Create admins/sponsors/credentials — pretend success (display only)
    if ((path === 'admin/admins' || path === 'admin/sponsors') && method === 'POST') {
      return jsonResponse({ id: Date.now(), message: 'Created (demo — not saved).' }, 201);
    }
    if (path.startsWith('admin/')) {
      return jsonResponse({ message: 'Saved (demo — changes are not persisted).' });
    }

    /* ============================================================
       SPONSOR PANEL endpoints (fake)
       ============================================================ */
    if (path === 'sponsor/category' && method === 'GET') {
      const raw = localStorage.getItem('shax_demo_sponsor_cat');
      return jsonResponse(raw ? JSON.parse(raw) : null);
    }
    if (path === 'sponsor/category' && (method === 'POST' || method === 'PUT')) {
      const cat = { id: 'sponsor-store', name: body.name, name_ku: body.name_ku, name_ar: body.name_ar, image_url: body.image_url || null };
      localStorage.setItem('shax_demo_sponsor_cat', JSON.stringify(cat));
      return jsonResponse({ id: cat.id, message: 'Store saved (demo).' }, method === 'POST' ? 201 : 200);
    }

    /* ---- Fallback ---- */
    return jsonResponse({ error: 'This is a demo — that action is disabled.' }, 403);
  };

  function demoProductFromBody(id, body) {
    const price = body.cost_price != null && body.profit != null
      ? (parseFloat(body.cost_price) + parseFloat(body.profit))
      : parseFloat(body.price) || 0;
    return {
      id,
      name: body.name, name_ku: body.name_ku || '', name_ar: body.name_ar || '',
      category: body.category, price,
      old_price: body.old_price || null,
      shipping: parseFloat(body.shipping) || 0,
      badge: body.badge || null,
      description: body.description || '',
      sizes: JSON.stringify(body.sizes || ['ONE SIZE']),
      in_stock: body.in_stock ? 1 : 0,
      image_url: body.image_url || null,
      avg_rating: 0, review_count: 0
    };
  }

  /* ---- helpers ---- */
  function normaliseProduct(p) {
    return {
      ...p,
      sizes: typeof p.sizes === 'string' ? JSON.parse(p.sizes) : p.sizes,
      inStock: Boolean(p.in_stock),
      price: parseFloat(p.price),
      oldPrice: p.old_price ? parseFloat(p.old_price) : null,
      shipping: parseFloat(p.shipping) || 0,
      image: p.image_url || null,
      avgRating: p.avg_rating ? Math.round(p.avg_rating * 10) / 10 : 0,
      reviewCount: p.review_count || 0
    };
  }
  function demoUserFrom(email, name) {
    const e = (email || 'guest@demo.com').toLowerCase();
    let role = 'customer', isAdmin = false;
    if (e === 'admin@demo.com')      { role = 'super_admin'; isAdmin = true; }
    else if (e === 'staff@demo.com') { role = 'admin';       isAdmin = true; }
    else if (e === 'sponsor@demo.com') { role = 'sponsor';   isAdmin = false; }
    return {
      id: role === 'sponsor' ? 99 : 1,
      name: name || e.split('@')[0],
      email: e,
      isAdmin,
      role
    };
  }

  console.log('%c🛍️ Shax Store DEMO mode', 'color:#C9A84C;font-weight:bold',
    '— fake data, no backend. Orders & login are local to your browser only.');
})();
