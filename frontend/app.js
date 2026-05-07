/* ================================================================
   BookVerse — app.js
   Full SPA logic: API calls, routing, cart, auth, checkout
   ================================================================ */

const API_BASE = 'http://localhost:8080/api';

// ---------- Session ----------
function getSessionId() {
  let sid = localStorage.getItem('bs_session');
  if (!sid) {
    sid = 'sess_' + Math.random().toString(36).slice(2) + Date.now();
    localStorage.setItem('bs_session', sid);
  }
  return sid;
}

const SESSION_ID = getSessionId();

// ---------- State ----------
let currentUser = JSON.parse(localStorage.getItem('bs_user') || 'null');
let activeCategory = '';

// ---------- Page Router ----------
function showPage(pageName) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageName);
  if (target) target.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (pageName === 'cart') renderCart();
  if (pageName === 'home') {
    // Reset search when going home
    document.getElementById('searchInput').value = '';
    document.getElementById('booksHeading').textContent = 'All Books';
  }
}

// ---------- Toast ----------
function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast ' + type;
  void toast.offsetWidth; // reflow
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ---------- Navbar ----------
function updateNavbar() {
  const loginBtn = document.getElementById('loginNavBtn');
  if (currentUser) {
    loginBtn.textContent = `👤 ${currentUser.username}`;
    loginBtn.onclick = showProfile;
  } else {
    loginBtn.textContent = 'Login';
    loginBtn.onclick = () => showPage('auth');
  }
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem('bs_user');
  updateNavbar();
  showToast('Logged out successfully', 'info');
}

// Navbar scroll shadow
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 10);
});

// ---------- Search ----------
document.getElementById('searchBtn').addEventListener('click', doSearch);
document.getElementById('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') doSearch();
});

async function doSearch() {
  const q = document.getElementById('searchInput').value.trim();
  if (!q) { loadBooks(); return; }

  document.getElementById('booksHeading').textContent = `Results for "${q}"`;
  activeCategory = '';
  document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
  showPage('home');
  scrollToBooks();

  try {
    const res = await fetch(`${API_BASE}/books?search=${encodeURIComponent(q)}`);
    const books = await res.json();
    renderBooksGrid(books);
  } catch {
    showToast('Search failed. Is the backend running?', 'error');
  }
}

