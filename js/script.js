/* =========================================================
   TECH ZONE — Main JavaScript Application (Vanilla JS)
   Easy-to-edit product catalog, filters, cart, modals & forms
   ========================================================= */

(() => {
  'use strict';

  /* ---------- 1. EASY-TO-EDIT PRODUCT CATALOG (PKR DEMO PRICES) ---------- */
  const PRODUCTS = [
    {
      id: 'tz-tab-s10-ultra',
      name: 'Samsung Galaxy Tab S10 Ultra',
      brand: 'Samsung',
      category: 'Flagship',
      price: 285000,
      oldPrice: 315000,
      rating: 4.9,
      reviews: 142,
      popularity: 99,
      badge: 'Best Seller',
      featured: true,
      bestSeller: true,
      newArrival: true,
      stock: 'In Stock (12 units)',
      colors: ['Moonstone Gray', 'Platinum Silver'],
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85',
      shortDesc: '14.6" Dynamic AMOLED 2X display, IP68 durability, and included S Pen for pro creators.',
      specs: {
        Display: '14.6" Dynamic AMOLED 2X, 120Hz',
        Processor: 'Dimensity 9300+ Flagship Octa-Core',
        Memory: '12GB RAM / 256GB Storage',
        Battery: '11,200 mAh with 45W Fast Charge',
        Extras: 'S Pen Included, IP68 Water Resistant'
      }
    },
    {
      id: 'tz-ipad-pro-13',
      name: 'Apple iPad Pro 13',
      brand: 'Apple',
      category: 'Flagship',
      price: 395000,
      oldPrice: 425000,
      rating: 5.0,
      reviews: 218,
      popularity: 100,
      badge: 'Pro Choice',
      featured: true,
      bestSeller: true,
      newArrival: false,
      stock: 'In Stock (8 units)',
      colors: ['Space Black', 'Silver'],
      image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=900&q=85',
      shortDesc: 'Ultra-thin OLED powerhouse with Apple M4 chip for studio-level design and video editing.',
      specs: {
        Display: '13.0" Ultra Retina XDR Tandem OLED',
        Processor: 'Apple M4 Chip (9-Core CPU)',
        Memory: '16GB RAM / 256GB Storage',
        Battery: 'Up to 10 Hours All-Day Use',
        Extras: 'Face ID, Thunderbolt / USB 4'
      }
    },
    {
      id: 'tz-xiaomi-pad-7-pro',
      name: 'Xiaomi Pad 7 Pro',
      brand: 'Xiaomi',
      category: 'Performance',
      price: 145000,
      oldPrice: 162000,
      rating: 4.8,
      reviews: 96,
      popularity: 92,
      badge: 'New Arrival',
      featured: true,
      bestSeller: false,
      newArrival: true,
      stock: 'In Stock (18 units)',
      colors: ['Graphite Gray', 'Mountain Blue', 'Sage Green'],
      image: 'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=900&q=85',
      shortDesc: '3.2K 144Hz crystal-clear display paired with Snapdragon power and quad Dolby speakers.',
      specs: {
        Display: '11.2" 3.2K IPS LCD, 144Hz',
        Processor: 'Snapdragon 8s Gen 3',
        Memory: '12GB RAM / 256GB Storage',
        Battery: '8,850 mAh with 67W HyperCharge',
        Extras: 'Quad Speakers, Dolby Atmos'
      }
    },
    {
      id: 'tz-lenovo-tab-p12',
      name: 'Lenovo Tab P12',
      brand: 'Lenovo',
      category: 'Productivity',
      price: 115000,
      oldPrice: 129000,
      rating: 4.6,
      reviews: 74,
      popularity: 84,
      badge: 'Value Pick',
      featured: false,
      bestSeller: false,
      newArrival: false,
      stock: 'In Stock (15 units)',
      colors: ['Storm Grey', 'Oat'],
      image: 'https://images.unsplash.com/photo-1587033411391-5d9e51cce126?auto=format&fit=crop&w=900&q=85',
      shortDesc: 'Expansive 12.7" 3K screen with JBL quad speakers built for students and multitasking.',
      specs: {
        Display: '12.7" 3K LTPS Display, 60Hz',
        Processor: 'MediaTek Dimensity 7050',
        Memory: '8GB RAM / 256GB Storage',
        Battery: '10,200 mAh All-Day Battery',
        Extras: 'JBL Quad Speakers, Fingerprint Reader'
      }
    },
    {
      id: 'tz-samsung-s9-fe',
      name: 'Samsung Galaxy Tab S9 FE',
      brand: 'Samsung',
      category: 'Productivity',
      price: 135000,
      oldPrice: 149000,
      rating: 4.7,
      reviews: 129,
      popularity: 90,
      badge: 'Fan Favorite',
      featured: true,
      bestSeller: true,
      newArrival: false,
      stock: 'In Stock (20 units)',
      colors: ['Mint', 'Gray', 'Lavender'],
      image: 'https://images.unsplash.com/photo-1623126908029-58cb08a2b272?auto=format&fit=crop&w=900&q=85',
      shortDesc: 'IP68 water-resistant everyday creator tablet with S Pen included right in the box.',
      specs: {
        Display: '10.9" WUXGA+ LCD, 90Hz',
        Processor: 'Exynos 1380 Octa-Core',
        Memory: '6GB RAM / 128GB Storage',
        Battery: '8,000 mAh with 45W Charging',
        Extras: 'S Pen Included, IP68 Rated'
      }
    },
    {
      id: 'tz-redmi-pad-pro',
      name: 'Redmi Pad Pro',
      brand: 'Xiaomi',
      category: 'Budget',
      price: 85000,
      oldPrice: 96000,
      rating: 4.6,
      reviews: 164,
      popularity: 88,
      badge: 'Hot Deal',
      featured: false,
      bestSeller: true,
      newArrival: false,
      stock: 'In Stock (26 units)',
      colors: ['Graphite Gray', 'Mist Blue', 'Mint Green'],
      image: 'https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?auto=format&fit=crop&w=900&q=85',
      shortDesc: 'Big 12.1" 2.5K 120Hz entertainment tablet with massive 10,000mAh battery.',
      specs: {
        Display: '12.1" 2.5K LCD, 120Hz',
        Processor: 'Snapdragon 7s Gen 2',
        Memory: '8GB RAM / 128GB Storage',
        Battery: '10,000 mAh with 33W Fast Charge',
        Extras: 'Dolby Vision & Dolby Atmos'
      }
    },
    {
      id: 'tz-ipad-air',
      name: 'Apple iPad Air',
      brand: 'Apple',
      category: 'Performance',
      price: 225000,
      oldPrice: 245000,
      rating: 4.9,
      reviews: 187,
      popularity: 95,
      badge: 'Popular',
      featured: false,
      bestSeller: false,
      newArrival: true,
      stock: 'In Stock (14 units)',
      colors: ['Space Gray', 'Blue', 'Starlight', 'Purple'],
      image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=900&q=85',
      shortDesc: 'Featherlight performance powered by Apple M2 with Liquid Retina P3 wide color display.',
      specs: {
        Display: '11.0" Liquid Retina Display',
        Processor: 'Apple M2 Chip',
        Memory: '8GB RAM / 128GB Storage',
        Battery: 'Up to 10 Hours Web/Video',
        Extras: 'Touch ID, Apple Pencil Pro Ready'
      }
    },
    {
      id: 'tz-oneplus-pad-2',
      name: 'OnePlus Pad 2',
      brand: 'OnePlus',
      category: 'Performance',
      price: 165000,
      oldPrice: 182000,
      rating: 4.8,
      reviews: 63,
      popularity: 86,
      badge: 'New Arrival',
      featured: false,
      bestSeller: false,
      newArrival: true,
      stock: 'In Stock (10 units)',
      colors: ['Nimbus Gray'],
      image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=900&q=85',
      shortDesc: 'Snapdragon 8 Gen 3 speed, 144Hz 7:5 ReadFit display, and six-speaker spatial audio.',
      specs: {
        Display: '12.1" 3K ReadFit Display, 144Hz',
        Processor: 'Snapdragon 8 Gen 3',
        Memory: '12GB RAM / 256GB Storage',
        Battery: '9,510 mAh with 67W SUPERVOOC',
        Extras: '6 Stereo Speakers, Open Canvas'
      }
    }
  ];

  const STORAGE_CART = 'techzone_cart_v1';
  const STORAGE_WISH = 'techzone_wishlist_v1';
  const SHIPPING_FLAT = 0; // Free nationwide delivery

  /* ---------- 2. STATE ---------- */
  let cart = loadJSON(STORAGE_CART, []);
  let wishlist = loadJSON(STORAGE_WISH, []);
  let selectedCategory = 'All';
  let activeModalProduct = null;
  let activeDetailQty = 1;
  let activeDetailColor = '';

  /* ---------- 3. HELPERS ---------- */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore storage errors */
    }
  }

  function formatPKR(amount) {
    return 'Rs. ' + Number(amount).toLocaleString('en-PK');
  }

  function getDiscountPct(price, oldPrice) {
    if (!oldPrice || oldPrice <= price) return 0;
    return Math.round(((oldPrice - price) / oldPrice) * 100);
  }

  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function getFallbackImage(title) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='480' viewBox='0 0 640 480'>
      <defs>
        <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='#0a1228'/>
          <stop offset='100%' stop-color='#132a5c'/>
        </linearGradient>
      </defs>
      <rect width='640' height='480' fill='url(#g)'/>
      <rect x='140' y='88' width='360' height='260' rx='22' fill='#050a18' stroke='#00b4ff' stroke-width='4'/>
      <rect x='160' y='108' width='320' height='220' rx='10' fill='#0e214d'/>
      <text x='320' y='405' font-family='sans-serif' font-size='22' fill='#9bb0d3' text-anchor='middle'>${title}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function showToast(message) {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span style="color:#4fd6ff">●</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(30px)';
      toast.style.transition = '0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2600);
  }

  /* ---------- 4. PRODUCT CARD TEMPLATE ---------- */
  function renderProductCard(product) {
    const discount = getDiscountPct(product.price, product.oldPrice);
    const isWished = wishlist.includes(product.id);
    const fallback = getFallbackImage(product.name);
    const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));

    return `
      <article class="product-card" data-id="${product.id}">
        <div class="product-media">
          ${discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : ''}
          ${product.badge ? `<span class="tag-badge">${product.badge}</span>` : ''}
          <button class="wishlist-btn ${isWished ? 'active' : ''}" data-action="wishlist" data-id="${product.id}" aria-label="Toggle wishlist" title="Save to Wishlist">
            ${isWished ? '♥' : '♡'}
          </button>
          <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';">
        </div>
        <div class="product-body">
          <div class="product-brand">${product.brand}</div>
          <h3 class="product-title">${product.name}</h3>
          <div class="product-rating" aria-label="Rated ${product.rating} out of 5">
            ${stars} <span>${product.rating} (${product.reviews})</span>
          </div>
          <p class="product-desc">${product.shortDesc}</p>
          <div class="product-price-row">
            <span class="price-current">${formatPKR(product.price)}</span>
            ${product.oldPrice ? `<span class="price-old">${formatPKR(product.oldPrice)}</span>` : ''}
          </div>
          <div class="product-actions">
            <button class="btn btn-primary btn-sm" data-action="add-cart" data-id="${product.id}">Add to Cart</button>
            <button class="btn btn-secondary btn-sm" data-action="details" data-id="${product.id}">View Details</button>
          </div>
        </div>
      </article>
    `;
  }

  /* ---------- 5. HOMEPAGE SECTION RENDERERS ---------- */
  function renderHomeSections() {
    const featuredEl = document.getElementById('featuredProductsGrid');
    const bestEl = document.getElementById('bestSellersGrid');
    const newEl = document.getElementById('newArrivalsGrid');

    if (featuredEl) {
      featuredEl.innerHTML = PRODUCTS.filter((p) => p.featured).slice(0, 4).map(renderProductCard).join('');
    }
    if (bestEl) {
      bestEl.innerHTML = PRODUCTS.filter((p) => p.bestSeller).slice(0, 4).map(renderProductCard).join('');
    }
    if (newEl) {
      newEl.innerHTML = PRODUCTS.filter((p) => p.newArrival).slice(0, 4).map(renderProductCard).join('');
    }
  }

  /* ---------- 6. CATALOG FILTERING & SEARCH (products.html) ---------- */
  function applyCatalogFilters() {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;

    const searchInput = document.getElementById('filterSearch');
    const brandSelect = document.getElementById('filterBrand');
    const priceSelect = document.getElementById('filterPrice');
    const sortSelect = document.getElementById('filterSort');
    const countEl = document.getElementById('resultsCount');

    const query = (searchInput?.value || '').trim().toLowerCase();
    const brand = brandSelect?.value || 'All';
    const priceRange = priceSelect?.value || 'all';
    const sortBy = sortSelect?.value || 'popular';

    let list = [...PRODUCTS];

    if (query) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.shortDesc.toLowerCase().includes(query)
      );
    }

    if (brand !== 'All') {
      list = list.filter((p) => p.brand === brand);
    }

    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (priceRange === 'under-120') {
      list = list.filter((p) => p.price < 120000);
    } else if (priceRange === '120-200') {
      list = list.filter((p) => p.price >= 120000 && p.price <= 200000);
    } else if (priceRange === 'over-200') {
      list = list.filter((p) => p.price > 200000);
    }

    if (sortBy === 'low-high') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'high-low') {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort((a, b) => b.popularity - a.popularity);
    }

    if (countEl) {
      countEl.textContent = `Showing ${list.length} of ${PRODUCTS.length} tablets`;
    }

    if (list.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:56px 20px;background:var(--bg-card);border:1px dashed var(--border-strong);border-radius:16px;">
          <h3 style="margin-bottom:8px;">No tablets matched your filters</h3>
          <p style="color:var(--text-secondary);margin-bottom:18px;">Try clearing your search or selecting a different price range.</p>
          <button class="btn btn-primary btn-sm" id="resetFiltersInline">Reset All Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById('resetFiltersInline');
      if (resetBtn) resetBtn.addEventListener('click', resetFilters);
      return;
    }

    grid.innerHTML = list.map(renderProductCard).join('');
  }

  function resetFilters() {
    const searchInput = document.getElementById('filterSearch');
    const brandSelect = document.getElementById('filterBrand');
    const priceSelect = document.getElementById('filterPrice');
    const sortSelect = document.getElementById('filterSort');
    if (searchInput) searchInput.value = '';
    if (brandSelect) brandSelect.value = 'All';
    if (priceSelect) priceSelect.value = 'all';
    if (sortSelect) sortSelect.value = 'popular';
    selectedCategory = 'All';
    document.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === 'All');
    });
    applyCatalogFilters();
  }

  function initCatalogPage() {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;

    // Parse URL params (?search=...&brand=...&category=...)
    const params = new URLSearchParams(window.location.search);
    const q = params.get('search');
    const b = params.get('brand');
    const c = params.get('category');

    const searchInput = document.getElementById('filterSearch');
    const brandSelect = document.getElementById('filterBrand');
    const priceSelect = document.getElementById('filterPrice');
    const sortSelect = document.getElementById('filterSort');
    const resetBtn = document.getElementById('resetFiltersBtn');

    if (q && searchInput) searchInput.value = q;
    if (b && brandSelect) brandSelect.value = b;
    if (c) selectedCategory = c;

    document.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === selectedCategory);
      btn.addEventListener('click', () => {
        selectedCategory = btn.dataset.category;
        document.querySelectorAll('.pill-btn').forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
        applyCatalogFilters();
      });
    });

    if (searchInput) searchInput.addEventListener('input', applyCatalogFilters);
    if (brandSelect) brandSelect.addEventListener('change', applyCatalogFilters);
    if (priceSelect) priceSelect.addEventListener('change', applyCatalogFilters);
    if (sortSelect) sortSelect.addEventListener('change', applyCatalogFilters);
    if (resetBtn) resetBtn.addEventListener('click', resetFilters);

    applyCatalogFilters();
  }

  /* ---------- 7. SHOPPING CART SYSTEM ---------- */
  function addToCart(productId, qty = 1, color = '') {
    const product = getProduct(productId);
    if (!product) return;
    const chosenColor = color || product.colors[0];
    const existing = cart.find((item) => item.id === productId && item.color === chosenColor);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: productId, qty, color: chosenColor });
    }
    saveJSON(STORAGE_CART, cart);
    updateCartUI();
    showToast(`${product.name} added to cart`);
  }

  function removeFromCart(index) {
    cart.splice(index, 1);
    saveJSON(STORAGE_CART, cart);
    updateCartUI();
  }

  function changeCartQty(index, delta) {
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveJSON(STORAGE_CART, cart);
    updateCartUI();
  }

  function getCartSubtotal() {
    return cart.reduce((sum, item) => {
      const p = getProduct(item.id);
      return p ? sum + p.price * item.qty : sum;
    }, 0);
  }

  function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('.cart-badge').forEach((badge) => {
      badge.textContent = totalQty;
    });

    const body = document.getElementById('cartItemsContainer');
    const subtotalEl = document.getElementById('cartSubtotal');
    const totalEl = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('openCheckoutBtn');

    if (!body) return;

    if (cart.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <div style="font-size:2.4rem;margin-bottom:10px;">🛒</div>
          <p style="margin-bottom:14px;">Your shopping cart is currently empty.</p>
          <a href="products.html" class="btn btn-primary btn-sm">Browse Tablets</a>
        </div>
      `;
      if (subtotalEl) subtotalEl.textContent = formatPKR(0);
      if (totalEl) totalEl.textContent = formatPKR(0);
      if (checkoutBtn) checkoutBtn.disabled = true;
      return;
    }

    body.innerHTML = cart
      .map((item, idx) => {
        const p = getProduct(item.id);
        if (!p) return '';
        const fallback = getFallbackImage(p.name);
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src='${fallback}';">
            <div>
              <div class="cart-item-title">${p.name}</div>
              <div style="font-size:0.76rem;color:var(--text-muted);margin-bottom:3px;">Color: ${item.color}</div>
              <div class="cart-item-price">${formatPKR(p.price * item.qty)}</div>
              <div class="cart-item-controls">
                <div class="qty-control">
                  <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="remove-btn" data-cart-remove="${idx}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    const subtotal = getCartSubtotal();
    const grandTotal = subtotal + SHIPPING_FLAT;
    if (subtotalEl) subtotalEl.textContent = formatPKR(subtotal);
    if (totalEl) totalEl.textContent = formatPKR(grandTotal);
    if (checkoutBtn) checkoutBtn.disabled = false;
  }

  function openCartDrawer() {
    document.getElementById('cartDrawer')?.classList.add('open');
    document.getElementById('overlayBackdrop')?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeAllOverlays() {
    document.getElementById('cartDrawer')?.classList.remove('open');
    document.querySelectorAll('.modal').forEach((m) => m.classList.remove('open'));
    document.getElementById('overlayBackdrop')?.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ---------- 8. WISHLIST ---------- */
  function toggleWishlist(productId) {
    const product = getProduct(productId);
    if (!product) return;
    if (wishlist.includes(productId)) {
      wishlist = wishlist.filter((id) => id !== productId);
      showToast(`${product.name} removed from wishlist`);
    } else {
      wishlist.push(productId);
      showToast(`${product.name} saved to wishlist`);
    }
    saveJSON(STORAGE_WISH, wishlist);
    document.querySelectorAll(`.wishlist-btn[data-id="${productId}"]`).forEach((btn) => {
      const active = wishlist.includes(productId);
      btn.classList.toggle('active', active);
      btn.textContent = active ? '♥' : '♡';
    });
  }

  /* ---------- 9. PRODUCT DETAILS MODAL ---------- */
  function openProductModal(productId) {
    const product = getProduct(productId);
    const modal = document.getElementById('productModal');
    const content = document.getElementById('productModalBody');
    if (!product || !modal || !content) return;

    activeModalProduct = product;
    activeDetailQty = 1;
    activeDetailColor = product.colors[0];

    const fallback = getFallbackImage(product.name);
    const specRows = Object.entries(product.specs)
      .map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`)
      .join('');
    const colorBtns = product.colors
      .map(
        (c, i) =>
          `<button type="button" class="swatch-btn ${i === 0 ? 'active' : ''}" data-color="${c}">${c}</button>`
      )
      .join('');

    content.innerHTML = `
      <div class="detail-grid">
        <div class="detail-image-box">
          <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='${fallback}';">
        </div>
        <div>
          <div class="product-brand">${product.brand} • ${product.category}</div>
          <h2 style="font-size:1.7rem;margin-bottom:8px;">${product.name}</h2>
          <div class="product-rating" style="margin-bottom:10px;">
            ${'★'.repeat(Math.round(product.rating))} <span>${product.rating} / 5 (${product.reviews} reviews)</span>
          </div>
          <div class="stock-pill">● ${product.stock}</div>
          <div class="product-price-row" style="margin-bottom:12px;">
            <span class="price-current" style="font-size:1.6rem;">${formatPKR(product.price)}</span>
            ${product.oldPrice ? `<span class="price-old" style="font-size:1rem;">${formatPKR(product.oldPrice)}</span>` : ''}
          </div>
          <p style="color:var(--text-secondary);font-size:0.92rem;margin-bottom:12px;">${product.shortDesc}</p>
          <div style="font-size:0.82rem;color:var(--text-muted);font-weight:600;">Available Colors:</div>
          <div class="color-swatches">${colorBtns}</div>
          <table class="specs-table">${specRows}</table>
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:16px;">
            <div class="qty-control">
              <button type="button" id="detailQtyDec">−</button>
              <span id="detailQtyVal">1</span>
              <button type="button" id="detailQtyInc">+</button>
            </div>
            <button type="button" class="btn btn-primary" id="detailAddCartBtn" style="flex:1;">Add to Cart</button>
          </div>
        </div>
      </div>
    `;

    content.querySelectorAll('.swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDetailColor = btn.dataset.color;
        content.querySelectorAll('.swatch-btn').forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    document.getElementById('detailQtyDec')?.addEventListener('click', () => {
      if (activeDetailQty > 1) {
        activeDetailQty -= 1;
        document.getElementById('detailQtyVal').textContent = activeDetailQty;
      }
    });
    document.getElementById('detailQtyInc')?.addEventListener('click', () => {
      activeDetailQty += 1;
      document.getElementById('detailQtyVal').textContent = activeDetailQty;
    });
    document.getElementById('detailAddCartBtn')?.addEventListener('click', () => {
      addToCart(activeModalProduct.id, activeDetailQty, activeDetailColor);
      closeAllOverlays();
      openCartDrawer();
    });

    document.getElementById('overlayBackdrop')?.classList.add('open');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  /* ---------- 10. CHECKOUT MODAL ---------- */
  function openCheckoutModal() {
    if (cart.length === 0) {
      showToast('Add a tablet to your cart first');
      return;
    }
    const drawer = document.getElementById('cartDrawer');
    drawer?.classList.remove('open');

    const modal = document.getElementById('checkoutModal');
    const summaryEl = document.getElementById('checkoutOrderSummary');
    const totalEl = document.getElementById('checkoutTotalAmount');

    if (summaryEl) {
      summaryEl.innerHTML = cart
        .map((item) => {
          const p = getProduct(item.id);
          return p
            ? `<div class="summary-row"><span>${p.name} × ${item.qty}</span><span>${formatPKR(p.price * item.qty)}</span></div>`
            : '';
        })
        .join('');
    }
    if (totalEl) totalEl.textContent = formatPKR(getCartSubtotal() + SHIPPING_FLAT);

    document.getElementById('checkoutFormSection')?.style.setProperty('display', 'block');
    document.getElementById('checkoutSuccessSection')?.style.setProperty('display', 'none');

    document.getElementById('overlayBackdrop')?.classList.add('open');
    modal?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function initCheckoutModal() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;

    document.querySelectorAll('.payment-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        document.querySelectorAll('.payment-option').forEach((el) => el.classList.remove('selected'));
        opt.classList.add('selected');
        const radio = opt.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('coName').value.trim();
      const phone = document.getElementById('coPhone').value.trim();
      const email = document.getElementById('coEmail').value.trim();
      const address = document.getElementById('coAddress').value.trim();
      const city = document.getElementById('coCity').value;
      const errEl = document.getElementById('coError');

      if (!name || !phone || !email.includes('@') || !address || !city) {
        if (errEl) errEl.textContent = 'Please complete all required delivery details with a valid email.';
        return;
      }
      if (errEl) errEl.textContent = '';

      const orderId = 'TZ-' + Math.floor(100000 + Math.random() * 900000);
      const payment = form.querySelector('input[name="paymentMethod"]:checked')?.value || 'Cash on Delivery';

      document.getElementById('confirmedOrderId').textContent = orderId;
      document.getElementById('confirmedPayment').textContent = payment;
      document.getElementById('confirmedCity').textContent = city;
      document.getElementById('checkoutFormSection').style.display = 'none';
      document.getElementById('checkoutSuccessSection').style.display = 'block';

      cart = [];
      saveJSON(STORAGE_CART, cart);
      updateCartUI();
      form.reset();
    });
  }

  /* ---------- 11. LOGIN / ACCOUNT MODAL ---------- */
  function openAccountModal() {
    document.getElementById('overlayBackdrop')?.classList.add('open');
    document.getElementById('accountModal')?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function initAccountModal() {
    const form = document.getElementById('accountForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('accEmail').value.trim();
      const pass = document.getElementById('accPassword').value.trim();
      const err = document.getElementById('accError');
      if (!email.includes('@') || pass.length < 6) {
        if (err) err.textContent = 'Enter a valid email and password (at least 6 characters).';
        return;
      }
      if (err) err.textContent = '';
      closeAllOverlays();
      showToast(`Signed in as ${email} (Demo Mode)`);
      form.reset();
    });
  }

  /* ---------- 12. CONTACT, NEWSLETTER & FAQ ---------- */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('ctName').value.trim();
      const email = document.getElementById('ctEmail').value.trim();
      const phone = document.getElementById('ctPhone').value.trim();
      const message = document.getElementById('ctMessage').value.trim();
      const status = document.getElementById('contactStatus');

      if (!name || !email.includes('@') || phone.length < 7 || message.length < 10) {
        status.style.color = 'var(--danger)';
        status.textContent = 'Please fill in all fields (valid email, phone number, and at least 10 characters message).';
        return;
      }

      status.style.color = 'var(--success)';
      status.textContent = `Thank you, ${name}! Your message has been received. Our team will respond within 24 hours.`;
      showToast('Message sent successfully!');
      form.reset();
    });
  }

  function initNewsletterForm() {
    document.querySelectorAll('.newsletter-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        if (!input || !input.value.includes('@')) {
          showToast('Please enter a valid email address.');
          return;
        }
        showToast('Subscribed to TECH ZONE updates!');
        input.value = '';
      });
    });
  }

  function initFAQ() {
    document.querySelectorAll('.faq-question').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach((el) => el.classList.remove('open'));
        if (!wasOpen) item.classList.add('open');
      });
    });
  }

  /* ---------- 13. GLOBAL SHARED UI INJECTION ---------- */
  function injectSharedOverlays() {
    if (document.getElementById('overlayBackdrop')) return;
    const html = `
      <div class="overlay-backdrop" id="overlayBackdrop"></div>

      <!-- Shopping Cart Drawer -->
      <aside class="cart-drawer" id="cartDrawer" aria-label="Shopping cart">
        <div class="drawer-header">
          <h3>Your Cart</h3>
          <button class="modal-close" style="position:static;" id="closeCartBtn" aria-label="Close cart">&times;</button>
        </div>
        <div class="drawer-body" id="cartItemsContainer"></div>
        <div class="drawer-footer">
          <div class="summary-row"><span>Subtotal</span><span id="cartSubtotal">Rs. 0</span></div>
          <div class="summary-row"><span>Nationwide Delivery</span><span style="color:var(--success);">Free</span></div>
          <div class="summary-row total"><span>Total</span><span id="cartTotal">Rs. 0</span></div>
          <button class="btn btn-primary btn-block" id="openCheckoutBtn">Proceed to Checkout</button>
        </div>
      </aside>

      <!-- Product Details Modal -->
      <div class="modal" id="productModal" role="dialog" aria-modal="true" aria-label="Product details">
        <div class="modal-card">
          <button class="modal-close" data-close-modal aria-label="Close details">&times;</button>
          <div id="productModalBody"></div>
        </div>
      </div>

      <!-- Checkout Modal -->
      <div class="modal" id="checkoutModal" role="dialog" aria-modal="true" aria-label="Checkout">
        <div class="modal-card">
          <button class="modal-close" data-close-modal aria-label="Close checkout">&times;</button>
          <div id="checkoutFormSection">
            <h2 style="margin-bottom:6px;">Secure Checkout</h2>
            <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:16px;">Complete your delivery details to place your order.</p>
            <div class="demo-notice">Demo Notice: This is a frontend checkout simulation. Real online payments require payment gateway integration.</div>
            <form id="checkoutForm" novalidate>
              <div class="form-grid">
                <div class="form-group">
                  <label for="coName">Full Name *</label>
                  <input type="text" id="coName" placeholder="e.g. Ali Raza" required>
                </div>
                <div class="form-group">
                  <label for="coPhone">Phone Number *</label>
                  <input type="tel" id="coPhone" placeholder="03XX-XXXXXXX" required>
                </div>
                <div class="form-group">
                  <label for="coEmail">Email Address *</label>
                  <input type="email" id="coEmail" placeholder="you@example.com" required>
                </div>
                <div class="form-group">
                  <label for="coCity">City *</label>
                  <select id="coCity" required>
                    <option value="">Select City</option>
                    <option>Karachi</option>
                    <option>Lahore</option>
                    <option>Islamabad</option>
                    <option>Rawalpindi</option>
                    <option>Faisalabad</option>
                    <option>Multan</option>
                    <option>Peshawar</option>
                    <option>Quetta</option>
                  </select>
                </div>
                <div class="form-group full">
                  <label for="coAddress">Complete Delivery Address *</label>
                  <input type="text" id="coAddress" placeholder="House / Street / Sector / Area" required>
                </div>
              </div>
              <div style="font-size:0.86rem;font-weight:600;margin-bottom:8px;">Select Payment Method:</div>
              <div class="payment-methods">
                <label class="payment-option selected"><input type="radio" name="paymentMethod" value="Cash on Delivery" checked> Cash on Delivery</label>
                <label class="payment-option"><input type="radio" name="paymentMethod" value="Bank Transfer"> Bank Transfer</label>
                <label class="payment-option"><input type="radio" name="paymentMethod" value="JazzCash"> JazzCash</label>
                <label class="payment-option"><input type="radio" name="paymentMethod" value="EasyPaisa"> EasyPaisa</label>
              </div>
              <div class="info-card" style="padding:16px;margin-bottom:16px;">
                <h4 style="margin-bottom:10px;">Order Summary</h4>
                <div id="checkoutOrderSummary"></div>
                <div class="summary-row total" style="margin-bottom:0;"><span>Total Amount</span><span id="checkoutTotalAmount">Rs. 0</span></div>
              </div>
              <div class="form-error" id="coError" style="margin-bottom:10px;"></div>
              <button type="submit" class="btn btn-primary btn-block btn-lg">Place Order (Demo)</button>
            </form>
          </div>
          <div id="checkoutSuccessSection" style="display:none;text-align:center;padding:30px 10px;">
            <div style="font-size:3rem;margin-bottom:12px;">✅</div>
            <h2 style="margin-bottom:10px;">Order Confirmed!</h2>
            <p style="color:var(--text-secondary);max-width:460px;margin:0 auto 18px;">
              Thank you for shopping with TECH ZONE. Your demo order <strong id="confirmedOrderId" style="color:var(--accent-bright);"></strong>
              via <strong id="confirmedPayment"></strong> for <strong id="confirmedCity"></strong> has been placed.
            </p>
            <button type="button" class="btn btn-primary" data-close-modal>Continue Shopping</button>
          </div>
        </div>
      </div>

      <!-- Account / Login Modal -->
      <div class="modal" id="accountModal" role="dialog" aria-modal="true" aria-label="Account login">
        <div class="modal-card narrow">
          <button class="modal-close" data-close-modal aria-label="Close login">&times;</button>
          <h2 style="margin-bottom:6px;">TECH ZONE Account</h2>
          <p style="color:var(--text-secondary);font-size:0.88rem;margin-bottom:20px;">Sign in to track orders and manage saved tablets.</p>
          <form id="accountForm" novalidate>
            <div class="form-group">
              <label for="accEmail">Email Address</label>
              <input type="email" id="accEmail" placeholder="name@example.com" required>
            </div>
            <div class="form-group">
              <label for="accPassword">Password</label>
              <input type="password" id="accPassword" placeholder="••••••••" required>
            </div>
            <div class="form-error" id="accError" style="margin-bottom:10px;"></div>
            <button type="submit" class="btn btn-primary btn-block">Sign In (Demo)</button>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
  }

  /* ---------- 14. EVENT DELEGATION & INITIALIZATION ---------- */
  function bindGlobalEvents() {
    // Product card actions
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (btn) {
        const { action, id } = btn.dataset;
        if (action === 'add-cart') addToCart(id, 1);
        if (action === 'details') openProductModal(id);
        if (action === 'wishlist') toggleWishlist(id);
      }

      if (e.target.closest('[data-cart-inc]')) {
        changeCartQty(Number(e.target.closest('[data-cart-inc]').dataset.cartInc), 1);
      }
      if (e.target.closest('[data-cart-dec]')) {
        changeCartQty(Number(e.target.closest('[data-cart-dec]').dataset.cartDec), -1);
      }
      if (e.target.closest('[data-cart-remove]')) {
        removeFromCart(Number(e.target.closest('[data-cart-remove]').dataset.cartRemove));
      }
      if (e.target.closest('[data-close-modal]') || e.target.id === 'overlayBackdrop') {
        closeAllOverlays();
      }
    });

    // Header buttons
    document.querySelectorAll('.open-cart-btn').forEach((b) => b.addEventListener('click', openCartDrawer));
    document.getElementById('closeCartBtn')?.addEventListener('click', closeAllOverlays);
    document.getElementById('openCheckoutBtn')?.addEventListener('click', openCheckoutModal);
    document.querySelectorAll('.open-account-btn').forEach((b) => b.addEventListener('click', openAccountModal));

    // Mobile Menu
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener('click', () => mobileNav.classList.toggle('open'));
    }

    // Header search redirect
    document.querySelectorAll('.nav-search form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = form.querySelector('input')?.value.trim() || '';
        window.location.href = `products.html${q ? '?search=' + encodeURIComponent(q) : ''}`;
      });
    });

    // ESC key closes modals/drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectSharedOverlays();
    renderHomeSections();
    initCatalogPage();
    initCheckoutModal();
    initAccountModal();
    initContactForm();
    initNewsletterForm();
    initFAQ();
    bindGlobalEvents();
    updateCartUI();

    const loader = document.getElementById('pageLoader');
    if (loader) {
      setTimeout(() => loader.classList.add('hidden'), 280);
    }
  });
})();
