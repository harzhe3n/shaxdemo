/* ============================================================
   SHAX STORE — Admin Panel JavaScript
   Fully API-driven: every action below talks to the real
   Express/MySQL backend with a JWT bearer token. Nothing here
   reads or writes localStorage except the token/user pair used
   for authentication, exactly like the public storefront.
   ============================================================ */

'use strict';

const API_BASE = '/api';

/* ─── STATE ──────────────────────────────────────────────── */
const ADMIN = {
  currentPage: 'dashboard',
  token: localStorage.getItem('shax_token') || null,
  user: null,
  editingProduct: null,
  editingCategory: null,
  products: [],
  categories: [],
  orders: [],
  settings: { botTokenSet: false, chatId: '' }
};

/* ─── API HELPER ─────────────────────────────────────────── */
async function api(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  if (ADMIN.token) headers['Authorization'] = `Bearer ${ADMIN.token}`;

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch {
    throw new Error('Network error — check your connection.');
  }

  let data = null;
  try { data = await res.json(); } catch { /* no body */ }

  if (res.status === 401) {
    /* Token invalid/expired — drop back to the login overlay */
    clearAdminSession();
    showLoginOverlay();
  }

  if (!res.ok) {
    throw new Error((data && data.error) || 'Request failed.');
  }
  return data;
}

function clearAdminSession() {
  ADMIN.token = null;
  ADMIN.user = null;
  localStorage.removeItem('shax_token');
  localStorage.removeItem('shax_user');
}

/* ─── TOAST ──────────────────────────────────────────────── */
function toast(msg, type = 'ok') {
  const c = document.getElementById('admin-toast');
  if (!c) return;
  const el = document.createElement('div');
  el.className = `admin-toast-item${type === 'err' ? ' err' : ''}`;
  el.textContent = msg;
  c.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

/* ─── ESCAPE HTML (review comments / order notes are user input) ─ */
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function money(n) {
  const v = Math.round(parseFloat(n) || 0);
  return `${v.toLocaleString('en-US')} IQD`;
}

/* ─── AUTH ───────────────────────────────────────────────── */
function showLoginOverlay() {
  document.getElementById('admin-login-overlay')?.classList.add('open');
}
function hideLoginOverlay() {
  document.getElementById('admin-login-overlay')?.classList.remove('open');
}

async function checkAdminAuth() {
  if (!ADMIN.token) {
    showLoginOverlay();
    return false;
  }
  try {
    const user = await api('/auth/me');
    if (!user.isAdmin) {
      clearAdminSession();
      document.getElementById('al-error').textContent = 'That account does not have admin access.';
      showLoginOverlay();
      return false;
    }
    ADMIN.user = user;
    localStorage.setItem('shax_user', JSON.stringify(user));
    populateAdminUser(user);
    applyRoleVisibility();
    hideLoginOverlay();
    return true;
  } catch {
    clearAdminSession();
    showLoginOverlay();
    return false;
  }
}

function populateAdminUser(user) {
  const nameEl = document.getElementById('admin-name');
  const avEl   = document.getElementById('admin-avatar');
  if (nameEl) nameEl.textContent = user.name || 'Administrator';
  if (avEl)   avEl.textContent   = (user.name || 'A').trim().charAt(0).toUpperCase();
}

async function adminLogin(e) {
  e.preventDefault();
  const email = document.getElementById('al-email').value.trim();
  const pass  = document.getElementById('al-pass').value;
  const errEl = document.getElementById('al-error');
  errEl.textContent = '';

  if (!email || !pass) {
    errEl.textContent = 'Enter both email and password.';
    return;
  }

  try {
    const data = await api('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password: pass })
    });
    if (!data.user.isAdmin) {
      errEl.textContent = 'That account does not have admin access.';
      return;
    }
    ADMIN.token = data.token;
    ADMIN.user  = data.user;
    localStorage.setItem('shax_token', data.token);
    localStorage.setItem('shax_user', JSON.stringify(data.user));
    populateAdminUser(data.user);
    applyRoleVisibility();
    hideLoginOverlay();
    toast(`Welcome back, ${data.user.name}!`);
    initAdminPanel();
  } catch (err) {
    errEl.textContent = err.message || 'Invalid credentials.';
  }
}

function adminLogout() {
  clearAdminSession();
  window.location.href = '../index.html';
}

/* ─── NAV ────────────────────────────────────────────────── */
function showPage(id) {
  ADMIN.currentPage = id;
  document.querySelectorAll('.admin-page').forEach(p => p.classList.remove('active'));
  document.getElementById(`page-${id}`)?.classList.add('active');
  document.querySelectorAll('.sidebar-link[data-page]').forEach(l => {
    l.classList.toggle('active', l.dataset.page === id);
  });
  document.getElementById('sidebar-backdrop')?.classList.remove('open');
  document.getElementById('admin-sidebar')?.classList.remove('open');

  const titles = {
    dashboard: 'Dashboard', products: 'Products', categories: 'Categories',
    orders: 'Orders', settings: 'Settings'
  };
  const titleEl = document.getElementById('page-title');
  if (titleEl) titleEl.textContent = titles[id] || id;

  if (id === 'dashboard')  loadDashboard();
  if (id === 'products')   loadProducts();
  if (id === 'categories') loadCategories();
  if (id === 'orders')     loadOrders();
  if (id === 'settings')   loadSettings();
}