function scrollToBooks() {
  const el = document.getElementById('books-section');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ---------- Categories ----------
const CATEGORIES = ['Story Books', 'Mythology', 'Programming', 'Java', 'JavaScript', 'Software Design',
                    'Computer Science', 'Web Development', 'Database', 'Software Engineering'];

const CAT_ICONS = {
  'Story Books': '📖', 'Mythology': '🏺',
  'Programming': '💻', 'Java': '☕', 'JavaScript': '⚡',
  'Software Design': '🏗️', 'Computer Science': '🔬',
  'Web Development': '🌐', 'Database': '🗄️', 'Software Engineering': '⚙️'
};

const CAT_IMAGES = {
  'Story Books': 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&q=80',
  'Mythology': 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500&q=80',
  'Programming': 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&q=80',
  'Java': 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&q=80',
  'JavaScript': 'https://images.unsplash.com/photo-1627398246654-e87dc335dea7?w=500&q=80',
  'Software Design': 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500&q=80',
  'Computer Science': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=80',
  'Web Development': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80',
  'Database': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500&q=80',
  'Software Engineering': 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&q=80'
};

function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card" id="cat-${cat.replace(/\s/g,'-')}" onclick="filterByCategory('${cat}')">
      <img src="${CAT_IMAGES[cat] || 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500&q=80'}" alt="${cat}" />
      <div class="category-card-overlay">
        <span>${CAT_ICONS[cat] || '📂'} ${cat}</span>
      </div>
    </div>
  `).join('');
}

async function filterByCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
  const chip = document.getElementById('cat-' + cat.replace(/\s/g, '-'));
  if (chip) chip.classList.add('active');
  document.getElementById('booksHeading').textContent = `${CAT_ICONS[cat] || ''} ${cat}`;
  scrollToBooks();
  try {
    const res = await fetch(`${API_BASE}/books?category=${encodeURIComponent(cat)}`);
    const books = await res.json();
    renderBooksGrid(books);
  } catch {
    showToast('Failed to filter books', 'error');
  }
}

// ---------- Books ----------
async function loadBooks() {
  activeCategory = '';
  document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
  document.getElementById('booksHeading').textContent = 'All Books';
  const grid = document.getElementById('booksGrid');
  grid.innerHTML = `<div class="skeleton-grid">
    ${[...Array(8)].map(() => '<div class="skeleton-card"></div>').join('')}
  </div>`;

  try {
    const res = await fetch(`${API_BASE}/books`);
    const books = await res.json();
    renderBooksGrid(books);
  } catch {
    grid.innerHTML = `<div style="color:var(--text-muted);padding:2rem">
      ⚠️ Could not reach backend. Make sure Spring Boot is running on port 8080.
    </div>`;
  }
}

function renderBooksGrid(books) {
  const grid = document.getElementById('booksGrid');
  if (!books || books.length === 0) {
    grid.innerHTML = `<div style="color:var(--text-muted);padding:2rem;grid-column:1/-1">
      No books found. Try a different search or category.
    </div>`;
    return;
  }
  grid.innerHTML = books.map(book => bookCardHTML(book)).join('');
}

function bookCardHTML(book) {
  const cover = book.coverUrl
    ? `<div class="book-cover"><img src="${book.coverUrl}" alt="${book.title}" loading="lazy" style="opacity:0;transition:opacity 0.6s ease" onload="this.style.opacity=1" onerror="this.parentElement.innerHTML='📚'"/></div>`
    : `<div class="book-cover" style="font-size:4rem">📚</div>`;

  return `
    <div class="book-card" onclick="viewBook(${book.id})" id="book-card-${book.id}">
      ${cover}
      <div class="book-info">
        <span class="book-category">${book.category || 'General'}</span>
        <div class="book-title">${book.title}</div>
        <div class="book-author">by ${book.author}</div>
        <div class="book-price">₹${book.price.toFixed(2)}</div>
      </div>
      <div class="book-card-actions">
        <button class="btn-add-cart"
                onclick="event.stopPropagation(); addToCart(${book.id}, '${escHtml(book.title)}')">
          🛒 Add to Cart
        </button>
      </div>
    </div>
  `;
}

// ---------- Book Detail ----------
async function viewBook(id) {
  showPage('book');
  const detail = document.getElementById('bookDetail');
  detail.innerHTML = `<div style="padding:3rem;color:var(--text-muted)">Loading…</div>`;
  try {
    const res = await fetch(`${API_BASE}/books/${id}`);
    if (!res.ok) throw new Error('Not found');
    const book = await res.json();
    renderBookDetail(book);
  } catch {
    detail.innerHTML = `<div style="padding:3rem;color:#f87171">Book not found.</div>`;
  }
}

function renderBookDetail(book) {
  const stockLabel = book.stock > 5
    ? `<span class="stock-badge in-stock">✅ In Stock (${book.stock} left)</span>`
    : book.stock > 0
    ? `<span class="stock-badge low-stock">⚠️ Low Stock (${book.stock} left)</span>`
    : `<span class="stock-badge" style="background:rgba(239,68,68,.12);color:#f87171;border:1px solid rgba(239,68,68,.25)">❌ Out of Stock</span>`;

  const coverHTML = book.coverUrl
    ? `<img src="${book.coverUrl}" alt="${book.title}" onerror="this.style.display='none'" />`
    : `<div class="cover-placeholder">📚</div>`;

  document.getElementById('bookDetail').innerHTML = `
    <div class="book-detail-container">
      <div class="book-detail-cover">${coverHTML}</div>
      <div class="book-detail-info">
        <span class="book-category">${book.category || 'General'}</span>
        <h1 class="book-detail-title">${book.title}</h1>
        <p class="book-detail-author">by ${book.author}</p>
        ${stockLabel}
        <div class="book-detail-price">₹${book.price.toFixed(2)}</div>
        <p class="book-detail-desc">${book.description || 'No description available.'}</p>
        <div class="book-detail-actions">
          <button class="btn-detail-cart"
                  onclick="addToCart(${book.id}, '${escHtml(book.title)}')"
                  ${book.stock === 0 ? 'disabled style="opacity:.5;cursor:not-allowed"' : ''}>
            🛒 Add to Cart
          </button>
          <button class="btn-ghost" onclick="showPage('home')">← Continue Shopping</button>
        </div>
      </div>
    </div>
  `;
  
  // Show reviews section and load reviews
  document.getElementById('reviewsSection').style.display = 'block';
  
  // Setup review form
  document.getElementById('submitReviewBtn').onclick = () => submitReview(book.id);
  
  loadReviews(book.id);
}

// ---------- Reviews ----------
async function loadReviews(bookId) {
  const list = document.getElementById('reviewsList');
  list.innerHTML = `<div style="color:var(--text-muted)">Loading reviews…</div>`;
  try {
    const res = await fetch(`${API_BASE}/books/${bookId}/reviews`);
    const reviews = await res.json();
    if (!reviews.length) {
      list.innerHTML = `<div style="color:var(--text-muted);padding:1rem 0">No reviews yet. Be the first!</div>`;
      return;
    }
    list.innerHTML = reviews.map(r => `
      <div class="review-card">
        <div class="review-header">
          <span class="reviewer-name">${escHtml(r.reviewerName)}</span>
          <span class="review-date">${new Date(r.createdAt).toLocaleDateString()}</span>
        </div>
        <div class="review-rating">${'⭐'.repeat(r.rating)}</div>
        <div class="review-comment">${escHtml(r.comment)}</div>
      </div>
    `).join('');
  } catch {
    list.innerHTML = `<div style="color:#f87171">Failed to load reviews.</div>`;
  }
}

async function submitReview(bookId) {
  if (!currentUser) {
    showToast('Please login to submit a review', 'error');
    showPage('auth');
    return;
  }
  
  const rating = document.getElementById('reviewRating').value;
  const comment = document.getElementById('reviewComment').value.trim();
  const msg = document.getElementById('reviewMsg');
  
  if (!comment) {
    setMsg(msg, 'Please enter a comment', 'error');
    return;
  }
  
  try {
    const res = await fetch(`${API_BASE}/books/${bookId}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reviewerName: currentUser.username, rating, comment })
    });
    if (!res.ok) throw new Error('Failed to submit review');
    
    document.getElementById('reviewComment').value = '';
    setMsg(msg, 'Review submitted!', 'success');
    loadReviews(bookId);
    setTimeout(() => { msg.textContent = ''; }, 3000);
  } catch {
    setMsg(msg, 'Failed to submit review', 'error');
  }
}

