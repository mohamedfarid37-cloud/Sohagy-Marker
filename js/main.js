const currentPage = document.body.dataset.page;
const DELIVERY_FEE = 30;

const qs = (s, root = document) => root.querySelector(s);
const qsa = (s, root = document) => [...root.querySelectorAll(s)];

const getCategoryInfo = key => categories[key] || { label: key, icon: "🏬" };
const getCart = () => JSON.parse(localStorage.getItem("marketCart") || "[]");
const setCart = cart => localStorage.setItem("marketCart", JSON.stringify(cart));
const setStoreId = id => localStorage.setItem("storeId", String(id));
const getStoreId = () => Number(localStorage.getItem("storeId") || stores[0].id);

function formatPrice(value) {
  return `${value.toFixed(0)} ج.م`;
}

function getAllProducts() {
  return stores.flatMap(store => store.products.map(product => ({ ...product, storeId: store.id, storeName: store.name, category: store.category })));
}

function normalize(text = "") {
  return text.toString().trim().toLowerCase();
}

function searchStoresAndProducts(query) {
  const term = normalize(query);
  if (!term) return stores;
  return stores.filter(store => {
    const categoryLabel = getCategoryInfo(store.category).label;
    const storeText = `${store.name} ${store.slogan} ${store.location} ${categoryLabel}`;
    const productText = store.products.map(p => `${p.name} ${p.type} ${p.note}`).join(" ");
    return normalize(`${storeText} ${productText}`).includes(term);
  });
}