/* ─── DASHBOARD ──────────────────────────────────────────── */
async function loadDashboard() {
  try {
    const d = await api('/admin/dashboard');

    document.getElementById('dash-revenue').textContent  = money(d.totalRevenue);
    document.getElementById('dash-profit').textContent   = money(d.totalProfit || 0);
    document.getElementById('dash-cost').textContent     = money(d.totalCost || 0);
    document.getElementById('dash-orders').textContent   = d.orderCount;
    document.getElementById('dash-products').textContent = d.productCount;
    document.getElementById('dash-users').textContent    = d.userCount;
    document.getElementById('dash-pending').textContent  = d.pendingCount;
    const sp = document.getElementById('dash-sponsors');
    if (sp) sp.textContent = d.sponsorCount || 0;

    const recentEl = document.getElementById('recent-orders');
    if (recentEl) {
      recentEl.innerHTML = (!d.recentOrders || !d.recentOrders.length)
        ? '<tr class="admin-empty-row"><td colspan="5">No orders yet.</td></tr>'
        : d.recentOrders.map(o => `
          <tr>
            <td><b>${escapeHtml(o.id)}</b></td>
            <td>${escapeHtml(o.customer)}</td>
            <td>${new Date(o.date).toLocaleDateString()}</td>
            <td style="color:var(--gold);font-weight:700">${money(o.total)}</td>
            <td><span class="badge ${statusBadge(o.status)}">${escapeHtml(o.status)}</span></td>
          </tr>
        `).join('');
    }

    const lowEl = document.getElementById('low-stock');
    if (lowEl) {
      lowEl.innerHTML = (!d.outOfStock || !d.outOfStock.length)
        ? '<p style="color:#555;padding:8px 0">All products in stock.</p>'
        : d.outOfStock.map(p => `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.05)">
            <span style="font-weight:600">${escapeHtml(p.name)}</span>
            <span class="badge badge-danger">Out of Stock</span>
          </div>
        `).join('');
    }
  } catch (err) {
    toast(err.message || 'Failed to load dashboard.', 'err');
  }
}

function statusBadge(s) {
  if (s === 'pending')    return 'badge-warning';
  if (s === 'processing') return 'badge-info';
  if (s === 'shipped')    return 'badge-info';
  if (s === 'delivered')  return 'badge-success';
  if (s === 'cancelled')  return 'badge-danger';
  return 'badge-info';
}

/* ─── PRODUCTS ───────────────────────────────────────────── */
async function loadProducts() {
  const tbody = document.getElementById('products-tbody');
  if (tbody) tbody.innerHTML = '<tr class="admin-loading-row"><td colspan="8">Loading…</td></tr>';
  try {
    ADMIN.products = await api('/products');
    if (!ADMIN.categories.length) await loadCategoriesQuiet();
    renderProductsTable();
  } catch (err) {
    toast(err.message || 'Failed to load products.', 'err');
    if (tbody) tbody.innerHTML = '<tr class="admin-empty-row"><td colspan="7">Could not load products.</td></tr>';
  }
}