// ---------- Cart ----------
async function addToCart(bookId, title) {
  try {
    const res = await fetch(`${API_BASE}/cart`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: SESSION_ID, bookId, quantity: 1 })
    });
    if (!res.ok) throw new Error('Failed');
    showToast(`"${title}" added to cart 🛒`, 'success');
    updateCartBadge();
  } catch {
    showToast('Could not add to cart. Is backend running?', 'error');
  }
}

async function updateCartBadge() {
  try {
    const res = await fetch(`${API_BASE}/cart/count?sessionId=${SESSION_ID}`);
    const data = await res.json();
    document.getElementById('cartBadge').textContent = data.count || 0;
  } catch { /* silent fail */ }
}

async function renderCart() {
  const content = document.getElementById('cartContent');
  content.innerHTML = `<div class="cart-container"><div style="color:var(--text-muted)">Loading cart…</div></div>`;
  try {
    const res = await fetch(`${API_BASE}/cart?sessionId=${SESSION_ID}`);
    const items = await res.json();

    if (!items.length) {
      content.innerHTML = `
        <div class="cart-container">
          <div class="cart-empty">
            <span>🛒</span>
            Your cart is empty.<br/>
            <button class="btn-primary" style="margin-top:1.5rem" onclick="showPage('home')">
              Browse Books
            </button>
          </div>
        </div>`;
      return;
    }

    const subtotal = items.reduce((sum, i) => sum + (i.book?.price || 0) * i.quantity, 0);
    const shipping = subtotal > 0 ? 99.00 : 0;
    const total = subtotal + shipping;

    content.innerHTML = `
      <div class="cart-container">
        <div class="cart-layout">
          <div class="cart-items" id="cartItemsList">
            ${items.map(item => cartItemHTML(item)).join('')}
          </div>
          <div class="cart-summary">
            <h3>Order Summary</h3>
            <div class="summary-row"><span>Subtotal (${items.length} items)</span><span>₹${subtotal.toFixed(2)}</span></div>
            <div class="summary-row"><span>Shipping</span><span>₹${shipping.toFixed(2)}</span></div>
            <div class="summary-row total"><span>Total</span><span>₹${total.toFixed(2)}</span></div>
            <button class="checkout-btn" onclick="doCheckout()">Proceed to Checkout →</button>
          </div>
        </div>
      </div>`;
  } catch {
    content.innerHTML = `<div class="cart-container" style="color:#f87171;padding:2rem">
      Could not load cart. Make sure backend is running.
    </div>`;
  }
}

