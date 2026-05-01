/* ===== PRODUCT DATA ===== */
const bestSellers = [
  { id:1, name:"Velvet Matte Lipstick — Rose Petal", img:"images/lipstick.png", price:599, oldPrice:899, discount:33, rating:4.8, reviews:1240, category:"lips" },
  { id:2, name:"Flawless Finish Liquid Foundation", img:"images/foundation.png", price:1299, oldPrice:1799, discount:28, rating:4.7, reviews:890, category:"face" },
  { id:3, name:"Intense Black Kajal — 24Hr Stay", img:"images/kajal.png", price:349, oldPrice:499, discount:30, rating:4.9, reviews:2100, category:"eyes" },
  { id:4, name:"Silk Glow Blush Compact — Peach", img:"images/blush.png", price:799, oldPrice:1099, discount:27, rating:4.6, reviews:670, category:"face" },
  { id:5, name:"Luxe Eau De Parfum — Bloom", img:"images/perfume.png", price:2499, oldPrice:3499, discount:29, rating:4.9, reviews:520, category:"fragrance" },
  { id:6, name:"Pro Brush Set — Rose Gold Edition", img:"images/brushes.png", price:1599, oldPrice:2299, discount:30, rating:4.8, reviews:430, category:"tools" },
  { id:7, name:"Shimmer Eyeshadow Palette — Nude", img:"images/eyeshadow.png", price:999, oldPrice:1499, discount:33, rating:4.7, reviews:780, category:"eyes" },
  { id:8, name:"Volume Drama Mascara — Jet Black", img:"images/mascara.png", price:499, oldPrice:699, discount:29, rating:4.6, reviews:1560, category:"eyes" },
  { id:21, name:"Matte Lip Paint - Ruby", img:"images/lipstick.png", price:649, oldPrice:899, discount:28, rating:4.7, reviews:500, category:"lips" },
  { id:22, name:"Glow Illuminator", img:"images/foundation.png", price:1099, oldPrice:1499, discount:26, rating:4.6, reviews:320, category:"face" },
  { id:23, name:"Precision Liquid Eyeliner", img:"images/kajal.png", price:499, oldPrice:699, discount:28, rating:4.8, reviews:900, category:"eyes" },
  { id:24, name:"Rose Gold Highlighter", img:"images/blush.png", price:899, oldPrice:1199, discount:25, rating:4.9, reviews:410, category:"face" },
  { id:25, name:"Vanilla Woods Eau De Parfum", img:"images/perfume.png", price:1999, oldPrice:2599, discount:23, rating:4.7, reviews:300, category:"fragrance" },
  { id:26, name:"Beauty Sponge Blender", img:"images/brushes.png", price:299, oldPrice:499, discount:40, rating:4.5, reviews:850, category:"tools" },
];
const newLaunches = [
  { id:9, name:"Dewy Glass Skin Primer", img:"images/foundation.png", price:899, oldPrice:1199, discount:25, rating:4.5, reviews:120, badge:"NEW", category:"skincare" },
  { id:10, name:"Lip Oil Gloss — Cherry Bomb", img:"images/lipstick.png", price:449, oldPrice:649, discount:31, rating:4.8, reviews:85, badge:"NEW", category:"lips" },
  { id:11, name:"Cloud Blush Stick — Sunset", img:"images/blush.png", price:699, oldPrice:999, discount:30, rating:4.7, reviews:64, badge:"NEW", category:"face" },
  { id:12, name:"Brow Sculpt Pencil — Dark Brown", img:"images/kajal.png", price:399, oldPrice:549, discount:27, rating:4.6, reviews:92, badge:"NEW", category:"eyes" },
  { id:13, name:"Satin Finish Setting Spray", img:"images/perfume.png", price:749, oldPrice:999, discount:25, rating:4.5, reviews:48, badge:"NEW", category:"skincare" },
  { id:14, name:"Contour & Highlight Duo Palette", img:"images/eyeshadow.png", price:1199, oldPrice:1599, discount:25, rating:4.8, reviews:73, badge:"NEW", category:"face" },
  { id:15, name:"Mini Kabuki Brush — Travel Size", img:"images/brushes.png", price:399, oldPrice:599, discount:33, rating:4.4, reviews:110, badge:"NEW", category:"tools" },
  { id:16, name:"Waterproof Gel Eyeliner — Onyx", img:"images/mascara.png", price:549, oldPrice:799, discount:31, rating:4.7, reviews:56, badge:"NEW", category:"eyes" },
  { id:17, name:"Hydrating Rose Face Mist", img:"images/perfume.png", price:549, oldPrice:799, discount:31, rating:4.6, reviews:34, badge:"NEW", category:"skincare" },
  { id:18, name:"Matte Liquid Lipstick — Crimson", img:"images/lipstick.png", price:499, oldPrice:749, discount:33, rating:4.7, reviews:45, badge:"NEW", category:"lips" },
  { id:19, name:"Silk Foundation Stick — Medium", img:"images/foundation.png", price:999, oldPrice:1399, discount:29, rating:4.5, reviews:28, badge:"NEW", category:"face" },
  { id:20, name:"Lash Curling Mascara — Dramatic", img:"images/mascara.png", price:599, oldPrice:899, discount:33, rating:4.8, reviews:67, badge:"NEW", category:"eyes" },
  { id:27, name:"Matte Fix Setting Powder", img:"https://images.unsplash.com/photo-1590156546946-ce55a12a6a1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", price:549, oldPrice:799, discount:31, rating:4.7, reviews:215, badge:"NEW", category:"face" },
  { id:28, name:"Plumping Lip Gloss - Clear", img:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", price:399, oldPrice:599, discount:33, rating:4.6, reviews:180, badge:"NEW", category:"lips" },
  { id:29, name:"Liquid Blush Drops - Coral", img:"https://images.unsplash.com/photo-1599305090598-fe179d501227?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", price:649, oldPrice:899, discount:27, rating:4.8, reviews:310, badge:"NEW", category:"face" },
  { id:34, name:"Vitamin C Brightening Serum", img:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", price:1299, oldPrice:1599, discount:18, rating:4.9, reviews:420, badge:"NEW", category:"skincare" },
  { id:35, name:"Hydrating Night Cream", img:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", price:899, oldPrice:1199, discount:25, rating:4.7, reviews:340, badge:"NEW", category:"skincare" },
  { id:36, name:"Purifying Clay Mask", img:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", price:599, oldPrice:799, discount:25, rating:4.6, reviews:210, badge:"NEW", category:"skincare" },
  { id:37, name:"AHA/BHA Exfoliating Toner", img:"https://images.unsplash.com/photo-1615397323861-11d2729a9992?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", price:749, oldPrice:999, discount:25, rating:4.8, reviews:150, badge:"NEW", category:"skincare" },
  { id:38, name:"Daily SPF 50 Sunscreen", img:"https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", price:499, oldPrice:699, discount:28, rating:4.9, reviews:500, badge:"NEW", category:"skincare" },
];

const comingSoon = [
  { id:30, name:"Holographic Lip Topper", img:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", price:499, badge:"SOON", category:"lips" },
  { id:31, name:"Pro Baking Powder", img:"https://images.unsplash.com/photo-1590156546946-ce55a12a6a1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", price:899, badge:"SOON", category:"face" },
  { id:32, name:"Neon Eyeliner Collection", img:"https://images.unsplash.com/photo-1625014618427-fbc980b974f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", price:699, badge:"SOON", category:"eyes" },
  { id:33, name:"Liquid Chrome Highlighter", img:"https://images.unsplash.com/photo-1599305090598-fe179d501227?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", price:1099, badge:"SOON", category:"face" },
];

const allProducts = [...bestSellers, ...newLaunches];

/* ===== CART & WISHLIST STATE ===== */
let cart = []; // { product, qty }
let wishlist = []; // product objects
const wishlistState = {};

function getCartCount() { return cart.reduce((sum, item) => sum + item.qty, 0); }
function getCartTotal() { return cart.reduce((sum, item) => sum + item.product.price * item.qty, 0); }

/* ===== RENDER PRODUCT CARD ===== */
function createProductCard(p) {
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '');
  return `
    <div class="product-card reveal" data-id="${p.id}" data-category="${p.category}">
      <div class="product-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <span class="product-badge">${p.badge || `-${p.discount}%`}</span>
        <button class="product-wishlist ${wishlistState[p.id]?'active':''}" data-id="${p.id}" aria-label="Wishlist">
          <i class="${wishlistState[p.id]?'fas':'far'} fa-heart"></i>
        </button>
      </div>
      <div class="product-info">
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">${stars} <span>(${p.reviews.toLocaleString()})</span></div>
        <div class="product-price">
          <span class="price-current">₹${p.price.toLocaleString()}</span>
          <span class="price-old">₹${p.oldPrice.toLocaleString()}</span>
        </div>
        <button class="btn btn-primary add-to-cart" data-id="${p.id}">
          <i class="fas fa-shopping-bag"></i> Add to Cart
        </button>
      </div>
    </div>`;
}

function createComingSoonCard(p) {
  return `
    <div class="product-card reveal" data-category="${p.category}">
      <div class="product-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <span class="product-badge" style="background:#333;">${p.badge}</span>
      </div>
      <div class="product-info">
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price">
          <span class="price-current">Expected ₹${p.price.toLocaleString()}</span>
        </div>
        <button class="btn btn-outline notify-btn">
          <i class="far fa-bell"></i> Notify Me
        </button>
      </div>
    </div>`;
}

/* ===== INIT PRODUCTS ===== */
function initProducts() {
  document.getElementById('product-grid').innerHTML = bestSellers.map(createProductCard).join('');
  document.getElementById('launch-slider').innerHTML = newLaunches.map(createProductCard).join('');
  
  const comingSoonGrid = document.getElementById('coming-soon-grid');
  if (comingSoonGrid) {
    comingSoonGrid.innerHTML = comingSoon.map(createComingSoonCard).join('');
  }

  updateCategoryCounts();
  attachProductEvents();
}

function updateCategoryCounts() {
  const els = {
    lipsticks: document.getElementById('count-lipsticks'),
    foundation: document.getElementById('count-foundation'),
    kajal: document.getElementById('count-kajal'),
    blush: document.getElementById('count-blush'),
    perfume: document.getElementById('count-perfume'),
    brushes: document.getElementById('count-brushes'),
  };
  
  if(els.lipsticks) els.lipsticks.textContent = allProducts.filter(p => p.category === 'lips').length + ' Products';
  if(els.foundation) els.foundation.textContent = allProducts.filter(p => p.category === 'face' && !p.name.toLowerCase().includes('blush') && !p.name.toLowerCase().includes('highlighter')).length + ' Products';
  if(els.kajal) els.kajal.textContent = allProducts.filter(p => p.category === 'eyes').length + ' Products';
  if(els.blush) els.blush.textContent = allProducts.filter(p => p.category === 'face' && (p.name.toLowerCase().includes('blush') || p.name.toLowerCase().includes('highlighter'))).length + ' Products';
  if(els.perfume) els.perfume.textContent = allProducts.filter(p => p.category === 'fragrance').length + ' Products';
  if(els.brushes) els.brushes.textContent = allProducts.filter(p => p.category === 'tools').length + ' Products';
}

/* ===== PRODUCT EVENTS ===== */
function attachProductEvents() {
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      addToCart(id);
      btn.innerHTML = '<i class="fas fa-check"></i> Added!';
      btn.style.background = '#2ecc71';
      setTimeout(() => { btn.innerHTML = '<i class="fas fa-shopping-bag"></i> Add to Cart'; btn.style.background = ''; }, 1500);
    });
  });
  document.querySelectorAll('.product-wishlist').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      toggleWishlist(id);
      // Update button UI
      if (wishlistState[id]) { btn.classList.add('active'); btn.innerHTML = '<i class="fas fa-heart"></i>'; }
      else { btn.classList.remove('active'); btn.innerHTML = '<i class="far fa-heart"></i>'; }
    });
  });
  document.querySelectorAll('.notify-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.innerHTML = '<i class="fas fa-check"></i> Notified!';
      btn.style.background = '#2ecc71';
      btn.style.color = '#fff';
      btn.style.borderColor = '#2ecc71';
    });
  });

  // Click on product card to open modal
  document.querySelectorAll('.product-card[data-id]').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.id);
      openProductModal(id);
    });
  });
}