function renderProductsTable(filter = '') {
  const tbody = document.getElementById('products-tbody');
  if (!tbody) return;

  let list = ADMIN.products;
  if (filter) {
    const f = filter.toLowerCase().trim();
    // Allow searching by product ID: "5" or "#5" matches product #5 exactly.
    const idQuery = f.replace(/^#/, '');
    const isNumeric = /^\d+$/.test(idQuery);
    list = list.filter(p =>
      (isNumeric && String(p.id) === idQuery) ||
      (p.name || '').toLowerCase().includes(f) ||
      (p.category || '').toLowerCase().includes(f)
    );
  }

  tbody.innerHTML = list.length === 0
    ? '<tr class="admin-empty-row"><td colspan="8">No products yet. Click "Add Product" to create your first one.</td></tr>'
    : list.map(p => `
      <tr>
        <td style="font-weight:700;color:var(--gold)">#${p.id}</td>
        <td><img class="tbl-thumb" src="${escapeHtml(p.image || '../assets/placeholder-product.png')}"
                 onerror="this.src='../assets/placeholder-product.png'" alt=""></td>
        <td>
          <div class="tbl-name">${escapeHtml(p.name)}</div>
          <div class="tbl-cat">${escapeHtml(categoryLabel(p.category))}</div>
        </td>
        <td style="color:var(--gold);font-weight:700">${money(p.price)}</td>
        <td>${p.reviewCount ? `<i class="fas fa-star" style="color:var(--gold)"></i> ${p.avgRating.toFixed(1)} (${p.reviewCount})` : '<span style="color:#555">No reviews</span>'}</td>
        <td>
          <span class="badge ${p.inStock ? 'badge-success' : 'badge-danger'}">
            ${p.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </td>
        <td>${p.badge ? `<span class="badge badge-gold">${escapeHtml(p.badge)}</span>` : '—'}</td>
        <td>
          <div class="tbl-actions">
            <button class="tbl-btn tbl-btn-edit" onclick="editProduct(${p.id})" title="Edit"><i class="fas fa-edit"></i></button>
            <button class="tbl-btn tbl-btn-del"  onclick="deleteProduct(${p.id})" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `).join('');
}

function categoryLabel(id) {
  const c = ADMIN.categories.find(c => c.id === id);
  return c ? c.name : id;
}

function populateCategorySelect() {
  const sel = document.getElementById('p-category');
  if (!sel) return;
  const current = sel.value;
  sel.innerHTML = '<option value="">Select category…</option>' +
    ADMIN.categories.map(c => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join('');
  if (current) sel.value = current;
}

function openAddProduct() {
  ADMIN.editingProduct = null;
  resetProductForm();
  populateCategorySelect();
  document.getElementById('product-modal-title').textContent = 'Add Product';
  openModal('product-modal');
}

function editProduct(id) {
  const p = ADMIN.products.find(x => x.id === id);
  if (!p) return;
  ADMIN.editingProduct = p;
  resetProductForm();
  populateCategorySelect();

  document.getElementById('p-id').value          = p.id;
  document.getElementById('p-image-url').value    = p.image || '';
  document.getElementById('p-name').value         = p.name || '';
  document.getElementById('p-name-ku').value      = p.name_ku || '';
  document.getElementById('p-name-ar').value      = p.name_ar || '';
  document.getElementById('p-category').value     = p.category || '';
  document.getElementById('p-cost').value          = (p.costPrice != null ? p.costPrice : (p.price || ''));
  document.getElementById('p-profit').value        = (p.profit != null ? p.profit : 0);
  document.getElementById('p-old-price').value    = p.oldPrice || '';
  document.getElementById('p-shipping').value      = (p.shipping != null ? p.shipping : 0);
  document.getElementById('p-badge').value        = p.badge || '';
  document.getElementById('p-desc').value         = p.description || '';
  document.getElementById('p-desc-ku').value      = p.description_ku || '';
  document.getElementById('p-desc-ar').value      = p.description_ar || '';
  document.getElementById('p-in-stock').checked   = p.inStock !== false;
  recalcSellingPrice();

  document.querySelectorAll('.size-check').forEach(cb => {
    cb.checked = (p.sizes || []).includes(cb.value);
  });

  if (p.image) {
    const preview = document.getElementById('img-preview');
    preview.src = p.image;
    preview.style.display = 'block';
  }

  document.getElementById('product-modal-title').textContent = 'Edit Product';
  openModal('product-modal');
}

function recalcSellingPrice() {
  const cost   = parseFloat(document.getElementById('p-cost').value) || 0;
  const profit = parseFloat(document.getElementById('p-profit').value) || 0;
  const total  = Math.round(cost + profit);
  const el = document.getElementById('p-selling');
  if (el) el.value = `${total.toLocaleString('en-US')} IQD`;
}

async function saveProduct() {
  const name  = document.getElementById('p-name').value.trim();
  const cat   = document.getElementById('p-category').value;
  const cost  = parseFloat(document.getElementById('p-cost').value);
  const profit = parseFloat(document.getElementById('p-profit').value) || 0;

  if (!name)             { toast('Product name is required.', 'err'); return; }
  if (!cat)              { toast('Category is required.', 'err'); return; }
  if (isNaN(cost) || cost < 0) { toast('A valid original price is required.', 'err'); return; }

  const sizes = Array.from(document.querySelectorAll('.size-check:checked')).map(c => c.value);
  const oldPriceVal = parseFloat(document.getElementById('p-old-price').value);

  const payload = {
    name,
    name_ku: document.getElementById('p-name-ku').value.trim(),
    name_ar: document.getElementById('p-name-ar').value.trim(),
    category: cat,
    cost_price: cost,
    profit: profit,
    shipping: parseFloat(document.getElementById('p-shipping').value) || 0,
    old_price: isNaN(oldPriceVal) ? null : oldPriceVal,
    badge: document.getElementById('p-badge').value || null,
    description: document.getElementById('p-desc').value.trim(),
    description_ku: document.getElementById('p-desc-ku').value.trim(),
    description_ar: document.getElementById('p-desc-ar').value.trim(),
    in_stock: document.getElementById('p-in-stock').checked,
    sizes: sizes.length ? sizes : ['ONE SIZE'],
    image_url: document.getElementById('p-image-url').value || null
  };

  const btn = document.getElementById('p-save-btn');
  btn.disabled = true;

  try {
    if (ADMIN.editingProduct) {
      await api(`/products/${ADMIN.editingProduct.id}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await api('/products', { method: 'POST', body: JSON.stringify(payload) });
    }
    closeModal('product-modal');
    await loadProducts();
    toast('Product saved!');
  } catch (err) {
    toast(err.message || 'Failed to save product.', 'err');
  } finally {
    btn.disabled = false;
  }
}

async function deleteProduct(id) {
  if (!confirm('Delete this product? This cannot be undone.')) return;
  try {
    await api(`/products/${id}`, { method: 'DELETE' });
    await loadProducts();
    toast('Product deleted.');
  } catch (err) {
    toast(err.message || 'Failed to delete product.', 'err');
  }
}

function resetProductForm() {
  ['p-id', 'p-name', 'p-name-ku', 'p-name-ar', 'p-category', 'p-cost', 'p-profit', 'p-old-price', 'p-shipping',
   'p-desc', 'p-desc-ku', 'p-desc-ar', 'p-image-url'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('p-badge').value = '';
  document.getElementById('p-in-stock').checked = true;
  document.querySelectorAll('.size-check').forEach(cb => cb.checked = true);
  const selling = document.getElementById('p-selling');
  if (selling) selling.value = '0 IQD';
  const ship = document.getElementById('p-shipping');
  if (ship) ship.value = '0';
  const preview = document.getElementById('img-preview');
  preview.style.display = 'none';
  preview.removeAttribute('src');
  document.getElementById('p-upload-status').textContent = '';
}

/* ─── CATEGORIES ─────────────────────────────────────────── */
async function loadCategoriesQuiet() {
  try { ADMIN.categories = await api('/admin/categories'); } catch { ADMIN.categories = []; }
}

async function loadCategories() {
  const tbody = document.getElementById('categories-tbody');
  if (tbody) tbody.innerHTML = '<tr class="admin-loading-row"><td colspan="5">Loading…</td></tr>';
  try {
    ADMIN.categories = await api('/admin/categories');
    renderCategoriesTable();
  } catch (err) {
    toast(err.message || 'Failed to load categories.', 'err');
    if (tbody) tbody.innerHTML = '<tr class="admin-empty-row"><td colspan="5">Could not load categories.</td></tr>';
  }
}

function renderCategoriesTable() {
  const tbody = document.getElementById('categories-tbody');
  if (!tbody) return;

  tbody.innerHTML = ADMIN.categories.length === 0
    ? '<tr class="admin-empty-row"><td colspan="6">No categories yet.</td></tr>'
    : ADMIN.categories.map(c => `
      <tr>
        <td><img class="tbl-thumb" src="${escapeHtml(c.image_url || '../assets/placeholder-category.png')}"
                 onerror="this.src='../assets/placeholder-category.png'" alt=""></td>
        <td><b>${escapeHtml(c.name)}</b></td>
        <td>${escapeHtml(c.name_ku) || '—'}</td>
        <td>${escapeHtml(c.name_ar) || '—'}</td>
        <td>${c.owner_name
              ? `<span class="badge badge-gold">${escapeHtml(c.owner_name)}</span>`
              : '<span style="color:#666;font-size:.8rem">Store</span>'}</td>
        <td>
          <div class="tbl-actions">
            <button class="tbl-btn tbl-btn-edit" onclick="editCategory('${escapeHtml(c.id)}')" title="Edit"><i class="fas fa-edit"></i></button>
            <button class="tbl-btn tbl-btn-del"  onclick="deleteCategory('${escapeHtml(c.id)}')" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `).join('');
}

function openAddCategory() {
  ADMIN.editingCategory = null;
  resetCategoryForm();
  document.getElementById('cat-modal-title').textContent = 'Add Category';
  openModal('category-modal');
}

function editCategory(id) {
  const c = ADMIN.categories.find(x => x.id === id);
  if (!c) return;
  ADMIN.editingCategory = c;
  resetCategoryForm();

  document.getElementById('cat-id').value         = c.id;
  document.getElementById('cat-image-url').value  = c.image_url || '';
  document.getElementById('cat-name').value       = c.name || '';
  document.getElementById('cat-name-ku').value    = c.name_ku || '';
  document.getElementById('cat-name-ar').value    = c.name_ar || '';

  if (c.image_url) {
    const preview = document.getElementById('cat-img-preview');
    preview.src = c.image_url;
    preview.style.display = 'block';
  }

  document.getElementById('cat-modal-title').textContent = 'Edit Category';
  openModal('category-modal');
}

async function saveCategory() {
  const name = document.getElementById('cat-name').value.trim();
  if (!name) { toast('Category name is required.', 'err'); return; }

  const payload = {
    name,
    name_ku: document.getElementById('cat-name-ku').value.trim(),
    name_ar: document.getElementById('cat-name-ar').value.trim(),
    image_url: document.getElementById('cat-image-url').value || null
  };

  const btn = document.getElementById('cat-save-btn');
  btn.disabled = true;

  try {
    if (ADMIN.editingCategory) {
      await api(`/admin/categories/${ADMIN.editingCategory.id}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await api('/admin/categories', { method: 'POST', body: JSON.stringify(payload) });
    }
    closeModal('category-modal');
    await loadCategories();
    toast('Category saved!');
  } catch (err) {
    toast(err.message || 'Failed to save category.', 'err');
  } finally {
    btn.disabled = false;
  }
}

async function deleteCategory(id) {
  if (!confirm('Delete this category?')) return;
  try {
    await api(`/admin/categories/${id}`, { method: 'DELETE' });
    await loadCategories();
    toast('Category deleted.');
  } catch (err) {
    toast(err.message || 'Failed to delete category.', 'err');
  }
}

function resetCategoryForm() {
  ['cat-id', 'cat-name', 'cat-name-ku', 'cat-name-ar', 'cat-image-url'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const preview = document.getElementById('cat-img-preview');
  preview.style.display = 'none';
  preview.removeAttribute('src');
  document.getElementById('cat-upload-status').textContent = '';
}

/* ─── IMAGE UPLOAD (shared by product + category forms) ──── */
async function handleImageUpload(file, hiddenInputId, previewId, statusId) {
  const statusEl = document.getElementById(statusId);
  const preview  = document.getElementById(previewId);

  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    statusEl.textContent = 'File too large — max 5MB.';
    statusEl.className = 'upload-status error';
    return;
  }

  statusEl.textContent = 'Uploading…';
  statusEl.className = 'upload-status uploading';

  const formData = new FormData();
  formData.append('image', file);

  try {
    const result = await api('/admin/upload', { method: 'POST', body: formData });
    document.getElementById(hiddenInputId).value = result.url;
    preview.src = result.url;
    preview.style.display = 'block';
    statusEl.textContent = 'Uploaded!';
    statusEl.className = 'upload-status';
  } catch (err) {
    statusEl.textContent = err.message || 'Upload failed.';
    statusEl.className = 'upload-status error';
  }
}

/* ─── ORDERS ─────────────────────────────────────────────── */
async function loadOrders() {
  const tbody = document.getElementById('orders-tbody');
  if (tbody) tbody.innerHTML = '<tr class="admin-loading-row"><td colspan="8">Loading…</td></tr>';
  try {
    ADMIN.orders = await api('/orders');
    const activeTab = document.querySelector('.status-tab.active');
    renderOrdersTable(activeTab?.dataset.status || 'all', document.getElementById('orders-search')?.value || '');
  } catch (err) {
    toast(err.message || 'Failed to load orders.', 'err');
    if (tbody) tbody.innerHTML = '<tr class="admin-empty-row"><td colspan="8">Could not load orders.</td></tr>';
  }
}

function renderOrdersTable(statusFilter = 'all', search = '') {
  const tbody = document.getElementById('orders-tbody');
  if (!tbody) return;

  let list = [...ADMIN.orders];
  if (statusFilter !== 'all') list = list.filter(o => o.status === statusFilter);
  if (search) {
    const s = search.toLowerCase();
    list = list.filter(o =>
      (o.customer_name || '').toLowerCase().includes(s) ||
      (o.id || '').toLowerCase().includes(s)
    );
  }

  tbody.innerHTML = list.length === 0
    ? '<tr class="admin-empty-row"><td colspan="8">No orders found.</td></tr>'
    : list.map(o => {
      const myId = ADMIN.user && ADMIN.user.id;
      let assignedCell;
      if (o.taken_by) {
        const mine = myId && Number(o.taken_by) === Number(myId);
        assignedCell = `
          <div style="display:flex;flex-direction:column;gap:4px">
            <span class="badge ${mine ? 'badge-success' : 'badge-info'}">
              <i class="fas fa-user-check"></i> ${escapeHtml(o.taken_by_name || 'Admin')}${mine ? ' (you)' : ''}
            </span>
            <button class="btn btn-outline btn-sm" style="padding:3px 8px;font-size:.72rem"
                    onclick="releaseOrder('${escapeHtml(o.id)}')">Release</button>
          </div>`;
      } else {
        assignedCell = `
          <button class="btn btn-gold btn-sm" style="padding:5px 12px;font-size:.78rem"
                  onclick="takeOrder('${escapeHtml(o.id)}')">
            <i class="fas fa-hand-paper"></i> Take
          </button>`;
      }
      return `
      <tr>
        <td><b style="color:var(--gold)">${escapeHtml(o.id)}</b></td>
        <td>${escapeHtml(o.customer_name)}<br><small style="color:#555">${escapeHtml(o.email)}</small></td>
        <td>${escapeHtml(o.city) || '—'}</td>
        <td>${new Date(o.created_at).toLocaleDateString()}</td>
        <td style="color:var(--gold);font-weight:700">${money(o.total)}</td>
        <td>
          <select class="form-select" style="padding:4px 8px;font-size:0.8rem" onchange="updateOrderStatus('${escapeHtml(o.id)}', this.value)">
            ${['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(s =>
              `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s}</option>`
            ).join('')}
          </select>
        </td>
        <td>${assignedCell}</td>
        <td>
          <div class="tbl-actions">
            <button class="tbl-btn tbl-btn-view" onclick="viewOrder('${escapeHtml(o.id)}')" title="View"><i class="fas fa-eye"></i></button>
            ${(o.status !== 'cancelled' && o.status !== 'delivered')
              ? `<button class="tbl-btn tbl-btn-cancel" onclick="cancelOrderAdmin('${escapeHtml(o.id)}')" title="Cancel order"><i class="fas fa-ban"></i></button>`
              : ''}
            <button class="tbl-btn tbl-btn-del" onclick="deleteOrder('${escapeHtml(o.id)}')" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>`;
    }).join('');
}

async function cancelOrderAdmin(id) {
  if (!confirm(`Cancel order ${id}? The customer's total won't count and Telegram will be notified.`)) return;
  try {
    await api(`/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ status: 'cancelled' }) });
    const o = ADMIN.orders.find(x => x.id === id);
    if (o) o.status = 'cancelled';
    toast('Order cancelled.');
    renderOrdersTable(
      document.querySelector('.status-tab.active')?.dataset.status || 'all',
      document.getElementById('orders-search')?.value || ''
    );
    if (ADMIN.currentPage === 'dashboard') loadDashboard();
  } catch (err) {
    toast(err.message || 'Failed to cancel order.', 'err');
  }
}

async function takeOrder(id) {
  try {
    const res = await api(`/orders/${id}/take`, { method: 'PUT' });
    const o = ADMIN.orders.find(x => x.id === id);
    if (o) { o.taken_by = ADMIN.user.id; o.taken_by_name = res.takenBy || ADMIN.user.name; }
    toast('You took this order.');
    renderOrdersTable(
      document.querySelector('.status-tab.active')?.dataset.status || 'all',
      document.getElementById('orders-search')?.value || ''
    );
  } catch (err) {
    toast(err.message || 'Could not take order.', 'err');
    loadOrders(); // refresh so we see who actually has it
  }
}

async function releaseOrder(id) {
  try {
    await api(`/orders/${id}/release`, { method: 'PUT' });
    const o = ADMIN.orders.find(x => x.id === id);
    if (o) { o.taken_by = null; o.taken_by_name = null; }
    toast('Order released.');
    renderOrdersTable(
      document.querySelector('.status-tab.active')?.dataset.status || 'all',
      document.getElementById('orders-search')?.value || ''
    );
  } catch (err) {
    toast(err.message || 'Could not release order.', 'err');
    loadOrders();
  }
}

async function updateOrderStatus(id, status) {
  try {
    await api(`/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) });
    const o = ADMIN.orders.find(x => x.id === id);
    if (o) o.status = status;
    toast(`Order ${id} → ${status}`);
    if (ADMIN.currentPage === 'dashboard') loadDashboard();
  } catch (err) {
    toast(err.message || 'Failed to update order status.', 'err');
    loadOrders();
  }
}