function cartItemHTML(item) {
  const book = item.book || {};
  const thumb = book.coverUrl
    ? `<img src="${book.coverUrl}" alt="${book.title}" onerror="this.style.display='none'"/>`
    : '📚';

  return `
    <div class="cart-item" id="cart-item-${item.id}">
      <div class="cart-item-thumb">${thumb}</div>
      <div class="cart-item-info">
        <div class="cart-item-title">${book.title || 'Unknown'}</div>
        <div class="cart-item-author">by ${book.author || '—'}</div>
        <div class="cart-item-price">₹${(book.price || 0).toFixed(2)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, ${item.quantity - 1})">−</button>
          <span class="qty-display">${item.quantity}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, ${item.quantity + 1})">+</button>
        </div>
      </div>
      <button class="remove-btn" onclick="removeCartItem(${item.id})">Remove</button>
    </div>`;
}

async function removeCartItem(id) {
  try {
    await fetch(`${API_BASE}/cart/${id}`, { method: 'DELETE' });
    showToast('Item removed from cart', 'info');
    renderCart();
    updateCartBadge();
  } catch { showToast('Failed to remove item', 'error'); }
}

async function changeQty(itemId, newQty) {
  if (newQty < 1) { removeCartItem(itemId); return; }
  // Re-add with new delta — simplest approach: delete + re-add with new qty
  // Here we just remove and re-add to simulate quantity update
  try {
    const getRes = await fetch(`${API_BASE}/cart?sessionId=${SESSION_ID}`);
    const items = await getRes.json();
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    await fetch(`${API_BASE}/cart/${itemId}`, { method: 'DELETE' });
    await fetch(`${API_BASE}/cart`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: SESSION_ID, bookId: item.bookId, quantity: newQty })
    });
    renderCart();
    updateCartBadge();
  } catch { showToast('Failed to update quantity', 'error'); }
}