/* ===== PRODUCT MODAL ===== */
function openProductModal(id) {
  const product = allProducts.find(p => p.id === id);
  if (!product) return;
  
  const modal = document.getElementById('product-modal');
  const overlay = document.getElementById('sidebar-overlay');
  
  document.getElementById('modal-img').src = product.img;
  document.getElementById('modal-name').textContent = product.name;
  document.getElementById('modal-rating').innerHTML = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 >= 0.5 ? '½' : '') + ` <span>(${product.reviews.toLocaleString()} reviews)</span>`;
  document.getElementById('modal-price').textContent = `₹${product.price.toLocaleString()}`;
  document.getElementById('modal-old-price').textContent = `₹${product.oldPrice.toLocaleString()}`;
  document.getElementById('modal-desc').textContent = `Experience the luxury of our ${product.name}. Carefully formulated to provide a stunning finish, long-lasting wear, and premium quality. Elevate your beauty routine today!`;
  
  const addBtn = document.getElementById('modal-add-cart');
  addBtn.onclick = () => {
    addToCart(product.id);
    addBtn.innerHTML = '<i class="fas fa-check"></i> Added to Cart!';
    addBtn.style.background = '#2ecc71';
    setTimeout(() => { addBtn.innerHTML = '<i class="fas fa-shopping-bag"></i> Add to Cart'; addBtn.style.background = ''; }, 1500);
  };
  
  modal.classList.add('open');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  document.getElementById('product-modal').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
  // Wait for elements to exist before attaching event listeners
  const closeBtn = document.getElementById('modal-close');
  if (closeBtn) closeBtn.addEventListener('click', closeProductModal);
  
  const overlay = document.getElementById('sidebar-overlay');
  if (overlay) overlay.addEventListener('click', closeProductModal);
});