async function deleteOrder(id) {
  if (!confirm(`Delete order ${id}? This permanently removes it and its items.`)) return;
  try {
    await api(`/orders/${id}`, { method: 'DELETE' });
    toast(`Order ${id} deleted.`);
    await loadOrders();
    if (ADMIN.currentPage === 'dashboard') loadDashboard();
  } catch (err) {
    toast(err.message || 'Failed to delete order.', 'err');
  }
}

/* Clear orders in bulk — respects the active status tab.
   "All" tab clears every order; a status tab clears only that status. */
async function clearOrders() {
  const activeTab = document.querySelector('.status-tab.active');
  const status = activeTab?.dataset.status || 'all';

  const label = status === 'all' ? 'ALL orders' : `all "${status}" orders`;
  if (!confirm(`This will permanently delete ${label}. This cannot be undone.\n\nContinue?`)) return;

  try {
    const result = await api('/orders/clear', {
      method: 'DELETE',
      body: JSON.stringify({ status })
    });
    toast(result.message || 'Orders cleared.');
    await loadOrders();
    if (ADMIN.currentPage === 'dashboard') loadDashboard();
  } catch (err) {
    toast(err.message || 'Failed to clear orders.', 'err');
  }
}

/* Keep the Clear button label in sync with the active status tab */
function updateClearOrdersLabel() {
  const activeTab = document.querySelector('.status-tab.active');
  const status = activeTab?.dataset.status || 'all';
  const labelEl = document.getElementById('clear-orders-label');
  if (labelEl) {
    labelEl.textContent = status === 'all' ? 'Clear All' : `Clear ${status.charAt(0).toUpperCase() + status.slice(1)}`;
  }
}

