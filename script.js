/* ============================================================
   Yadawi - script.js
   Vanilla JS: bilingual switch, cart, and page interactions.
   ============================================================ */
(function () {
  'use strict';

  const CART_KEY = 'yadawi_cart';
  const LANG_KEY = 'yadawi_lang';
  let currentLang = 'fr';
  let currentProduct = null; // remembers the product shown on produit.html

  /* ---------- 1. Small helpers ---------- */

  // Translate a key with a French fallback.
  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.fr[key] || key;
  }

  // Price formatting: 2500 -> "2 500 DA".
  // In Arabic, isolate the LTR run so digits are not reordered by the RTL layout.
  function formatPrice(value) {
    const price = new Intl.NumberFormat('fr-FR').format(Number(value) || 0)
      .replace(/\u202f|\u00a0/g, ' ') + ' DA';
    return currentLang === 'ar' ? '\u2066' + price + '\u2069' : price;
  }

  function getProduct(id) {
    return PRODUCTS.find(function (p) { return p.id === Number(id); });
  }

  /* ---------- 2. Bilingual system (FR / AR) ---------- */

  // Replace every translatable text / placeholder / aria-label in the DOM.
  function translateAll() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const value = t(el.getAttribute('data-i18n'));
      if (value) el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const value = t(el.getAttribute('data-i18n-placeholder'));
      if (value) el.placeholder = value;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      const value = t(el.getAttribute('data-i18n-aria'));
      if (value) el.setAttribute('aria-label', value);
    });
  }

  // Apply a language: set lang + dir (RTL for Arabic), remember the choice.
  function applyLang(lang) {
    currentLang = (lang === 'ar') ? 'ar' : 'fr';
    try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) { /* storage disabled */ }

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    translateAll();

    // Highlight the active option in the header.
    document.querySelectorAll('.lang-option').forEach(function (el) {
      el.classList.toggle('active', el.dataset.lang === currentLang);
      el.setAttribute('aria-pressed', el.dataset.lang === currentLang ? 'true' : 'false');
    });

    // Re-render generated content so its buttons/labels follow the new language.
    const page = document.body.dataset.page;
    if (page === 'boutique') renderBoutique();
    if (page === 'commande') renderCart();
    if (page === 'artisans') renderArtisans();
    if (page === 'produit') { refreshProductLabels(); renderSimilar(); }

    document.dispatchEvent(new CustomEvent('yadawi:langchange'));
  }

  function initLang() {
    let saved = 'fr';
    try { saved = localStorage.getItem(LANG_KEY) || 'fr'; } catch (e) { /* ignore */ }
    applyLang(saved);

    // Two options: FR | عربي (also supports a single toggle button if present).
    document.querySelectorAll('.lang-option').forEach(function (btn) {
      btn.addEventListener('click', function () { applyLang(btn.dataset.lang); });
    });
    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(currentLang === 'fr' ? 'ar' : 'fr');
      });
    });
  }

  /* ---------- 3. Cart (localStorage) ---------- */

  function getCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const data = raw ? JSON.parse(raw) : [];
      return Array.isArray(data)
        ? data.filter(function (line) { return line && line.id && Number(line.qty) > 0; })
        : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* ignore */ }
    updateCartCounter();
  }

  function addToCart(id, qty) {
    const cart = getCart();
    const quantity = Math.max(1, parseInt(qty, 10) || 1);
    const idNum = Number(id);
    const existing = cart.find(function (line) { return Number(line.id) === idNum; });
    if (existing) existing.qty += quantity;
    else cart.push({ id: idNum, qty: quantity });
    saveCart(cart);
  }

  function updateCartCounter() {
    const total = getCart().reduce(function (sum, line) { return sum + Number(line.qty); }, 0);
    document.querySelectorAll('[data-cart-count]').forEach(function (el) { el.textContent = total; });
  }

  // Small confirmation toast.
  let toastTimer;
  function showToast(message) {
    let toast = document.getElementById('yadawi-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'yadawi-toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    // Force reflow so the transition runs every time.
    void toast.offsetWidth;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2600);
  }

  /* ---------- 4. Header, menu, reveal ---------- */

  function initHeader() {
    const burger = document.getElementById('hamburger');
    const menu = document.getElementById('mobile-menu');
    if (burger && menu) {
      burger.addEventListener('click', function () {
        const open = menu.classList.toggle('open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      // Close the menu after choosing a link.
      menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          menu.classList.remove('open');
          burger.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Subtle shadow on the sticky header after scrolling.
    const header = document.querySelector('.site-header');
    if (header) {
      const onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // Search icon: focus the shop search field when on boutique.html.
    const search = document.getElementById('search-btn');
    if (search) {
      search.addEventListener('click', function (event) {
        const input = document.getElementById('shop-search');
        if (input) {
          event.preventDefault();
          input.focus();
          input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    }
  }

  // Staggered scroll-in animation for .reveal elements.
  function initReveal() {
    const items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!items.length) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    items.forEach(function (el, index) {
      el.style.transitionDelay = (index % 6) * 0.08 + 's';
    });
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- 5. Boutique page ---------- */

  let activeCategory = 'Tous';
  let searchTerm = '';

  function productCardHTML(product) {
    const wait = product.availability === 'Sur commande';
    return '' +
      '<article class="product-card reveal">' +
        '<div class="product-media">' +
          '<span class="product-badge">' + product.category + '</span>' +
          '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy">' +
        '</div>' +
        '<div class="product-body">' +
          '<h3>' + product.name + '</h3>' +
          '<div class="product-price">' + formatPrice(product.price) + '</div>' +
          '<span class="status ' + (wait ? 'wait' : 'ok') + '">' +
            t(wait ? 'common.madeToOrder' : 'common.inStock') + '</span>' +
          '<a class="btn btn-outline btn-sm" href="produit.html?id=' + product.id + '" style="margin-block-start:14px" ' +
             'data-i18n="common.viewProduct">' + t('common.viewProduct') + '</a>' +
        '</div>' +
      '</article>';
  }

  function renderBoutique() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    const filtered = PRODUCTS.filter(function (product) {
      const matchCategory = activeCategory === 'Tous' || product.category === activeCategory;
      const haystack = (product.name + ' ' + product.category + ' ' + product.region + ' ' + product.artisan).toLowerCase();
      return matchCategory && haystack.indexOf(searchTerm.toLowerCase()) !== -1;
    });

    grid.innerHTML = filtered.length
      ? filtered.map(productCardHTML).join('')
      : '<p class="muted" data-i18n="shop.empty">' + t('shop.empty') + '</p>';

    const count = document.getElementById('shop-count');
    if (count) count.textContent = filtered.length + ' ' + t('common.products');

    // New cards need the reveal animation applied.
    grid.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
    translateAll();
  }

  function initBoutique() {
    document.querySelectorAll('.filter-btn[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCategory = btn.dataset.filter;
        document.querySelectorAll('.filter-btn[data-filter]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        renderBoutique();
      });
    });
    const search = document.getElementById('shop-search');
    if (search) search.addEventListener('input', function () { searchTerm = search.value.trim(); renderBoutique(); });
    renderBoutique();
  }

  /* ---------- 6. Product detail page ---------- */

  function renderSimilar() {
    const grid = document.getElementById('similar-grid');
    if (!grid) return;
    const product = getProduct(new URLSearchParams(location.search).get('id'));
    if (!product) return;

    // Same category first, then fill up to four with other creations.
    const same = PRODUCTS.filter(function (p) { return p.id !== product.id && p.category === product.category; });
    const others = PRODUCTS.filter(function (p) { return p.id !== product.id && p.category !== product.category; });
    const list = same.concat(others).slice(0, 4);
    grid.innerHTML = list.map(productCardHTML).join('');
    grid.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
    translateAll();
  }

  // Refresh the price and availability badge when the language changes.
  function refreshProductLabels() {
    if (!currentProduct) return;
    const price = document.getElementById('p-price');
    const status = document.getElementById('p-status');
    if (!price || !status) return;
    price.textContent = formatPrice(currentProduct.price);
    const wait = currentProduct.availability === 'Sur commande';
    status.className = 'status ' + (wait ? 'wait' : 'ok');
    status.textContent = t(wait ? 'common.madeToOrder' : 'common.inStock');
    status.setAttribute('data-i18n', wait ? 'common.madeToOrder' : 'common.inStock');
  }

  function initProduit() {
    const id = new URLSearchParams(location.search).get('id');
    const product = getProduct(id);
    currentProduct = product || null;
    const content = document.getElementById('product-content');
    const notFound = document.getElementById('product-notfound');

    if (!product) {
      if (content) content.classList.add('hidden');
      if (notFound) notFound.classList.remove('hidden');
      return;
    }
    if (notFound) notFound.classList.add('hidden');

    // Breadcrumb + main information.
    const crumb = document.getElementById('breadcrumb-current');
    if (crumb) crumb.textContent = product.name;
    document.getElementById('p-image').src = product.image;
    document.getElementById('p-image').alt = product.name;
    document.getElementById('p-name').textContent = product.name;
    document.getElementById('p-category').textContent = product.category;
    document.getElementById('p-description').textContent = product.description;
    refreshProductLabels();

    document.getElementById('d-materials').textContent = product.materials;
    document.getElementById('d-dimensions').textContent = product.dimensions;
    document.getElementById('d-region').textContent = product.region;
    document.getElementById('d-artisan').textContent = product.artisan;

    // Three thumbnails built from the other shared photos.
    const thumbs = GALLERY_IMAGES.filter(function (img) { return img !== product.image; }).slice(0, 3);
    const thumbBox = document.getElementById('gallery-thumbs');
    thumbBox.innerHTML = thumbs.map(function (img, i) {
      return '<button class="thumb' + (i === 0 ? ' active' : '') + '" type="button" data-src="' + img + '" ' +
             'aria-label="Photo ' + (i + 1) + '"><img src="' + img + '" alt="Photo ' + (i + 1) + '"></button>';
    }).join('');
    thumbBox.addEventListener('click', function (event) {
      const btn = event.target.closest('.thumb');
      if (!btn) return;
      document.getElementById('p-image').src = btn.dataset.src;
      thumbBox.querySelectorAll('.thumb').forEach(function (b) { b.classList.toggle('active', b === btn); });
    });

    // Quantity selector.
    const qty = document.getElementById('qty-input');
    document.getElementById('qty-minus').addEventListener('click', function () {
      qty.value = Math.max(1, (parseInt(qty.value, 10) || 1) - 1);
    });
    document.getElementById('qty-plus').addEventListener('click', function () {
      qty.value = Math.min(99, (parseInt(qty.value, 10) || 1) + 1);
    });

    // Add to cart / buy now.
    document.getElementById('add-cart').addEventListener('click', function () {
      addToCart(product.id, qty.value);
      showToast(t('product.added'));
    });
    document.getElementById('buy-now').addEventListener('click', function () {
      addToCart(product.id, qty.value);
      window.location.href = 'commande.html';
    });

    // Artisan card (embroidery photo from /assets).
    document.getElementById('artisan-name').textContent = product.artisan;
    document.getElementById('artisan-wilaya').textContent = product.region;
    document.getElementById('artisan-craft').textContent = product.category;
    document.getElementById('artisan-story').textContent =
      product.artisan + ' travaille le ' + product.category.toLowerCase() + ' depuis plus de quinze ans. ' +
      'Chaque geste, transmis dans sa famille, donne naissance à des pièces uniques qui portent l\'identité de sa région.';

    renderSimilar();
  }

  /* ---------- 7. Order page (commande.html) ---------- */

  function renderCart() {
    const box = document.getElementById('cart-lines');
    if (!box) return;

    const cart = getCart();
    const empty = document.getElementById('cart-empty');
    const formPanel = document.getElementById('order-form-panel');

    if (!cart.length) {
      box.innerHTML = '';
      if (empty) empty.classList.remove('hidden');
      if (formPanel) formPanel.classList.add('hidden');
      updateTotals(0);
      return;
    }
    if (empty) empty.classList.add('hidden');
    if (formPanel) formPanel.classList.remove('hidden');

    box.innerHTML = cart.map(function (line) {
      const product = getProduct(line.id);
      if (!product) return '';
      return '' +
        '<div class="cart-line" data-id="' + line.id + '">' +
          '<img src="' + product.image + '" alt="' + product.name + '">' +
          '<div>' +
            '<h3>' + product.name + '</h3>' +
            '<div class="unit">' + formatPrice(product.price) + ' / ' + t('common.unit') + '</div>' +
            '<div class="line-bottom">' +
              '<div class="qty-control">' +
                '<button type="button" data-act="minus" aria-label="-">−</button>' +
                '<input type="text" value="' + line.qty + '" readonly aria-label="' + t('product.quantity') + '">' +
                '<button type="button" data-act="plus" aria-label="+">+</button>' +
              '</div>' +
              '<button type="button" class="link-danger" data-act="remove">' + t('order.remove') + '</button>' +
              '<span class="line-total">' + formatPrice(product.price * line.qty) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>';
    }).join('');
    translateAll();

    const subtotal = cart.reduce(function (sum, line) {
      const product = getProduct(line.id);
      return sum + (product ? product.price * line.qty : 0);
    }, 0);
    updateTotals(subtotal);
  }

  function updateTotals(subtotal) {
    const sub = document.getElementById('cart-subtotal');
    const total = document.getElementById('cart-total');
    const fee = document.getElementById('cart-fee');
    if (sub) sub.textContent = formatPrice(subtotal);
    if (fee) fee.textContent = t('order.feeValue');
    if (total) total.textContent = formatPrice(subtotal);
  }

  function setError(id, key) {
    const el = document.getElementById('error-' + id);
    if (!el) return;
    if (key) {
      el.setAttribute('data-i18n', key);
      el.textContent = t(key);
    } else {
      el.removeAttribute('data-i18n');
      el.textContent = '';
    }
  }

  function initCommande() {
    // Fill the 58 wilayas dropdown.
    const wilaya = document.getElementById('wilaya');
    if (wilaya) {
      WILAYAS.forEach(function (name) {
        const option = document.createElement('option');
        option.value = name;
        option.textContent = name;
        wilaya.appendChild(option);
      });
    }

    renderCart();

    // Delegated cart actions: - / + / remove.
    const box = document.getElementById('cart-lines');
    if (box) {
      box.addEventListener('click', function (event) {
        const btn = event.target.closest('button[data-act]');
        if (!btn) return;
        const id = Number(btn.closest('.cart-line').dataset.id);
        const cart = getCart();
        const line = cart.find(function (l) { return Number(l.id) === id; });
        if (!line) return;
        if (btn.dataset.act === 'minus') line.qty = Math.max(1, line.qty - 1);
        if (btn.dataset.act === 'plus') line.qty = Math.min(99, line.qty + 1);
        if (btn.dataset.act === 'remove') cart.splice(cart.indexOf(line), 1);
        saveCart(cart);
        renderCart();
      });
    }

    // Clear an error as soon as the user edits the field.
    document.querySelectorAll('#order-form input, #order-form select, #order-form textarea').forEach(function (input) {
      input.addEventListener('input', function () { setError(input.id, null); });
      input.addEventListener('change', function () { setError(input.id, null); });
    });

    const form = document.getElementById('order-form');
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        const value = function (id) { return (document.getElementById(id) || {}).value || ''; };
        let ok = true;

        const checks = [
          ['fullName', value('fullName').trim().length > 0, 'error.required'],
          ['phone', /^\d{10}$/.test(value('phone').trim()), 'error.phone'],
          ['wilaya', value('wilaya') !== '', 'error.select'],
          ['commune', value('commune').trim().length > 0, 'error.required'],
          ['address', value('address').trim().length > 0, 'error.required']
        ];
        checks.forEach(function (check) {
          setError(check[0], check[1] ? null : check[2]);
          if (!check[1]) ok = false;
        });

        if (!ok) return;

        // Success screen, then empty the cart and reset the header counter.
        const number = 'YDW-' + (1000 + Math.floor(Math.random() * 9000));
        const successBox = document.getElementById('order-success');
        const successText = document.getElementById('success-text');
        successText.textContent = t('order.success').replace('{order}', '\u2066' + number + '\u2069');
        document.getElementById('order-layout').classList.add('hidden');
        successBox.classList.remove('hidden');
        successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        saveCart([]);
        form.reset();
      });
    }
  }

  /* ---------- 8. Artisans page ---------- */

  function renderArtisans() {
    const grid = document.getElementById('artisans-grid');
    if (!grid) return;
    grid.innerHTML = ARTISANS.map(function (a) {
      return '' +
        '<article class="artisan-tile reveal" data-craft="' + a.craft + '">' +
          '<img src="' + a.image + '" alt="' + a.name + '" loading="lazy">' +
          '<div class="body">' +
            '<h3>' + a.name + '</h3>' +
            '<div class="artisan-meta">' + a.wilaya + ' · ' + a.craft + '</div>' +
            '<p>' + a.story + '</p>' +
            '<a class="btn btn-outline btn-sm" href="boutique.html" data-i18n="artisans.viewCreations">' +
              t('artisans.viewCreations') + '</a>' +
          '</div>' +
        '</article>';
    }).join('');
    grid.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
    applyArtisanFilter();
    translateAll();
  }

  let activeCraft = 'Tous';
  function applyArtisanFilter() {
    document.querySelectorAll('.artisan-tile').forEach(function (tile) {
      tile.classList.toggle('hidden', activeCraft !== 'Tous' && tile.dataset.craft !== activeCraft);
    });
  }

  function initArtisans() {
    document.querySelectorAll('.filter-btn[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCraft = btn.dataset.filter;
        document.querySelectorAll('.filter-btn[data-filter]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        applyArtisanFilter();
      });
    });
    renderArtisans();
  }

  /* ---------- 9. About page counters ---------- */

  function initAbout() {
    const panel = document.getElementById('counter-panel');
    const numbers = document.querySelectorAll('[data-counter]');
    if (!panel || !numbers.length) return;

    const animate = function () {
      numbers.forEach(function (el) {
        const target = parseInt(el.dataset.counter, 10) || 0;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          el.textContent = target;
          return;
        }
        const start = performance.now();
        const duration = 1400;
        const tick = function (now) {
          const progress = Math.min((now - start) / duration, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { animate(); observer.disconnect(); }
      }, { threshold: 0.3 });
      observer.observe(panel);
    } else {
      animate();
    }
  }

  /* ---------- 10. Contact page ---------- */

  function initContact() {
    const form = document.getElementById('contact-form');
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        const value = function (id) { return (document.getElementById(id) || {}).value || ''; };
        const checks = [
          ['c-name', value('c-name').trim().length > 0, 'error.required'],
          ['c-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('c-email').trim()), 'error.email'],
          ['c-phone', /^\d{10}$/.test(value('c-phone').trim()), 'error.phone'],
          ['c-subject', value('c-subject') !== '', 'error.required'],
          ['c-message', value('c-message').trim().length > 0, 'error.required']
        ];
        let ok = true;
        checks.forEach(function (check) {
          setError(check[0], check[1] ? null : check[2]);
          if (!check[1]) ok = false;
        });
        if (!ok) return;

        const success = document.getElementById('contact-success');
        success.textContent = t('contact.success');
        success.classList.remove('hidden');
        form.reset();
      });

      form.querySelectorAll('input, select, textarea').forEach(function (input) {
        input.addEventListener('input', function () { setError(input.id, null); });
        input.addEventListener('change', function () { setError(input.id, null); });
      });
    }

    // FAQ accordions.
    document.querySelectorAll('.faq-q').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const item = btn.parentElement;
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach(function (other) { other.classList.remove('open'); });
        if (!wasOpen) item.classList.add('open');
      });
    });
  }

  /* ---------- 11. Boot ---------- */

  document.addEventListener('DOMContentLoaded', function () {
    initLang();
    initHeader();
    updateCartCounter();
    initReveal();

    // Each page declares data-page="<name>" on its <body>.
    const page = document.body.dataset.page;
    if (page === 'boutique') initBoutique();
    if (page === 'produit') initProduit();
    if (page === 'commande') initCommande();
    if (page === 'artisans') initArtisans();
    if (page === 'about') initAbout();
    if (page === 'contact') initContact();
  });
})();