/* ===== CART LOGIC ===== */
function addToCart(productId) {
  const existing = cart.find(item => item.product.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    const product = allProducts.find(p => p.id === productId);
    if (product) cart.push({ product, qty: 1 });
  }
  updateCartBadge();
  showCartPopup();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.product.id !== productId);
  updateCartBadge();
  renderCartSidebar();
}

function updateCartQty(productId, delta) {
  const item = cart.find(item => item.product.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(productId); return; }
  updateCartBadge();
  renderCartSidebar();
}

function updateCartBadge() {
  document.getElementById('cart-count').textContent = getCartCount();
}

/* ===== WISHLIST LOGIC ===== */
function toggleWishlist(productId) {
  wishlistState[productId] = !wishlistState[productId];
  if (wishlistState[productId]) {
    const product = allProducts.find(p => p.id === productId);
    if (product && !wishlist.find(w => w.id === productId)) wishlist.push(product);
  } else {
    wishlist = wishlist.filter(w => w.id !== productId);
  }
  updateWishlistBadge();
}

function removeFromWishlist(productId) {
  wishlistState[productId] = false;
  wishlist = wishlist.filter(w => w.id !== productId);
  updateWishlistBadge();
  renderWishlistSidebar();
  // Update heart buttons on page
  document.querySelectorAll(`.product-wishlist[data-id="${productId}"]`).forEach(btn => {
    btn.classList.remove('active');
    btn.innerHTML = '<i class="far fa-heart"></i>';
  });
}