function viewOrder(id) {
  const o = ADMIN.orders.find(x => x.id === id);
  if (!o) return;

  const items = Array.isArray(o.items) ? o.items : [];
  const waNumber = (o.phone || '').replace(/\D/g, '');

  document.getElementById('order-detail-body').innerHTML = `
    <div class="order-detail-grid">
      <div class="order-detail-block">
        <div class="order-detail-label">Order ID</div>
        <div class="order-detail-value" style="color:var(--gold)">${escapeHtml(o.id)}</div>
      </div>
      <div class="order-detail-block">
        <div class="order-detail-label">Status</div>
        <div class="order-detail-value"><span class="badge ${statusBadge(o.status)}">${escapeHtml(o.status)}</span></div>
      </div>
      <div class="order-detail-block">
        <div class="order-detail-label">Assigned To</div>
        <div class="order-detail-value">${o.taken_by_name
          ? `<span class="badge badge-info"><i class="fas fa-user-check"></i> ${escapeHtml(o.taken_by_name)}</span>`
          : '<span style="color:#888">Unassigned</span>'}</div>
      </div>
      <div class="order-detail-block">
        <div class="order-detail-label">Customer</div>
        <div class="order-detail-value">${escapeHtml(o.customer_name)}<br><small style="color:#aaa">${escapeHtml(o.email)}</small></div>
      </div>
      <div class="order-detail-block">
        <div class="order-detail-label">Phone</div>
        <div class="order-detail-value">${escapeHtml(o.phone) || '—'}</div>
      </div>
      <div class="order-detail-block" style="grid-column:1/-1">
        <div class="order-detail-label">Address</div>
        <div class="order-detail-value">${o.city ? escapeHtml(o.city) + ', ' : ''}${escapeHtml(o.address) || '—'}</div>
      </div>
      ${(o.latitude != null && o.longitude != null) ? `
        <div class="order-detail-block" style="grid-column:1/-1">
          <div class="order-detail-label">Shared Location</div>
          <div class="order-detail-value">
            <a href="https://www.google.com/maps?q=${o.latitude},${o.longitude}" target="_blank" rel="noopener"
               style="color:#C9A84C;text-decoration:underline">
              <i class="fas fa-map-location-dot" style="margin-right:5px"></i>Open in Google Maps
            </a>
          </div>
        </div>
      ` : ''}
      ${o.note ? `
        <div class="order-detail-block" style="grid-column:1/-1">
          <div class="order-detail-label">Note</div>
          <div class="order-detail-value">${escapeHtml(o.note)}</div>
        </div>
      ` : ''}
    </div>
    <div style="margin-top:20px">
      <div class="form-section-title">Items</div>
      ${items.map(i => `
        <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.05)">
          <span>${escapeHtml(i.name)} (${escapeHtml(i.size)}) × ${i.qty}</span>
          <span style="color:var(--gold)">${money((i.price || 0) * (i.qty || 1))}</span>
        </div>
      `).join('')}
      <div style="display:flex;justify-content:space-between;padding:14px 0;font-weight:800;font-size:1.1rem">
        <span>Total</span>
        <span style="color:var(--gold)">${money(o.total)}</span>
      </div>
    </div>
    <div style="margin-top:16px;text-align:right">
      ${waNumber ? `
        <a href="https://wa.me/${waNumber}" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="margin-right:8px">
          <i class="fab fa-whatsapp"></i> WhatsApp
        </a>
      ` : ''}
      <button class="btn btn-gold btn-sm" onclick="resendTelegram('${escapeHtml(o.id)}')">
        <i class="fab fa-telegram"></i> Resend Telegram
      </button>
    </div>
  `;

  openModal('order-detail-modal');
}