function buildSuggestions(query) {
  const term = normalize(query);
  if (term.length < 2) return [];

  const storeMatches = stores
    .filter(store => normalize(`${store.name} ${store.slogan} ${store.location}`).includes(term))
    .slice(0, 4)
    .map(store => ({
      label: store.name,
      sub: `${getCategoryInfo(store.category).label} • ${store.location}`,
      action: () => openStore(store.id)
    }));

  const productMatches = getAllProducts()
    .filter(product => normalize(`${product.name} ${product.type} ${product.note} ${product.storeName}`).includes(term))
    .slice(0, 5)
    .map(product => ({
      label: product.name,
      sub: `${product.storeName} • ${product.type}`,
      action: () => {
        setStoreId(product.storeId);
        window.location.href = currentPage === "home" ? "pages/store.html" : "store.html";
      }
    }));

  const merged = [...storeMatches, ...productMatches];
  const seen = new Set();
  return merged.filter(item => {
    const key = `${item.label}-${item.sub}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 7);
}

function attachSuggestionUI(input, box, onEnter) {
  if (!input || !box) return;
  let activeIndex = -1;

  const render = () => {
    const items = buildSuggestions(input.value);
    if (!items.length) {
      box.innerHTML = "";
      box.classList.remove("active");
      activeIndex = -1;
      return;
    }
    box.innerHTML = items.map((item, index) => `
      <div class="suggestion-item ${index === activeIndex ? "active" : ""}" data-index="${index}">
        <div>
          <strong>${item.label}</strong>
          <small>${item.sub}</small>
        </div>
        <span>↵</span>
      </div>
    `).join("");
    box.classList.add("active");

    qsa(".suggestion-item", box).forEach(el => {
      el.addEventListener("mousedown", e => {
        e.preventDefault();
        const index = Number(el.dataset.index);
        items[index].action();
      });
    });
  };

  input.addEventListener("input", render);
  input.addEventListener("focus", render);
  input.addEventListener("keydown", e => {
    const options = qsa(".suggestion-item", box);
    if (e.key === "ArrowDown" && options.length) {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % options.length;
      render();
    } else if (e.key === "ArrowUp" && options.length) {
      e.preventDefault();
      activeIndex = activeIndex <= 0 ? options.length - 1 : activeIndex - 1;
      render();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const items = buildSuggestions(input.value);
      if (items.length && activeIndex >= 0) items[activeIndex].action();
      else onEnter(input.value);
      box.classList.remove("active");
    } else if (e.key === "Escape") {
      box.classList.remove("active");
    }
  });

  document.addEventListener("click", e => {
    if (!box.contains(e.target) && e.target !== input) box.classList.remove("active");
  });
}

function openStore(id) {
  setStoreId(id);
  window.location.href = currentPage === "home" ? "pages/store.html" : "store.html";
}

function goToStores(query = "") {
  localStorage.setItem("marketSearchQuery", normalize(query));
  localStorage.removeItem("marketCategory");
  window.location.href = currentPage === "home" ? "pages/stores.html" : "stores.html";
}

function updateCartBadge() {
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  qsa("#cartCountBadge").forEach(badge => badge.textContent = count);
}

function showToast(message) {
  const toast = qs("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function addToCart(storeId, productId) {
  const store = stores.find(s => s.id === storeId);
  const product = store?.products.find(p => p.id === productId);
  if (!store || !product) return;
  const cart = getCart();
  const existing = cart.find(item => item.productId === productId);
  if (existing) existing.qty += 1;
  else cart.push({ storeId, storeName: store.name, productId, name: product.name, price: product.price, imageHint: product.imageHint, qty: 1 });
  setCart(cart);
  updateCartBadge();
  showToast("تمت إضافة المنتج للسلة");
}

function changeQty(productId, delta) {
  const cart = getCart().map(item => item.productId === productId ? { ...item, qty: item.qty + delta } : item).filter(item => item.qty > 0);
  setCart(cart);
  renderCartPage();
  updateCartBadge();
}

function removeFromCart(productId) {
  setCart(getCart().filter(item => item.productId !== productId));
  renderCartPage();
  updateCartBadge();
}

function sortStores(list, sortBy) {
  const copy = [...list];
  if (sortBy === "name") return copy.sort((a, b) => a.name.localeCompare(b.name, "ar"));
  if (sortBy === "rating") return copy.sort((a, b) => b.rating - a.rating);
  if (sortBy === "products") return copy.sort((a, b) => b.products.length - a.products.length);
  return copy.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);
}

function storeCardHTML(store) {
  const category = getCategoryInfo(store.category);
  return `
    <article class="store-card reveal">
      <div class="store-top">
        <div class="logo-badge">${store.logoText}</div>
        <div>
          <h3>${store.name}</h3>
          <p>${store.slogan}</p>
        </div>
      </div>
      <div class="store-meta">
        <span class="chip">${category.icon} ${category.label}</span>
        <span class="chip">⭐ ${store.rating}</span>
      </div>
      <div class="store-tags">
        <span class="tag">${store.location}</span>
        <span class="tag">${store.eta}</span>
        <span class="tag">${store.products.length} منتج</span>
      </div>
      <div class="store-actions">
        <button class="primary-btn open-store-btn" data-id="${store.id}" type="button">عرض المحل</button>
        <button class="ghost-btn filter-store-btn" data-query="${store.name}" type="button">بحث مشابه</button>
      </div>
    </article>
  `;
}

function productCardHTML(store, product) {
  return `
    <article class="product-card reveal">
      <div class="product-head">
        <div class="product-thumb">${product.imageHint}</div>
        <span class="chip">${product.type}</span>
      </div>
      <h3>${product.name}</h3>
      <p>${product.note}</p>
      <div class="product-meta">
        <span>${store.name}</span>
        <strong class="product-price">${formatPrice(product.price)}</strong>
      </div>
      <div class="product-actions">
        <button class="primary-btn add-to-cart-btn" data-store-id="${store.id}" data-product-id="${product.id}" type="button">أضف للسلة</button>
      </div>
    </article>
  `;
}

function bindStoreCardActions(root = document) {
  qsa(".open-store-btn", root).forEach(btn => btn.onclick = () => openStore(Number(btn.dataset.id)));
  qsa(".filter-store-btn", root).forEach(btn => btn.onclick = () => goToStores(btn.dataset.query));
}

function bindAddToCartActions(root = document) {
  qsa(".add-to-cart-btn", root).forEach(btn => {
    btn.onclick = () => addToCart(Number(btn.dataset.storeId), Number(btn.dataset.productId));
  });
}

function renderQuickCategories() {
  const wrap = qs("#quickCategories");
  if (!wrap) return;
  wrap.innerHTML = Object.entries(categories).map(([key, item]) => `
    <button class="quick-cat" type="button" data-category="${key}">
      <div class="icon-badge">${item.icon}</div>
      <div>
        <b>${item.label}</b>
        <span>عرض المحلات</span>
      </div>
    </button>
  `).join("");
  qsa(".quick-cat", wrap).forEach(btn => btn.onclick = () => {
    localStorage.setItem("marketCategory", btn.dataset.category);
    localStorage.setItem("marketSearchQuery", "");
    window.location.href = currentPage === "home" ? "pages/stores.html" : "stores.html";
  });
}

function initHomePage() {
  const featured = qs("#featuredStores");
  const totalStores = qs("#homeStoresCount");
  const totalProducts = qs("#homeProductsCount");
  const searchInput = qs("#mainSearch");
  const searchSuggestions = qs("#searchSuggestions");
  const searchBtn = qs("#searchBtn");

  renderQuickCategories();
  if (featured) {
    featured.innerHTML = stores.filter(store => store.featured).slice(0, 4).map(storeCardHTML).join("");
    bindStoreCardActions(featured);
  }
  if (totalStores) totalStores.textContent = stores.length;
  if (totalProducts) totalProducts.textContent = getAllProducts().length;
  attachSuggestionUI(searchInput, searchSuggestions, goToStores);
  searchBtn?.addEventListener("click", () => goToStores(searchInput?.value || ""));
}

function initStoresPage() {
  const searchInput = qs("#searchInput");
  const suggestions = qs("#storeSuggestions");
  const categoryFilter = qs("#categoryFilter");
  const sortFilter = qs("#sortFilter");
  const container = qs("#storesContainer");
  const resultsCount = qs("#resultsCount");
  const clearBtn = qs("#clearFiltersBtn");

  if (!container) return;

  Object.entries(categories).forEach(([key, item]) => {
    categoryFilter?.insertAdjacentHTML("beforeend", `<option value="${key}">${item.label}</option>`);
  });

  searchInput.value = localStorage.getItem("marketSearchQuery") || "";
  categoryFilter.value = localStorage.getItem("marketCategory") || "all";

  const render = () => {
    let list = searchStoresAndProducts(searchInput.value);
    if (categoryFilter.value !== "all") list = list.filter(store => store.category === categoryFilter.value);
    list = sortStores(list, sortFilter?.value || "featured");

    resultsCount.textContent = `${list.length} محل`;
    container.innerHTML = list.length ? list.map(storeCardHTML).join("") : `<div class="empty-state"><div class="empty-icon">🔎</div><h2>لا توجد نتائج</h2><p>جرّب كلمة بحث أو قسم مختلف.</p></div>`;
    bindStoreCardActions(container);
    localStorage.setItem("marketSearchQuery", normalize(searchInput.value));
    localStorage.setItem("marketCategory", categoryFilter.value);
  };

  attachSuggestionUI(searchInput, suggestions, value => {
    localStorage.setItem("marketSearchQuery", normalize(value));
    render();
  });
  searchInput?.addEventListener("input", render);
  categoryFilter?.addEventListener("change", render);
  sortFilter?.addEventListener("change", render);
  clearBtn?.addEventListener("click", () => {
    searchInput.value = "";
    categoryFilter.value = "all";
    sortFilter.value = "featured";
    localStorage.setItem("marketSearchQuery", "");
    localStorage.setItem("marketCategory", "all");
    render();
  });
  render();
}

function initStorePage() {
  const store = stores.find(s => s.id === getStoreId()) || stores[0];
  const hero = qs("#storeHero");
  const productsContainer = qs("#productsContainer");
  const productTypeFilter = qs("#productTypeFilter");
  const productSearch = qs("#productSearch");
  if (!hero || !productsContainer || !productTypeFilter) return;

  const category = getCategoryInfo(store.category);
  hero.innerHTML = `
    <div class="store-main">
      <span class="section-kicker">${category.icon} ${category.label}</span>
      <h1>${store.name}</h1>
      <p>${store.slogan}</p>
      <div class="chips-row">
        <span class="chip">⭐ ${store.rating}</span>
        <span class="chip">${store.location}</span>
        <span class="chip">${store.eta}</span>
        <span class="chip">${store.products.length} منتج</span>
      </div>
      <div class="store-actions">
        <a class="ghost-btn" href="stores.html">رجوع للمحلات</a>
        <a class="primary-btn" href="cart.html">عرض السلة</a>
      </div>
    </div>
    <div class="store-cover-large">${store.coverHint}</div>
  `;

  [...new Set(store.products.map(product => product.type))].forEach(type => {
    productTypeFilter.insertAdjacentHTML("beforeend", `<option value="${type}">${type}</option>`);
  });

  const renderProducts = () => {
    const term = normalize(productSearch?.value || "");
    const type = productTypeFilter.value;
    let list = store.products;
    if (type !== "all") list = list.filter(product => product.type === type);
    if (term) list = list.filter(product => normalize(`${product.name} ${product.type} ${product.note}`).includes(term));
    productsContainer.innerHTML = list.length ? list.map(product => productCardHTML(store, product)).join("") : `<div class="empty-state"><div class="empty-icon">📦</div><h2>لا توجد منتجات</h2><p>جرّب نوع مختلف أو ابحث بكلمة ثانية.</p></div>`;
    bindAddToCartActions(productsContainer);
  };

  productTypeFilter.addEventListener("change", renderProducts);
  productSearch?.addEventListener("input", renderProducts);
  renderProducts();
}

function renderCartPage() {
  if (currentPage !== "cart") return;
  const itemsWrap = qs("#cartItemsContainer");
  const empty = qs("#emptyCartState");
  const summaryItems = qs("#summaryItems");
  const summaryTotal = qs("#summaryTotal");
  const summaryFinal = qs("#summaryFinal");
  const checkoutBtn = qs("#checkoutBtn");
  const clearBtn = qs("#clearCartBtn");
  if (!itemsWrap || !empty) return;

  const cart = getCart();
  if (!cart.length) {
    itemsWrap.innerHTML = "";
    empty.classList.remove("hidden");
  } else {
    empty.classList.add("hidden");
    itemsWrap.innerHTML = cart.map(item => `
      <article class="cart-item">
        <div class="cart-item-head">
          <div class="store-top">
            <div class="product-thumb">${item.imageHint}</div>
            <div>
              <h3>${item.name}</h3>
              <p>${item.storeName}</p>
            </div>
          </div>
          <strong class="product-price">${formatPrice(item.price * item.qty)}</strong>
        </div>
        <div class="store-meta">
          <div class="qty-controls">
            <button type="button" class="qty-minus" data-id="${item.productId}">-</button>
            <strong>${item.qty}</strong>
            <button type="button" class="qty-plus" data-id="${item.productId}">+</button>
          </div>
          <button type="button" class="ghost-btn small remove-item" data-id="${item.productId}">حذف</button>
        </div>
      </article>
    `).join("");

    qsa(".qty-minus", itemsWrap).forEach(btn => btn.onclick = () => changeQty(Number(btn.dataset.id), -1));
    qsa(".qty-plus", itemsWrap).forEach(btn => btn.onclick = () => changeQty(Number(btn.dataset.id), 1));
    qsa(".remove-item", itemsWrap).forEach(btn => btn.onclick = () => removeFromCart(Number(btn.dataset.id)));
  }

  const itemsCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  if (summaryItems) summaryItems.textContent = itemsCount;
  if (summaryTotal) summaryTotal.textContent = formatPrice(subtotal);
  if (summaryFinal) summaryFinal.textContent = formatPrice(subtotal + DELIVERY_FEE);

  checkoutBtn?.addEventListener("click", () => {
    if (!getCart().length) return showToast("السلة فاضية");
    showToast("الطلب جاهز كنسخة تجريبية");
  });
  clearBtn?.addEventListener("click", () => {
    setCart([]);
    renderCartPage();
    updateCartBadge();
    showToast("تم تفريغ السلة");
  });
}

function initMenu() {
  const toggle = qs("#menuToggle");
  const nav = qs("#navLinks");
  toggle?.addEventListener("click", () => nav?.classList.toggle("open"));
  qsa("#navLinks a").forEach(link => link.addEventListener("click", () => nav?.classList.remove("open")));
}

function initApp() {
  updateCartBadge();
  initMenu();
  if (currentPage === "home") initHomePage();
  if (currentPage === "stores") initStoresPage();
  if (currentPage === "store") initStorePage();
  if (currentPage === "cart") renderCartPage();
}

document.addEventListener("DOMContentLoaded", initApp);