function updateWishlistBadge() {
  document.getElementById('wishlist-count').textContent = wishlist.length;
}

/* ===== CART SIDEBAR ===== */
function openCartSidebar() {
  renderCartSidebar();
  document.getElementById('cart-sidebar').classList.add('open');
  document.getElementById('sidebar-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function renderCartSidebar() {
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total-amount');
  const countEl = document.getElementById('cart-sidebar-count');

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="sidebar-empty">
        <i class="fas fa-shopping-bag"></i>
        <h3>Your cart is empty</h3>
        <p>Add some beautiful products to get started!</p>
      </div>`;
    totalEl.textContent = '₹0';
    countEl.textContent = '0 items';
    return;
  }

  countEl.textContent = `${getCartCount()} item${getCartCount() > 1 ? 's' : ''}`;
  container.innerHTML = cart.map(item => `
    <div class="sidebar-item" data-id="${item.product.id}">
      <div class="sidebar-item-img">
        <img src="${item.product.img}" alt="${item.product.name}">
      </div>
      <div class="sidebar-item-info">
        <h4>${item.product.name}</h4>
        <div class="sidebar-item-price">₹${item.product.price.toLocaleString()}</div>
        <div class="sidebar-item-qty">
          <button class="qty-btn qty-minus" data-id="${item.product.id}">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn qty-plus" data-id="${item.product.id}">+</button>
        </div>
      </div>
      <button class="sidebar-item-remove" data-id="${item.product.id}" aria-label="Remove">
        <i class="fas fa-trash-alt"></i>
      </button>
    </div>
  `).join('');

  totalEl.textContent = `₹${getCartTotal().toLocaleString()}`;

  // Attach events
  container.querySelectorAll('.qty-minus').forEach(btn => {
    btn.addEventListener('click', () => updateCartQty(parseInt(btn.dataset.id), -1));
  });
  container.querySelectorAll('.qty-plus').forEach(btn => {
    btn.addEventListener('click', () => updateCartQty(parseInt(btn.dataset.id), 1));
  });
  container.querySelectorAll('.sidebar-item-remove').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.id)));
  });
}

/* ===== WISHLIST SIDEBAR ===== */
function openWishlistSidebar() {
  renderWishlistSidebar();
  document.getElementById('wishlist-sidebar').classList.add('open');
  document.getElementById('sidebar-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeWishlistSidebar() {
  document.getElementById('wishlist-sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function renderWishlistSidebar() {
  const container = document.getElementById('wishlist-items');
  const countEl = document.getElementById('wishlist-sidebar-count');

  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="sidebar-empty">
        <i class="far fa-heart"></i>
        <h3>Your wishlist is empty</h3>
        <p>Save your favourite products here!</p>
      </div>`;
    countEl.textContent = '0 items';
    return;
  }

  countEl.textContent = `${wishlist.length} item${wishlist.length > 1 ? 's' : ''}`;
  container.innerHTML = wishlist.map(p => `
    <div class="sidebar-item" data-id="${p.id}">
      <div class="sidebar-item-img">
        <img src="${p.img}" alt="${p.name}">
      </div>
      <div class="sidebar-item-info">
        <h4>${p.name}</h4>
        <div class="sidebar-item-price">₹${p.price.toLocaleString()}</div>
        <button class="btn btn-primary sidebar-add-cart" data-id="${p.id}">
          <i class="fas fa-shopping-bag"></i> Add to Cart
        </button>
      </div>
      <button class="sidebar-item-remove" data-id="${p.id}" aria-label="Remove">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `).join('');

  // Attach events
  container.querySelectorAll('.sidebar-add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(parseInt(btn.dataset.id));
      btn.innerHTML = '<i class="fas fa-check"></i> Added!';
      btn.style.background = '#2ecc71';
      setTimeout(() => { btn.innerHTML = '<i class="fas fa-shopping-bag"></i> Add to Cart'; btn.style.background = ''; }, 1500);
    });
  });
  container.querySelectorAll('.sidebar-item-remove').forEach(btn => {
    btn.addEventListener('click', () => removeFromWishlist(parseInt(btn.dataset.id)));
  });
}