async function resendTelegram(orderId) {
  try {
    await api('/admin/telegram/resend', { method: 'POST', body: JSON.stringify({ orderId }) });
    toast('Sent to Telegram!');
  } catch (err) {
    toast(err.message || 'Failed to resend.', 'err');
  }
}

/* ─── SETTINGS ───────────────────────────────────────────── */
async function loadSettings() {
  try {
    const s = await api('/admin/settings');
    ADMIN.settings = s;
    document.getElementById('tg-chat').value = s.chatId || '';
    document.getElementById('tg-token').placeholder = s.botTokenSet
      ? 'Bot token is saved — enter a new one only to replace it'
      : 'Paste your bot token from @BotFather';
    document.getElementById('tg-status').textContent = s.botTokenSet
      ? '● A bot token is currently configured.'
      : '○ No bot token configured yet.';
  } catch (err) {
    toast(err.message || 'Failed to load settings.', 'err');
  }

  if (ADMIN.user) {
    document.getElementById('admin-email').placeholder = ADMIN.user.email;
  }

  /* Load shipping info page content */
  try {
    const c = await api('/admin/content/shipping_info');
    const ta = document.getElementById('shipping-text');
    if (ta) ta.value = (c && c.content) ? c.content : '';
  } catch { /* non-fatal */ }

  /* Load sponsor accounts */
  loadSponsors();

  /* Super-admin-only: load the admin accounts list */
  if (ADMIN.user && ADMIN.user.role === 'super_admin') {
    loadAdmins();
  }
}

