/* ============================================================
   SHAX STORE — Sponsor Panel JavaScript
   A limited panel for sponsor accounts: set up ONE store category
   and manage their OWN products. All calls are authenticated and
   the backend enforces ownership.
   ============================================================ */
'use strict';

const API_BASE = '/api';

const SP = {
  token: localStorage.getItem('shax_token') || null,
  user: null,
  category: null,        // the sponsor's single store category (or null)
  products: [],
  editingProduct: null
};

/* ── API helper ── */
async function api(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (!(options.body instanceof FormData)) headers['Content-Type'] = 'application/json';
  if (SP.token) headers['Authorization'] = `Bearer ${SP.token}`;

  let res;
  try { res = await fetch(`${API_BASE}${path}`, { ...options, headers }); }
  catch { throw new Error('Network error — check your connection.'); }

  let data = null;
  try { data = await res.json(); } catch {}

  if (res.status === 401) { clearSession(); showLogin(); }
  if (!res.ok) throw new Error((data && data.error) || 'Request failed.');
  return data;
}

function clearSession() {
  SP.token = null; SP.user = null;
  localStorage.removeItem('shax_token');
  localStorage.removeItem('shax_user');
}

/* ── Toast ── */
function toast(msg, type = 'ok') {
  const c = document.getElementById('admin-toast');
  if (!c) return;
  const el = document.createElement('div');
  el.className = `admin-toast-item${type === 'err' ? ' err' : ''}`;
  el.textContent = msg;
  c.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function money(n) { return `${Math.round(parseFloat(n) || 0).toLocaleString('en-US')} IQD`; }

/* ── Auth ── */
function showLogin() { document.getElementById('sp-login-overlay')?.classList.add('open'); }
function hideLogin() { document.getElementById('sp-login-overlay')?.classList.remove('open'); }

async function checkAuth() {
  if (!SP.token) { showLogin(); return false; }
  try {
    const user = await api('/auth/me');
    // Admins and super admins use the admin panel; this panel is for sponsors.
    if (user.role !== 'sponsor') {
      clearSession();
      document.getElementById('spl-error').textContent =
        'This panel is for sponsor accounts. Use the admin panel instead.';
      showLogin();
      return false;
    }
    SP.user = user;
    localStorage.setItem('shax_user', JSON.stringify(user));
    populateUser(user);
    hideLogin();
    return true;
  } catch {
    clearSession(); showLogin(); return false;
  }
}

function populateUser(user) {
  const n = document.getElementById('sp-name-label');
  const a = document.getElementById('sp-avatar');
  if (n) n.textContent = user.name || 'Sponsor';
  if (a) a.textContent = (user.name || 'S').trim().charAt(0).toUpperCase();
}

async function sponsorLogin(e) {
  e.preventDefault();
  const email = document.getElementById('spl-email').value.trim();
  const pass  = document.getElementById('spl-pass').value;
  const errEl = document.getElementById('spl-error');
  errEl.textContent = '';
  if (!email || !pass) { errEl.textContent = 'Enter email and password.'; return; }

  try {
    const data = await api('/auth/login', {
      method: 'POST', body: JSON.stringify({ email, password: pass })
    });
    if (data.user.role !== 'sponsor') {
      errEl.textContent = 'This panel is for sponsor accounts only.';
      return;
    }
    SP.token = data.token; SP.user = data.user;
    localStorage.setItem('shax_token', data.token);
    localStorage.setItem('shax_user', JSON.stringify(data.user));
    populateUser(data.user);
    hideLogin();
    toast(`Welcome, ${data.user.name}!`);
    init();
  } catch (err) {
    errEl.textContent = err.message || 'Invalid credentials.';
  }
}

function sponsorLogout() {
  clearSession();
  window.location.href = '../index.html';
}

/* ── Nav ── */
function showPage(id) {
  document.querySelectorAll('.admin-page').forEach(p => p.classList.remove('active'));
  document.getElementById(`page-${id}`)?.classList.add('active');
  document.querySelectorAll('.sidebar-link[data-page]').forEach(l =>
    l.classList.toggle('active', l.dataset.page === id));
  document.getElementById('admin-sidebar')?.classList.remove('open');
  document.getElementById('sidebar-backdrop')?.classList.remove('open');
  const titleEl = document.getElementById('page-title');
  if (titleEl) titleEl.textContent = id === 'store' ? 'My Store' : 'My Products';
  if (id === 'store') loadStore();
  if (id === 'products') loadProducts();
}

/* ── Store (category) ── */
async function loadStore() {
  try {
    SP.category = await api('/sponsor/category');
  } catch { SP.category = null; }

  const saveLabel = document.getElementById('sp-cat-save-label');
  if (SP.category) {
    document.getElementById('sp-cat-name').value     = SP.category.name || '';
    document.getElementById('sp-cat-name-ku').value  = SP.category.name_ku || '';
    document.getElementById('sp-cat-name-ar').value  = SP.category.name_ar || '';
    document.getElementById('sp-cat-image-url').value = SP.category.image_url || '';
    if (SP.category.image_url) {
      const pv = document.getElementById('sp-cat-img-preview');
      pv.src = SP.category.image_url; pv.style.display = 'block';
    }
    if (saveLabel) saveLabel.textContent = 'Update Store';
    const help = document.getElementById('store-help');
    if (help) help.innerHTML = 'Your store is set up. You can update its name or image anytime below.';
  } else {
    if (saveLabel) saveLabel.textContent = 'Create Store';
  }
}

async function saveStore() {
  const name = document.getElementById('sp-cat-name').value.trim();
  if (!name) { toast('Store name is required.', 'err'); return; }

  const payload = {
    name,
    name_ku: document.getElementById('sp-cat-name-ku').value.trim(),
    name_ar: document.getElementById('sp-cat-name-ar').value.trim(),
    image_url: document.getElementById('sp-cat-image-url').value || null
  };

  const btn = document.getElementById('sp-cat-save-btn');
  btn.disabled = true;
  try {
    if (SP.category) {
      await api('/sponsor/category', { method: 'PUT', body: JSON.stringify(payload) });
      toast('Store updated!');
    } else {
      await api('/sponsor/category', { method: 'POST', body: JSON.stringify(payload) });
      toast('Store created! You can now add products.');
    }
    await loadStore();
  } catch (err) {
    toast(err.message || 'Failed to save store.', 'err');
  } finally {
    btn.disabled = false;
  }
}

/* ── Products ── */
async function loadProducts() {
  // Ensure we know whether they have a store yet.
  if (SP.category === null) {
    try { SP.category = await api('/sponsor/category'); } catch {}
  }
  const warn = document.getElementById('sp-no-store-warning');
  const addBtn = document.getElementById('sp-add-product-btn');
  if (!SP.category) {
    if (warn) warn.style.display = 'flex';
    if (addBtn) addBtn.disabled = true;
  } else {
    if (warn) warn.style.display = 'none';
    if (addBtn) addBtn.disabled = false;
  }

  const tbody = document.getElementById('sp-products-tbody');
  if (tbody) tbody.innerHTML = '<tr class="admin-loading-row"><td colspan="6">Loading…</td></tr>';
  try {
    SP.products = await api('/products?mine=true');
    renderProducts();
  } catch (err) {
    if (tbody) tbody.innerHTML = '<tr class="admin-empty-row"><td colspan="6">Could not load products.</td></tr>';
    toast(err.message || 'Failed to load products.', 'err');
  }
}

function renderProducts() {
  const tbody = document.getElementById('sp-products-tbody');
  if (!tbody) return;
  tbody.innerHTML = SP.products.length === 0
    ? '<tr class="admin-empty-row"><td colspan="6">No products yet. Click "Add Product" to create your first one.</td></tr>'
    : SP.products.map(p => `
      <tr>
        <td style="font-weight:700;color:var(--gold)">#${p.id}</td>
        <td><img class="tbl-thumb" src="${escapeHtml(p.image || '../assets/placeholder-product.png')}"
                 onerror="this.src='../assets/placeholder-product.png'" alt=""></td>
        <td><div class="tbl-name">${escapeHtml(p.name)}</div></td>
        <td style="color:var(--gold);font-weight:700">${money(p.price)}</td>
        <td><span class="badge ${p.inStock ? 'badge-success' : 'badge-danger'}">${p.inStock ? 'In Stock' : 'Out of Stock'}</span></td>
        <td>
          <div class="tbl-actions">
            <button class="tbl-btn tbl-btn-edit" onclick="editProduct(${p.id})" title="Edit"><i class="fas fa-edit"></i></button>
            <button class="tbl-btn tbl-btn-del" onclick="deleteProduct(${p.id})" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `).join('');
}

function openAddProduct() {
  if (!SP.category) { toast('Create your store first.', 'err'); showPage('store'); return; }
  SP.editingProduct = null;
  resetProductForm();
  document.getElementById('product-modal-title').textContent = 'Add Product';
  openModal('product-modal');
}

function editProduct(id) {
  const p = SP.products.find(x => x.id === id);
  if (!p) return;
  SP.editingProduct = p;
  resetProductForm();
  document.getElementById('p-id').value        = p.id;
  document.getElementById('p-image-url').value  = p.image || '';
  document.getElementById('p-name').value       = p.name || '';
  document.getElementById('p-name-ku').value    = p.name_ku || '';
  document.getElementById('p-name-ar').value    = p.name_ar || '';
  document.getElementById('p-price').value      = p.price || '';
  document.getElementById('p-old-price').value  = p.oldPrice || '';
  document.getElementById('p-shipping').value   = (p.shipping != null ? p.shipping : 0);
  document.getElementById('p-badge').value      = p.badge || '';
  document.getElementById('p-desc').value       = p.description || '';
  document.getElementById('p-desc-ku').value    = p.description_ku || '';
  document.getElementById('p-desc-ar').value    = p.description_ar || '';
  document.getElementById('p-in-stock').checked = p.inStock !== false;
  document.querySelectorAll('.size-check').forEach(cb => cb.checked = (p.sizes || []).includes(cb.value));
  if (p.image) {
    const pv = document.getElementById('img-preview');
    pv.src = p.image; pv.style.display = 'block';
  }
  document.getElementById('product-modal-title').textContent = 'Edit Product';
  openModal('product-modal');
}

async function saveProduct() {
  const name  = document.getElementById('p-name').value.trim();
  const price = parseFloat(document.getElementById('p-price').value);
  if (!name) { toast('Product name is required.', 'err'); return; }
  if (isNaN(price) || price <= 0) { toast('A valid price is required.', 'err'); return; }
  if (!SP.category) { toast('Create your store first.', 'err'); return; }

  const sizes = Array.from(document.querySelectorAll('.size-check:checked')).map(c => c.value);
  const oldPriceVal = parseFloat(document.getElementById('p-old-price').value);

  const payload = {
    name,
    name_ku: document.getElementById('p-name-ku').value.trim(),
    name_ar: document.getElementById('p-name-ar').value.trim(),
    category: SP.category.id,           // always the sponsor's own store
    price,                               // sponsors set selling price directly
    old_price: isNaN(oldPriceVal) ? null : oldPriceVal,
    shipping: parseFloat(document.getElementById('p-shipping').value) || 0,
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
    if (SP.editingProduct) {
      await api(`/products/${SP.editingProduct.id}`, { method: 'PUT', body: JSON.stringify(payload) });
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
  ['p-id','p-name','p-name-ku','p-name-ar','p-price','p-old-price','p-shipping','p-desc','p-desc-ku','p-desc-ar','p-image-url']
    .forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  document.getElementById('p-badge').value = '';
  document.getElementById('p-in-stock').checked = true;
  document.querySelectorAll('.size-check').forEach(cb => cb.checked = true);
  const pv = document.getElementById('img-preview');
  pv.style.display = 'none'; pv.removeAttribute('src');
  document.getElementById('p-upload-status').textContent = '';
}

/* ── Image upload (shared) ── */
async function handleImageUpload(file, hiddenId, previewId, statusId) {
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
  const fd = new FormData();
  fd.append('image', file);
  try {
    const result = await api('/sponsor/upload', { method: 'POST', body: fd });
    document.getElementById(hiddenId).value = result.url;
    preview.src = result.url; preview.style.display = 'block';
    statusEl.textContent = 'Uploaded!';
    statusEl.className = 'upload-status';
  } catch (err) {
    statusEl.textContent = err.message || 'Upload failed.';
    statusEl.className = 'upload-status error';
  }
}

/* ── Modal helpers ── */
function openModal(id) { document.getElementById(id)?.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); document.body.style.overflow = ''; }

/* ── Init ── */
function init() {
  showPage('store');
}

document.addEventListener('DOMContentLoaded', async () => {
  const ok = await checkAuth();

  document.getElementById('spl-form')?.addEventListener('submit', sponsorLogin);

  document.querySelectorAll('.sidebar-link[data-page]').forEach(link =>
    link.addEventListener('click', () => showPage(link.dataset.page)));

  document.querySelectorAll('[data-close-modal]').forEach(btn =>
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal)));

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    if (overlay.id === 'sp-login-overlay') return;
    overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(overlay.id); });
  });

  document.getElementById('p-image-file')?.addEventListener('change', e =>
    handleImageUpload(e.target.files[0], 'p-image-url', 'img-preview', 'p-upload-status'));
  document.getElementById('sp-cat-image-file')?.addEventListener('change', e =>
    handleImageUpload(e.target.files[0], 'sp-cat-image-url', 'sp-cat-img-preview', 'sp-cat-upload-status'));

  document.getElementById('mobile-sidebar-toggle')?.addEventListener('click', () => {
    document.getElementById('admin-sidebar')?.classList.toggle('open');
    document.getElementById('sidebar-backdrop')?.classList.toggle('open');
  });
  document.getElementById('sidebar-backdrop')?.addEventListener('click', () => {
    document.getElementById('admin-sidebar')?.classList.remove('open');
    document.getElementById('sidebar-backdrop')?.classList.remove('open');
  });

  if (ok) init();
});