/* ===== SIDEBAR EVENTS ===== */
function initSidebars() {
  document.getElementById('cart-btn').addEventListener('click', openCartSidebar);
  document.getElementById('wishlist-btn').addEventListener('click', openWishlistSidebar);
  document.getElementById('cart-sidebar-close').addEventListener('click', closeCartSidebar);
  document.getElementById('wishlist-sidebar-close').addEventListener('click', closeWishlistSidebar);
  document.getElementById('sidebar-overlay').addEventListener('click', () => {
    closeCartSidebar();
    closeWishlistSidebar();
  });
}

/* ===== CATEGORY FILTERING ===== */
const categoryMap = {
  'Lips': ['lips'],
  'Eyes': ['eyes'],
  'Face': ['face'],
  'Skincare': ['skincare'],
  'Fragrance': ['fragrance'],
  'Tools': ['tools'],
};

let activeFilter = null;

function initCategoryFilter() {
  // Nav link filtering
  document.querySelectorAll('.nav-link[data-filter]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const filter = link.dataset.filter;
      applyFilter(filter);
      // Scroll to best sellers
      document.getElementById('best-sellers').scrollIntoView({ behavior: 'smooth' });
      // Close mobile menu
      document.getElementById('hamburger-btn').classList.remove('active');
      document.getElementById('nav-menu').classList.remove('open');
    });
  });

  // Category cards filtering
  document.querySelectorAll('.category-card[data-category]').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.dataset.category;
      // Map category card data-category to filter
      const catToFilter = {
        'lipsticks': 'Lips',
        'foundation': 'Face',
        'kajal': 'Eyes',
        'blush': 'Face',
        'perfume': 'Fragrance',
        'brushes': 'Tools',
      };
      const filter = catToFilter[cat] || 'all';
      applyFilter(filter);
      document.getElementById('best-sellers').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Show All button
  document.getElementById('filter-show-all').addEventListener('click', () => {
    applyFilter('all');
  });
}