async function loadSponsors() {
  const tbody = document.getElementById('sponsors-tbody');
  if (!tbody) return;
  tbody.innerHTML = '<tr class="admin-loading-row"><td colspan="5">Loading…</td></tr>';
  try {
    const list = await api('/admin/sponsors');
    tbody.innerHTML = (!list.length)
      ? '<tr class="admin-empty-row"><td colspan="5">No sponsor accounts yet.</td></tr>'
      : list.map(s => `
        <tr>
          <td class="tbl-name">${escapeHtml(s.name)}</td>
          <td>${escapeHtml(s.email)}</td>
          <td>${s.storeName ? escapeHtml(s.storeName) : '<span style="color:#666">No store yet</span>'}</td>
          <td>${s.productCount}</td>
          <td>
            <div class="tbl-actions">
              <button class="tbl-btn tbl-btn-del" onclick="deleteSponsor(${s.id}, '${escapeHtml(s.name)}')" title="Remove sponsor">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </td>
        </tr>
      `).join('');
  } catch (err) {
    tbody.innerHTML = '<tr class="admin-empty-row"><td colspan="5">Could not load sponsors.</td></tr>';
    toast(err.message || 'Failed to load sponsors.', 'err');
  }
}

async function createSponsor() {
  const name  = document.getElementById('sp-name').value.trim();
  const email = document.getElementById('sp-email').value.trim();
  const pass  = document.getElementById('sp-pass').value;

  if (!name || !email || !pass) { toast('Fill in name, email and password.', 'err'); return; }
  if (pass.length < 8) { toast('Password must be at least 8 characters.', 'err'); return; }

  try {
    await api('/admin/sponsors', {
      method: 'POST',
      body: JSON.stringify({ name, email, password: pass })
    });
    toast('Sponsor account created!');
    document.getElementById('sp-name').value = '';
    document.getElementById('sp-email').value = '';
    document.getElementById('sp-pass').value = '';
    loadSponsors();
    loadDashboard();
  } catch (err) {
    toast(err.message || 'Failed to create sponsor.', 'err');
  }
}

async function deleteSponsor(id, name) {
  if (!confirm(`Remove sponsor "${name}"?\n\nTheir products and store category stay in the shop but will no longer belong to anyone. This cannot be undone.`)) return;
  try {
    await api(`/admin/sponsors/${id}`, { method: 'DELETE' });
    toast('Sponsor removed.');
    loadSponsors();
    loadDashboard();
  } catch (err) {
    toast(err.message || 'Failed to remove sponsor.', 'err');
  }
}

/* ── ADMIN MANAGEMENT (super admin only) ──────────────── */
async function loadAdmins() {
  const tbody = document.getElementById('admins-tbody');
  if (!tbody) return;
  tbody.innerHTML = '<tr class="admin-loading-row"><td colspan="4">Loading…</td></tr>';
  try {
    const list = await api('/admin/admins');
    tbody.innerHTML = list.map(a => `
      <tr>
        <td class="tbl-name">${escapeHtml(a.name)}</td>
        <td>${escapeHtml(a.email)}</td>
        <td>
          ${a.isSuperAdmin
            ? '<span class="badge badge-gold">Super Admin</span>'
            : '<span class="badge badge-info">Admin</span>'}
        </td>
        <td>
          ${a.isSuperAdmin
            ? '<span style="color:#555;font-size:.8rem">—</span>'
            : `<div class="tbl-actions">
                 <button class="tbl-btn tbl-btn-del" onclick="deleteAdmin(${a.id}, '${escapeHtml(a.name)}')" title="Remove admin">
                   <i class="fas fa-trash"></i>
                 </button>
               </div>`}
        </td>
      </tr>
    `).join('');
  } catch (err) {
    tbody.innerHTML = '<tr class="admin-empty-row"><td colspan="4">Could not load admins.</td></tr>';
  }
}

async function createAdmin() {
  const name  = document.getElementById('adm-name').value.trim();
  const email = document.getElementById('adm-email').value.trim();
  const pass  = document.getElementById('adm-pass').value;

  if (!name || !email || !pass) { toast('Fill in name, email and password.', 'err'); return; }
  if (pass.length < 8) { toast('Password must be at least 8 characters.', 'err'); return; }

  try {
    await api('/admin/admins', {
      method: 'POST',
      body: JSON.stringify({ name, email, password: pass })
    });
    toast('Admin account created!');
    document.getElementById('adm-name').value = '';
    document.getElementById('adm-email').value = '';
    document.getElementById('adm-pass').value = '';
    loadAdmins();
  } catch (err) {
    toast(err.message || 'Failed to create admin.', 'err');
  }
}

