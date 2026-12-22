/* ==========================================================================
   ReLoop — Shared JavaScript System
   NOTE: All data below is SAMPLE / FRONTEND-ONLY preview data.
   Real backend integration happens in Phase 2 (FastAPI + MySQL).
   ========================================================================== */

const RELOOP = (() => {
  const state = {
    user: null, // { id, name, email, role: 'buyer' | 'seller' | 'admin' }
    cart: [],
    wishlist: [],
    notifications: [],
  };

  // ─── Sample data (frontend previews only) ──────────────────────────────
  const SAMPLE_CATEGORIES = [
    { id: "furniture", name: "Furniture", count: 124 },
    { id: "electronics", name: "Electronics", count: 89 },
    { id: "clothing", name: "Clothing", count: 210 },
    { id: "books", name: "Books & Media", count: 67 },
    { id: "home", name: "Home & Kitchen", count: 94 },
    { id: "sports", name: "Sports & Outdoors", count: 53 },
  ];

  const SAMPLE_PRODUCTS = [
    {
      id: 1,
      title: "Mid-Century Teak Sideboard",
      category: "Furniture",
      price: 450,
      location: "Brooklyn, NY",
      condition: "Good",
      images: ["https://images.unsplash.com/photo-1563329432-4e69f0575203?w=600&q=80"],
      seller: "Alex R.",
      listed: "2 days ago",
      rating: 4.8,
      reviews: 12,
    },
    {
      id: 2,
      title: "Vintage Leather Armchair",
      category: "Furniture",
      price: 320,
      location: "Queens, NY",
      condition: "Fair",
      images: ["https://images.unsplash.com/photo-1595024137217-17d7c11543b1?w=600&q=80"],
      seller: "Maya T.",
      listed: "5 hours ago",
      rating: 4.9,
      reviews: 8,
    },
    {
      id: 3,
      title: "Mechanical Keyboard (Cherry MX)",
      category: "Electronics",
      price: 95,
      location: "Manhattan, NY",
      condition: "Like new",
      images: ["https://images.unsplash.com/photo-1587829741301-dc798b94a209?w=600&q=80"],
      seller: "Devon K.",
      listed: "1 day ago",
      rating: 5.0,
      reviews: 5,
    },
    {
      id: 4,
      title: "Patagonia Fleece Jacket",
      category: "Clothing",
      price: 45,
      location: "Brooklyn, NY",
      condition: "Good",
      images: ["https://images.unsplash.com/photo-1544904811-1e7e72d6bb35?w=600&q=80"],
      seller: "Sam P.",
      listed: "3 days ago",
      rating: 4.7,
      reviews: 20,
    },
    {
      id: 5,
      title: "Cast Iron Dutch Oven",
      category: "Home & Kitchen",
      price: 60,
      location: "Bronx, NY",
      condition: "Excellent",
      images: ["https://images.unsplash.com/photo-1594487311170-f0579a9ecc2f?w=600&q=80"],
      seller: "Lena O.",
      listed: "6 hours ago",
      rating: 4.9,
      reviews: 7,
    },
    {
      id: 6,
      title: "Film Camera — Canon AE-1",
      category: "Electronics",
      price: 180,
      location: "Manhattan, NY",
      condition: "Good",
      images: ["https://images.unsplash.com/photo-1516035069371-29a1b2440332?w=600&q=80"],
      seller: "Omar J.",
      listed: "1 day ago",
      rating: 4.6,
      reviews: 11,
    },
  ];

  // ─── DOM helpers ───────────────────────────────────────────────────────
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const on = (target, event, handler) => {
    if (target instanceof NodeList || Array.isArray(target)) {
      target.forEach((el) => el.addEventListener(event, handler));
      return;
    }
    target.addEventListener(event, handler);
  };

  const formatPrice = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

  // ─── Navigation ────────────────────────────────────────────────────────
  const initMobileNav = () => {
    const toggle = $(".nav__toggle");
    const nav = $(".nav");
    if (!toggle || !nav) return;
    on(toggle, "click", () => {
      const open = nav.classList.toggle("nav--open");
      toggle.setAttribute("aria-expanded", open);
    });
    // Close when clicking a link
    on($$(".nav__link"), "click", () => {
      nav.classList.remove("nav--open");
      toggle.setAttribute("aria-expanded", "false");
    });
  };

  const initAuthLinks = () => {
    const user = state.user;
    const loginLink = $(".nav__login");
    const profileLink = $(".nav__profile");
    const sellLink = $(".nav__sell");
    const logoutLink = $(".nav__logout");
    if (user) {
      if (loginLink) loginLink.style.display = "none";
      if (profileLink) profileLink.style.display = "flex";
      if (sellLink) sellLink.style.display = "flex";
      if (logoutLink) logoutLink.style.display = "flex";
      const userName = $(".nav__user-name");
      if (userName) userName.textContent = user.name;
    } else {
      if (profileLink) profileLink.style.display = "none";
      if (sellLink) sellLink.style.display = "none";
      if (logoutLink) logoutLink.style.display = "none";
      if (loginLink) loginLink.style.display = "flex";
    }
  };

  const initLogout = () => {
    const logoutLink = $(".nav__logout");
    if (!logoutLink) return;
    on(logoutLink, "click", (e) => {
      e.preventDefault();
      state.user = null;
      localStorage.removeItem("reloop_user");
      initAuthLinks();
      // Redirect if we are on a protected page
      const path = window.location.pathname;
      if (/dashboard|sell-product|orders|wishlist|profile/.test(path)) {
        window.location.href = "index.html";
      }
    });
  };

  // ─── Forms ─────────────────────────────────────────────────────────────
  const validateForm = (form) => {
    let valid = true;
    const fields = $$("[required]", form);
    fields.forEach((field) => {
      const wrapper = field.closest(".field");
      if (!field.value.trim()) {
        valid = false;
        if (wrapper) wrapper.classList.add("field--error");
        field.setAttribute("aria-invalid", "true");
      } else {
        if (wrapper) wrapper.classList.remove("field--error");
        field.removeAttribute("aria-invalid");
      }
    });
    // email validation
    $$('input[type="email"]', form).forEach((input) => {
      const wrapper = input.closest(".field");
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (input.value.trim() && !re.test(input.value)) {
        valid = false;
        if (wrapper) wrapper.classList.add("field--error");
        input.setAttribute("aria-invalid", "true");
      }
    });
    return valid;
  };

  const clearFieldErrors = (form) => {
    $$(".field", form).forEach((f) => f.classList.remove("field--error"));
    $$("[aria-invalid]", form).forEach((el) => el.removeAttribute("aria-invalid"));
  };

  on(document, "focusin", (e) => {
    if (e.target.matches("input, select, textarea")) {
      const wrapper = e.target.closest(".field");
      if (wrapper) wrapper.classList.remove("field--error");
    }
  });

  // ─── Product card rendering ────────────────────────────────────────────
  const renderProductCard = (p) => `
    <article class="card" data-product-id="${p.id}">
      <div class="card__media">
        <img src="${p.images[0]}" alt="${p.title}" loading="lazy">
        <span class="card__badge">${p.condition}</span>
      </div>
      <div class="card__body">
        <span class="card__subtitle text-cherry font-semibold">${p.category}</span>
        <h3 class="card__title">${p.title}</h3>
        <div class="flex justify-between items-center mb-2">
          <span class="text-sm text-muted">${p.location}, ${p.listed}</span>
          <span class="text-xs font-semibold text-muted" style="background:var(--color-muted-bg);padding:2px 6px;border-radius:var(--radius-sm);">${formatPrice(p.price)}</span>
        </div>
        <div class="flex justify-between items-center mt-2">
          <span class="text-xs text-muted">${p.seller}, ⭐ ${p.rating} (${p.reviews})</span>
        </div>
      </div>
      <footer class="card__footer">
        <button class="btn btn--outline btn--sm" onclick="RELOOP.viewProduct(${p.id})">View</button>
        <button class="btn btn--primary btn--sm" onclick="RELOOP.addToCart(${p.id})">Add</button>
      </footer>
    </article>
  `;

  const renderProductGrid = (products, containerSel) => {
    const container = $(containerSel);
    if (!container) return;
    container.innerHTML = products.map(renderProductCard).join("");
  };

  // ─── Public API ────────────────────────────────────────────────────────
  return {
    state,
    $, $$, on, formatPrice,
    SAMPLE_CATEGORIES,
    SAMPLE_PRODUCTS,
    renderProductCard,
    renderProductGrid,
    validateForm,
    clearFieldErrors,
    initMobileNav,
    initAuthLinks,
    initLogout,
    viewProduct: (id) => { window.location.href = `product-details.html?id=${id}`; },
    addToCart: (id) => {
      const p = SAMPLE_PRODUCTS.find((x) => x.id === id);
      if (!p) return;
      state.cart.push(p);
      const badge = $(".nav__cart-count");
      if (badge) badge.textContent = state.cart.length;
      // toast
      const t = $("#toast");
      if (t) {
        t.textContent = `${p.title} added to cart`;
        t.classList.remove("hidden");
        setTimeout(() => t.classList.add("hidden"), 2000);
      }
    },
    setUser: (user) => {
      state.user = user;
      localStorage.setItem("reloop_user", JSON.stringify(user));
      initAuthLinks();
    },
    getUser: () => {
      if (!state.user) {
        const stored = localStorage.getItem("reloop_user");
        if (stored) {
          try { state.user = JSON.parse(stored); } catch {}
        }
      }
      return state.user;
    },
    init: () => {
      initMobileNav();
      const stored = localStorage.getItem("reloop_user");
      if (stored) {
        try { state.user = JSON.parse(stored); } catch {}
      }
      initAuthLinks();
      initLogout();
      // cart count from localStorage or state
      const badge = $(".nav__cart-count");
      if (badge) badge.textContent = state.cart.length;
    },
  };
})();

// Bootstrap on load
document.addEventListener("DOMContentLoaded", () => RELOOP.init());