function applyFilter(filter) {
  const grid = document.getElementById('product-grid');
  const showAllBtn = document.getElementById('filter-show-all');
  const activeLabel = document.getElementById('filter-active-label');

  if (filter === 'all' || !filter) {
    activeFilter = null;
    grid.innerHTML = bestSellers.map(createProductCard).join('');
    showAllBtn.style.display = 'none';
    activeLabel.style.display = 'none';
  } else {
    activeFilter = filter;
    const cats = categoryMap[filter] || [];
    const filtered = allProducts.filter(p => cats.includes(p.category));

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="filter-empty"><i class="fas fa-search"></i><h3>No products found</h3><p>Try a different category</p></div>`;
    } else {
      grid.innerHTML = filtered.map(createProductCard).join('');
    }

    showAllBtn.style.display = 'inline-flex';
    activeLabel.style.display = 'inline-flex';
    activeLabel.textContent = filter;
  }

  attachProductEvents();
  // Re-trigger reveal
  setTimeout(() => {
    document.querySelectorAll('.product-card.reveal:not(.revealed)').forEach(el => el.classList.add('revealed'));
  }, 50);

  // Update active nav
  document.querySelectorAll('.nav-link[data-filter]').forEach(l => l.classList.remove('active'));
  if (filter && filter !== 'all') {
    const activeLink = document.querySelector(`.nav-link[data-filter="${filter}"]`);
    if (activeLink) activeLink.classList.add('active');
  } else {
    const homeLink = document.querySelector('.nav-link[href="#hero"]');
    if (homeLink) homeLink.classList.add('active');
  }
}

/* ===== CART POPUP ===== */
function showCartPopup() {
  const popup = document.getElementById('cart-popup');
  popup.classList.add('show');
  setTimeout(() => popup.classList.remove('show'), 2000);
}

/* ===== ANNOUNCEMENT SLIDER ===== */
function initAnnouncementSlider() {
  const items = document.querySelectorAll('.announcement-item');
  let idx = 0;
  setInterval(() => {
    items[idx].classList.remove('active');
    idx = (idx + 1) % items.length;
    items[idx].classList.add('active');
  }, 3000);
}

/* ===== HERO SLIDER ===== */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dotsContainer = document.getElementById('hero-dots');
  slides.forEach((_, i) => { const d = document.createElement('span'); d.className = `dot${i===0?' active':''}`; d.addEventListener('click', () => goToHeroSlide(i)); dotsContainer.appendChild(d); });
  let current = 0;
  function goToHeroSlide(n) {
    slides[current].classList.remove('active');
    dotsContainer.children[current].classList.remove('active');
    current = n;
    slides[current].classList.add('active');
    dotsContainer.children[current].classList.add('active');
  }
  setInterval(() => goToHeroSlide((current + 1) % slides.length), 5000);
}

/* ===== COUNTDOWN TIMER ===== */
function initCountdown() {
  const end = new Date(); end.setHours(end.getHours() + 8, end.getMinutes() + 45, end.getSeconds() + 30);
  function update() {
    const diff = Math.max(0, end - new Date());
    const h = Math.floor(diff/3600000), m = Math.floor((diff%3600000)/60000), s = Math.floor((diff%60000)/1000);
    document.getElementById('cd-hours').textContent = String(h).padStart(2,'0');
    document.getElementById('cd-minutes').textContent = String(m).padStart(2,'0');
    document.getElementById('cd-seconds').textContent = String(s).padStart(2,'0');
  }
  update(); setInterval(update, 1000);
}

/* ===== STICKY NAVBAR ===== */
function initStickyNav() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => { nav.classList.toggle('scrolled', window.scrollY > 50); });
}

/* ===== HAMBURGER MENU ===== */
function initHamburger() {
  const btn = document.getElementById('hamburger-btn'), menu = document.getElementById('nav-menu');
  btn.addEventListener('click', () => { btn.classList.toggle('active'); menu.classList.toggle('open'); });
  menu.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => { btn.classList.remove('active'); menu.classList.remove('open'); }));
}

/* ===== LAUNCH SLIDER ARROWS ===== */
function initLaunchSlider() {
  const slider = document.getElementById('launch-slider');
  document.getElementById('launch-prev').addEventListener('click', () => slider.scrollBy({ left: -310, behavior: 'smooth' }));
  document.getElementById('launch-next').addEventListener('click', () => slider.scrollBy({ left: 310, behavior: 'smooth' }));
}

/* ===== TESTIMONIAL SLIDER ===== */
function initTestimonialSlider() {
  const track = document.getElementById('testimonial-track');
  const cards = track.querySelectorAll('.testimonial-card');
  const dotsContainer = document.getElementById('testimonial-dots');
  let perView = window.innerWidth >= 768 ? 3 : 1;
  const total = Math.ceil(cards.length / perView);
  let current = 0;
  for (let i = 0; i < total; i++) { const d = document.createElement('span'); d.className = `dot${i===0?' active':''}`; d.addEventListener('click', () => goTo(i)); dotsContainer.appendChild(d); }
  function goTo(n) {
    dotsContainer.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
    current = n;
    dotsContainer.children[current].classList.add('active');
    const offset = current * (100 / perView) * perView;
    track.style.transform = `translateX(-${offset}%)`;
  }
  setInterval(() => goTo((current + 1) % total), 4000);
  window.addEventListener('resize', () => {
    const newPV = window.innerWidth >= 768 ? 3 : 1;
    if (newPV !== perView) { perView = newPV; dotsContainer.innerHTML = ''; const newTotal = Math.ceil(cards.length / perView); for (let i = 0; i < newTotal; i++) { const d = document.createElement('span'); d.className = `dot${i===0?' active':''}`; d.addEventListener('click', () => goTo(i)); dotsContainer.appendChild(d); } goTo(0); }
  });
}

/* ===== SCROLL REVEAL ===== */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) { setTimeout(() => entry.target.classList.add('revealed'), i * 80); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal, .reveal-fade').forEach(el => observer.observe(el));
}

/* ===== BACK TO TOP ===== */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 500));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ===== NEWSLETTER ===== */
function initNewsletter() {
  document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsletter-email');
    const btn = document.getElementById('subscribe-btn');
    btn.textContent = '✓ Subscribed!';
    btn.style.background = '#2ecc71';
    btn.style.color = '#fff';
    input.value = '';
    setTimeout(() => { btn.textContent = 'Subscribe'; btn.style.background = ''; btn.style.color = ''; }, 3000);
  });
}

/* ===== ACTIVE NAV LINK ===== */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    if (activeFilter) return; // Don't override filter active state
    const scrollY = window.scrollY + 120;
    sections.forEach(sec => {
      const top = sec.offsetTop, height = sec.offsetHeight, id = sec.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) link.classList.toggle('active', scrollY >= top && scrollY < top + height);
    });
  });
}

/* ===== SEARCH FUNCTIONALITY ===== */
function initSearch() {
  const input = document.getElementById('search-input');
  const btn = document.getElementById('search-btn');

  function doSearch() {
    const query = input.value.trim().toLowerCase();
    if (!query) { applyFilter('all'); return; }

    const grid = document.getElementById('product-grid');
    const filtered = allProducts.filter(p =>
      p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
    );

    const showAllBtn = document.getElementById('filter-show-all');
    const activeLabel = document.getElementById('filter-active-label');

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="filter-empty"><i class="fas fa-search"></i><h3>No results for "${query}"</h3><p>Try a different search term</p></div>`;
    } else {
      grid.innerHTML = filtered.map(createProductCard).join('');
    }

    showAllBtn.style.display = 'inline-flex';
    activeLabel.style.display = 'inline-flex';
    activeLabel.textContent = `"${query}"`;

    attachProductEvents();
    document.getElementById('best-sellers').scrollIntoView({ behavior: 'smooth' });

    setTimeout(() => {
      document.querySelectorAll('.product-card.reveal:not(.revealed)').forEach(el => el.classList.add('revealed'));
    }, 50);
  }

  btn.addEventListener('click', doSearch);
  input.addEventListener('keypress', (e) => { if (e.key === 'Enter') { e.preventDefault(); doSearch(); } });
}

/* ===== INIT ALL ===== */
document.addEventListener('DOMContentLoaded', () => {
  initProducts();
  initSidebars();
  initCategoryFilter();
  initSearch();
  initAnnouncementSlider();
  initHeroSlider();
  initCountdown();
  initStickyNav();
  initHamburger();
  initLaunchSlider();
  initTestimonialSlider();
  initBackToTop();
  initNewsletter();
  initActiveNav();
  setTimeout(initReveal, 100);
});