async function deleteAdmin(id, name) {
  if (!confirm(`Remove admin "${name}"? This cannot be undone.`)) return;
  try {
    await api(`/admin/admins/${id}`, { method: 'DELETE' });
    toast('Admin removed.');
    loadAdmins();
  } catch (err) {
    toast(err.message || 'Failed to remove admin.', 'err');
  }
}

/* Show/hide super-admin-only UI based on the logged-in user's role. */
function applyRoleVisibility() {
  const isSuper = ADMIN.user && ADMIN.user.role === 'super_admin';

  const adminMgmt = document.getElementById('admin-mgmt-section');
  if (adminMgmt) adminMgmt.style.display = isSuper ? 'block' : 'none';

  // Telegram bot token editing is super-admin only. Regular admins can't
  // see or change it. (Order notifications still work; they just can't edit.)
  const tg = document.getElementById('telegram-config-section');
  if (tg) tg.style.display = isSuper ? 'block' : 'none';
}

async function saveShippingInfo() {
  const content = document.getElementById('shipping-text').value;
  try {
    await api('/admin/content/shipping_info', {
      method: 'POST',
      body: JSON.stringify({ content })
    });
    toast('Shipping info saved!');
  } catch (err) {
    toast(err.message || 'Failed to save shipping info.', 'err');
  }
}

async function saveTelegramSettings() {
  const token  = document.getElementById('tg-token').value.trim();
  const chatId = document.getElementById('tg-chat').value.trim();

  if (!chatId) { toast('Chat ID is required.', 'err'); return; }
  if (!token && !ADMIN.settings.botTokenSet) {
    toast('Bot token is required the first time you save.', 'err');
    return;
  }
  if (!token) {
    toast('Re-enter the bot token to confirm this save (it is never sent back to the browser for security).', 'err');
    return;
  }

  try {
    await api('/admin/settings', { method: 'POST', body: JSON.stringify({ botToken: token, chatId }) });
    toast('Telegram settings saved!');
    document.getElementById('tg-token').value = '';
    loadSettings();
  } catch (err) {
    toast(err.message || 'Failed to save settings.', 'err');
  }
}

async function testTelegram() {
  try {
    await api('/admin/telegram/test', { method: 'POST' });
    toast('Test message sent!');
  } catch (err) {
    toast(err.message || 'Failed to send test message.', 'err');
  }
}

async function saveAdminCredentials() {
  const email = document.getElementById('admin-email').value.trim();
  const pass  = document.getElementById('admin-pass').value;

  if (!email || !pass) { toast('Fill in both the email and password.', 'err'); return; }
  if (pass.length < 8) { toast('Password must be at least 8 characters.', 'err'); return; }

  try {
    await api('/admin/credentials', { method: 'POST', body: JSON.stringify({ email, password: pass }) });
    toast('Admin credentials updated! Use the new email/password next time you log in.');
    document.getElementById('admin-pass').value = '';
    document.getElementById('admin-email').value = '';
    document.getElementById('admin-email').placeholder = email;
  } catch (err) {
    toast(err.message || 'Failed to update credentials.', 'err');
  }
}

/* ─── MODAL HELPERS ──────────────────────────────────────── */
function openModal(id) {
  document.getElementById(id)?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ─── INIT ───────────────────────────────────────────────── */
async function initAdminPanel() {
  await Promise.all([loadCategoriesQuiet()]);
  showPage('dashboard');
}

document.addEventListener('DOMContentLoaded', async () => {
  const ok = await checkAdminAuth();

  // Admin login form
  document.getElementById('al-form')?.addEventListener('submit', adminLogin);

  // Sidebar links
  document.querySelectorAll('.sidebar-link[data-page]').forEach(link => {
    link.addEventListener('click', () => showPage(link.dataset.page));
  });

  // Search in products
  document.getElementById('products-search')?.addEventListener('input', e => {
    renderProductsTable(e.target.value);
  });

  // Order status filter tabs
  document.querySelectorAll('.status-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.status-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderOrdersTable(tab.dataset.status || 'all', document.getElementById('orders-search')?.value || '');
      updateClearOrdersLabel();
    });
  });

  // Order search
  document.getElementById('orders-search')?.addEventListener('input', e => {
    const activeTab = document.querySelector('.status-tab.active');
    renderOrdersTable(activeTab?.dataset.status || 'all', e.target.value);
  });

  // Modal close buttons
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  // Modal overlay clicks (but not the login overlay — that shouldn't be dismissible)
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    if (overlay.id === 'admin-login-overlay') return;
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeModal(overlay.id);
    });
  });

  // Image upload listeners
  document.getElementById('p-image-file')?.addEventListener('change', e => {
    handleImageUpload(e.target.files[0], 'p-image-url', 'img-preview', 'p-upload-status');
  });
  document.getElementById('cat-image-file')?.addEventListener('change', e => {
    handleImageUpload(e.target.files[0], 'cat-image-url', 'cat-img-preview', 'cat-upload-status');
  });

  // Mobile sidebar toggle
  document.getElementById('mobile-sidebar-toggle')?.addEventListener('click', () => {
    document.getElementById('admin-sidebar')?.classList.toggle('open');
    document.getElementById('sidebar-backdrop')?.classList.toggle('open');
  });
  document.getElementById('sidebar-backdrop')?.addEventListener('click', () => {
    document.getElementById('admin-sidebar')?.classList.remove('open');
    document.getElementById('sidebar-backdrop')?.classList.remove('open');
  });

  if (ok) initAdminPanel();
});