// ---------- Checkout ----------
async function doCheckout() {
  try {
    const res = await fetch(`${API_BASE}/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: SESSION_ID })
    });
    if (!res.ok) throw new Error('Checkout failed');
    const order = await res.json();
    showConfirmation(order);
    updateCartBadge();
  } catch {
    showToast('Checkout failed. Try again.', 'error');
  }
}

function showConfirmation(order) {
  showPage('confirmation');
  const now = new Date().toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' });
  document.getElementById('confirmationContent').innerHTML = `
    <div class="confirmation-container">
      <div class="confirm-icon">🎉</div>
      <h1 class="confirm-title">Order Confirmed!</h1>
      <p class="confirm-sub">
        Thank you for your purchase! Your books will be processed and delivered soon.
      </p>
      <div class="order-id-box">
        Order placed on ${now}
        <strong>Order #${order.id || Math.floor(Math.random()*100000)}</strong>
      </div>
      <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center">
        <button class="btn-primary" onclick="showPage('home')">Continue Shopping</button>
        <button class="btn-ghost" onclick="showPage('home')">← Back to Home</button>
      </div>
    </div>`;
}

// ---------- Auth ----------
function switchTab(tab) {
  document.getElementById('loginTab').classList.toggle('active', tab === 'login');
  document.getElementById('registerTab').classList.toggle('active', tab === 'register');
  document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
  document.getElementById('registerForm').classList.toggle('hidden', tab !== 'register');
}

async function handleLogin() {
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  const msg = document.getElementById('loginMsg');

  if (!username || !password) { setMsg(msg, 'Please fill all fields', 'error'); return; }

  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (!res.ok) { setMsg(msg, data.error || 'Login failed', 'error'); return; }

    currentUser = data.user;
    localStorage.setItem('bs_user', JSON.stringify(currentUser));
    updateNavbar();
    setMsg(msg, 'Login successful! Redirecting…', 'success');
    setTimeout(() => showPage('home'), 1200);
    showToast(`Welcome back, ${currentUser.username}! 👋`, 'success');
  } catch {
    setMsg(msg, 'Could not reach server', 'error');
  }
}

async function handleRegister() {
  const username = document.getElementById('regUsername').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value.trim();
  const msg = document.getElementById('registerMsg');

  if (!username || !email || !password) { setMsg(msg, 'Please fill all fields', 'error'); return; }

  try {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });
    const data = await res.json();
    if (!res.ok) { setMsg(msg, data.error || 'Registration failed', 'error'); return; }

    setMsg(msg, 'Account created! Please login.', 'success');
    setTimeout(() => switchTab('login'), 1500);
  } catch {
    setMsg(msg, 'Could not reach server', 'error');
  }
}

function setMsg(el, text, type) {
  el.textContent = text;
  el.className = 'auth-msg ' + type;
}

// ---------- Helpers ----------
function escHtml(str) {
  return String(str).replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

// ---------- Profile ----------
function showProfile() {
  showPage('profile');
  const content = document.getElementById('profileContent');
  if (content && currentUser) {
    content.innerHTML = `
      <div class="profile-card">
        <div class="profile-avatar">👤</div>
        <h2 class="profile-name">${escHtml(currentUser.username)}</h2>
        <p class="profile-email">${escHtml(currentUser.email || 'No email provided')}</p>
        <div class="profile-stats">
          <div class="stat"><span>Member Since</span><strong>2026</strong></div>
          <div class="stat"><span>Status</span><strong>Active</strong></div>
        </div>
        <div class="profile-actions">
          <button class="btn-ghost" onclick="showPage('home')">← Back to Shopping</button>
          <button class="btn-primary" onclick="handleLogout()" style="background: linear-gradient(135deg, #ef4444, #f87171); box-shadow: 0 8px 25px rgba(239, 68, 68, 0.4)">Logout</button>
        </div>
      </div>
    `;
  }
}

// ---------- Theme ----------
function initTheme() {
  const savedTheme = localStorage.getItem('bs_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('bs_theme', next);
  updateThemeIcon(next);
}
function updateThemeIcon(theme) {
  const btn = document.getElementById('themeToggleBtn');
  if (btn) btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
}

// ---------- Modern Hero Effects ----------

// Typewriter Effect
const typewriterTexts = ["Favourite Book", "Coding Guides", "Epic Myths", "Design Secrets"];
let textIdx = 0;
let charIdx = 0;
let isDeleting = false;

function typeEffect() {
  const target = document.getElementById('typewriterText');
  if (!target) return;
  
  const fullText = typewriterTexts[textIdx];
  if (isDeleting) {
    target.textContent = fullText.substring(0, charIdx--);
  } else {
    target.textContent = fullText.substring(0, charIdx++);
  }
  
  let speed = isDeleting ? 50 : 150;
  
  if (!isDeleting && charIdx === fullText.length + 1) {
    isDeleting = true;
    speed = 2000; // pause at end
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    textIdx = (textIdx + 1) % typewriterTexts.length;
    speed = 500;
  }
  
  setTimeout(typeEffect, speed);
}

// Bokeh Particles
function initParticles() {
  const container = document.getElementById('particles-container');
  if (!container) return;
  
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'bokeh';
    const size = Math.random() * 20 + 5;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${Math.random() * 10 + 10}s`;
    p.style.animationDelay = `${Math.random() * 10}s`;
    p.style.background = Math.random() > 0.5 ? 'var(--mint)' : 'var(--coral)';
    container.appendChild(p);
  }
}

// Scroll Reveal
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -50px 0px' });
  
  // Observe sections
  document.querySelectorAll('.section').forEach(el => {
    // Initial state via CSS class or inline style
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
    observer.observe(el);
  });
}

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderCategories();
  loadBooks();
  updateCartBadge();
  updateNavbar();
  
  // New Modern Effects
  initParticles();
  typeEffect();
  initScrollReveal();
});
