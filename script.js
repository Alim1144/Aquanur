// Основные элементы
const yearSpan = document.getElementById("year");
const productsGrid = document.getElementById("products-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

// Админ-панель
const adminOverlay = document.getElementById("admin-overlay");
const adminCloseBtn = document.getElementById("admin-close");
const adminAuthSection = document.getElementById("admin-auth-section");
const adminPanelSection = document.getElementById("admin-panel-section");
const adminPasswordInput = document.getElementById("admin-password");
const adminLoginBtn = document.getElementById("admin-login");
const adminProductsList = document.getElementById("admin-products-list");
const clearAllProductsBtn = document.getElementById("clear-all-products");
const footerAdminLink = document.getElementById("footer-admin-link");

// Форма товара
const productForm = document.getElementById("product-form");
const productIdInput = document.getElementById("product-id");
const productNameInput = document.getElementById("product-name");
const productCategorySelect = document.getElementById("product-category");
const productPriceInput = document.getElementById("product-price");
const productDescriptionInput = document.getElementById("product-description");
const productImageInput = document.getElementById("product-image");
const productImagePathInput = document.getElementById("product-image-path");
const productImagePreview = document.getElementById("product-image-preview");
const productResetBtn = document.getElementById("product-reset");
const imageStatus = document.getElementById("image-status");
const productSubmitBtn = productForm
  ? productForm.querySelector('button[type="submit"]')
  : null;

// Константы
const STORAGE_KEY = "akvanur_products_v1";
const ADMIN_PASS_KEY = "akvanur_admin_pass";

// !!! ВАЖНО: смените пароль ниже на свой и запомните его
const DEFAULT_ADMIN_PASSWORD = "Akvanur2026";
const SECTION_META = {
  pallet: { label: "Деревянные поддоны", order: 1 },
  "drink-15": { label: "Напитки 1,5 л", order: 2 },
  "drink-glass": { label: "Напитки в стекле", order: 3 },
  "drink-water": { label: "Минеральная вода", order: 4 },
  "drink-other": { label: "Другие напитки", order: 5 },
};
const DEFAULT_PRODUCTS = [
  {
    id: "default-euro-pallet",
    name: "Европаллет 1200x800",
    category: "pallet",
    section: "pallet",
    price: "500",
    description: "Стандартный деревянный европаллет для складской и транспортной логистики.",
    imagePath: "images/products/euro-pallet.png",
    imageDataUrl: "",
  },
  {
    id: "default-cherry-lemonade",
    name: "Вишневый лимонад",
    category: "drink",
    section: "drink-15",
    price: "40",
    description: "Газированный напиток с насыщенным вишневым вкусом.",
    imagePath: "images/products/cherry-lemonade.png",
    imageDataUrl: "",
  },
  {
    id: "default-orange-lemonade",
    name: "Апельсиновый лимонад",
    category: "drink",
    section: "drink-15",
    price: "40",
    description: "Освежающий апельсиновый лимонад в ПЭТ-бутылке.",
    imagePath: "images/products/orange-lemonade.png",
    imageDataUrl: "",
  },
  {
    id: "default-apple-lemonade",
    name: "Яблочный лимонад",
    category: "drink",
    section: "drink-15",
    price: "40",
    description: "Газированный яблочный лимонад со сбалансированным вкусом.",
    imagePath: "images/products/apple-lemonade.png",
    imageDataUrl: "",
  },
  {
    id: "default-mineral-water",
    name: "Минеральная вода",
    category: "drink",
    section: "drink-water",
    price: "40",
    description: "Минеральная газированная вода в стеклянной бутылке.",
    imagePath: "images/products/mineral-water.png",
    imageDataUrl: "",
  },
  {
    id: "default-tarhun-glass",
    name: "Тархун стекло",
    category: "drink",
    section: "drink-glass",
    price: "50",
    description: "Газированный напиток «Тархун» в стеклянной бутылке.",
    imagePath: "images/products/tarhun-glass.png",
    imageDataUrl: "",
  },
  {
    id: "default-tarhun-15l",
    name: "Тархун 1,5 л",
    category: "drink",
    section: "drink-15",
    price: "40",
    description: "Газированный напиток «Тархун» в ПЭТ-бутылке 1,5 л.",
    imagePath: "images/products/tarhun-15l.png",
    imageDataUrl: "",
  },
  {
    id: "default-mojito-15l",
    name: "Мохито 1,5 л",
    category: "drink",
    section: "drink-15",
    price: "40",
    description: "Освежающий газированный напиток «Мохито» 1,5 л.",
    imagePath: "images/products/mojito-15l.png",
    imageDataUrl: "",
  },
  {
    id: "default-pear-glass",
    name: "Груша стекло",
    category: "drink",
    section: "drink-glass",
    price: "50",
    description: "Газированный грушевый напиток в стеклянной бутылке.",
    imagePath: "images/products/pear-glass.png",
    imageDataUrl: "",
  },
  {
    id: "default-cola-15l",
    name: "Кола 1,5 л",
    category: "drink",
    section: "drink-15",
    price: "40",
    description: "Газированный напиток «Кола» в ПЭТ-бутылке 1,5 л.",
    imagePath: "images/products/cola-15l.png",
    imageDataUrl: "",
  },
  {
    id: "default-orange-glass",
    name: "Апельсиновый стекло",
    category: "drink",
    section: "drink-glass",
    price: "50",
    description: "Газированный апельсиновый напиток в стеклянной бутылке.",
    imagePath: "images/products/orange-glass.png",
    imageDataUrl: "",
  },
  {
    id: "default-pear-15l",
    name: "Грушевый 1,5 л",
    category: "drink",
    section: "drink-15",
    price: "40",
    description: "Газированный грушевый напиток в ПЭТ-бутылке 1,5 л.",
    imagePath: "images/products/pear-15l.png",
    imageDataUrl: "",
  },
];

// Плейсхолдеры для карточек без загруженного фото
const CATEGORY_PLACEHOLDER_TEXT = {
  pallet: "Поддоны",
  drink: "Напитки",
};

// Установка года в подвале
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Работа с localStorage
function loadProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (e) {
    console.error("Ошибка чтения каталога:", e);
    return [];
  }
}

function saveProducts(products) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    return true;
  } catch (e) {
    console.error("Ошибка сохранения каталога:", e);
    const isQuota =
      e && (e.name === "QuotaExceededError" || e.name === "NS_ERROR_DOM_QUOTA_REACHED");
    alert(
      isQuota
        ? "Не удалось сохранить каталог: переполнено хранилище браузера. Попробуйте уменьшить фото (или удалить несколько товаров) и сохранить снова."
        : "Не удалось сохранить каталог. Проверьте настройки браузера и попробуйте ещё раз."
    );
    return false;
  }
}

function getAdminPassword() {
  const saved = localStorage.getItem(ADMIN_PASS_KEY);
  return saved || DEFAULT_ADMIN_PASSWORD;
}

function ensureAdminPassword() {
  if (!localStorage.getItem(ADMIN_PASS_KEY)) {
    localStorage.setItem(ADMIN_PASS_KEY, DEFAULT_ADMIN_PASSWORD);
  }
}

function ensureDefaultProducts() {
  const products = loadProducts();
  if (products.length) return;
  saveProducts(DEFAULT_PRODUCTS);
}

function syncDefaultProductPrices() {
  const products = loadProducts();
  if (!products.length) return;

  const defaultsById = new Map(DEFAULT_PRODUCTS.map((item) => [item.id, item]));
  let changed = false;

  const synced = products.map((product) => {
    const base = defaultsById.get(product.id);
    if (!base) return product;

    const shouldUpdatePrice = String(product.price || "") !== String(base.price || "");
    if (!shouldUpdatePrice) return product;

    changed = true;
    return {
      ...product,
      price: base.price,
    };
  });

  const existingIds = new Set(synced.map((item) => item.id));
  DEFAULT_PRODUCTS.forEach((item) => {
    if (existingIds.has(item.id)) return;
    synced.push({ ...item });
    changed = true;
  });

  if (changed) {
    saveProducts(synced);
  }
}

function escapeSvgText(value) {
  return encodeURIComponent(String(value || ""));
}

function createPlaceholderImage(category, productName) {
  const label = CATEGORY_PLACEHOLDER_TEXT[category] || "Товар";
  const title = productName || "Фото товара";
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1a5c8f" />
          <stop offset="100%" stop-color="#07182f" />
        </linearGradient>
      </defs>
      <rect width="1200" height="900" fill="url(#g)" />
      <rect x="110" y="110" width="980" height="680" rx="40" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.25)" stroke-width="4" />
      <text x="600" y="430" text-anchor="middle" font-family="Arial, sans-serif" font-size="70" font-weight="700" fill="#d9f0ff">${escapeSvgText(
        label
      )}</text>
      <text x="600" y="510" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" fill="#b9d7f5">${escapeSvgText(
        title
      )}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function getProductImageSrc(product) {
  if (product.imagePath) return product.imagePath;
  if (product.imageDataUrl) return product.imageDataUrl;
  return createPlaceholderImage(product.category, product.name);
}

function inferProductSection(product) {
  if (product.category === "pallet") return "pallet";
  if (product.section && SECTION_META[product.section]) return product.section;

  const haystack = `${product.name || ""} ${product.description || ""}`.toLowerCase();
  if (haystack.includes("минераль")) return "drink-water";
  if (haystack.includes("стекло")) return "drink-glass";
  if (haystack.includes("1,5") || haystack.includes("1.5")) return "drink-15";
  return "drink-other";
}

function getProductSectionLabel(product) {
  const section = inferProductSection(product);
  return (SECTION_META[section] && SECTION_META[section].label) || "Продукция";
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const imgWrap = document.createElement("div");
  imgWrap.className = "product-card-image-wrapper";

  const img = document.createElement("img");
  img.className = "product-card-image";
  img.src = getProductImageSrc(product);
  img.alt = product.name || "Изображение товара";
  img.loading = "lazy";

  imgWrap.appendChild(img);
  card.appendChild(imgWrap);

  const category = document.createElement("div");
  category.className = "product-card-category";
  category.textContent = getProductSectionLabel(product);

  const name = document.createElement("h3");
  name.className = "product-card-name";
  name.textContent = product.name || "Без названия";

  const desc = document.createElement("p");
  desc.className = "product-card-description";
  desc.textContent = product.description || "Описание будет добавлено позже.";

  const footer = document.createElement("div");
  footer.className = "product-card-footer";

  const price = document.createElement("div");
  price.className = "product-card-price";
  price.textContent = product.price
    ? `${Number(product.price).toLocaleString("ru-RU", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      })} ₽`
    : "Цена по запросу";

  footer.appendChild(price);

  card.appendChild(category);
  card.appendChild(name);
  card.appendChild(desc);
  card.appendChild(footer);

  return card;
}

// Рендер каталога на главной
function renderCatalog(filter = "all") {
  if (!productsGrid) return;
  const products = loadProducts();

  productsGrid.innerHTML = "";

  const visible = products.filter((product) => {
    const section = inferProductSection(product);
    if (filter === "all") return true;
    if (filter === "pallet") return section === "pallet";
    return section === filter;
  });

  if (!visible.length) {
    const empty = document.createElement("div");
    empty.className = "products-empty";
    empty.textContent = "Каталог пока пуст. Добавьте товары через админ-панель.";
    productsGrid.appendChild(empty);
    return;
  }

  visible
    .slice()
    .sort((a, b) => {
      const sectionA = inferProductSection(a);
      const sectionB = inferProductSection(b);
      const orderA = (SECTION_META[sectionA] && SECTION_META[sectionA].order) || 999;
      const orderB = (SECTION_META[sectionB] && SECTION_META[sectionB].order) || 999;
      if (orderA !== orderB) return orderA - orderB;
      return String(a.name || "").localeCompare(String(b.name || ""), "ru");
    })
    .forEach((product) => {
      productsGrid.appendChild(createProductCard(product));
    });
}

// Фильтры каталога
if (filterButtons && filterButtons.length) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter") || "all";
      renderCatalog(filter);
    });
  });
}

// Админ-панель: отображение по хэшу
function checkAdminHash() {
  if (window.location.hash === "#admin") {
    openAdminOverlay({ setHash: false });
  }
}

function openAdminOverlay(options = { setHash: true }) {
  if (!adminOverlay) return;
  if (options.setHash) window.location.hash = "admin";
  adminOverlay.classList.remove("hidden");
  adminAuthSection.classList.remove("hidden");
  adminPanelSection.classList.add("hidden");
  adminPasswordInput.value = "";
  adminPasswordInput.focus();
}

function closeAdminOverlay() {
  if (!adminOverlay) return;
  adminOverlay.classList.add("hidden");
  window.location.hash = "";
}

// Аутентификация
function tryAdminLogin() {
  const inputPass = (adminPasswordInput.value || "").trim();
  if (!inputPass) {
    alert("Введите пароль администратора.");
    return;
  }

  const realPass = getAdminPassword();
  if (inputPass === realPass) {
    adminAuthSection.classList.add("hidden");
    adminPanelSection.classList.remove("hidden");
    renderAdminList();
  } else {
    alert("Неверный пароль. Попробуйте ещё раз.");
    adminPasswordInput.focus();
  }
}

// Работа с формой товара
function resetProductForm() {
  productIdInput.value = "";
  productNameInput.value = "";
  productCategorySelect.value = "pallet";
  productPriceInput.value = "";
  productDescriptionInput.value = "";
  if (productImagePathInput) productImagePathInput.value = "";
  productImageInput.value = "";
  productImagePreview.classList.add("hidden");
  productImagePreview.src = "";
  if (productImagePreview.dataset.imageDataUrl) {
    delete productImagePreview.dataset.imageDataUrl;
  }
  setImageStatus("", false);
}

function setImageStatus(text, isError) {
  if (!imageStatus) return;
  if (!text) {
    imageStatus.textContent = "";
    imageStatus.classList.add("hidden");
    imageStatus.classList.remove("error");
    return;
  }
  imageStatus.textContent = text;
  imageStatus.classList.remove("hidden");
  imageStatus.classList.toggle("error", Boolean(isError));
}

function setSubmitDisabled(disabled) {
  if (!productSubmitBtn) return;
  productSubmitBtn.disabled = disabled;
  productSubmitBtn.style.opacity = disabled ? "0.7" : "1";
  productSubmitBtn.style.cursor = disabled ? "not-allowed" : "pointer";
}

function optimizeImageDataUrl(dataUrl, maxDim = 1400, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      if (!w || !h) {
        reject(new Error("Bad image dimensions"));
        return;
      }

      const scale = Math.min(1, maxDim / Math.max(w, h));
      const nw = Math.max(1, Math.round(w * scale));
      const nh = Math.max(1, Math.round(h * scale));

      const canvas = document.createElement("canvas");
      canvas.width = nw;
      canvas.height = nh;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("No canvas context"));
        return;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, nw, nh);

      // JPEG обычно значительно легче и быстрее хранится в localStorage
      const out = canvas.toDataURL("image/jpeg", quality);
      resolve(out);
    };
    img.onerror = () => reject(new Error("Image load error"));
    img.src = dataUrl;
  });
}

function handleImageChange() {
  const file = productImageInput.files && productImageInput.files[0];
  if (!file) {
    productImagePreview.classList.add("hidden");
    productImagePreview.src = "";
    if (productImagePreview.dataset.imageDataUrl) {
      delete productImagePreview.dataset.imageDataUrl;
    }
    setImageStatus("", false);
    return;
  }

  const reader = new FileReader();
  reader.onload = async (e) => {
    const result = e.target && e.target.result;
    if (typeof result === "string") {
      try {
        setSubmitDisabled(true);
        setImageStatus("Обработка изображения…", false);

        const optimized = await optimizeImageDataUrl(result);
        productImagePreview.src = optimized;
        productImagePreview.classList.remove("hidden");
        productImagePreview.dataset.imageDataUrl = optimized;

        setImageStatus("Изображение загружено и оптимизировано.", false);
      } catch (err) {
        console.error("Ошибка обработки изображения:", err);
        // Фолбэк: сохраняем как есть
        productImagePreview.src = result;
        productImagePreview.classList.remove("hidden");
        productImagePreview.dataset.imageDataUrl = result;
        setImageStatus(
          "Изображение загружено без оптимизации (может занимать больше места).",
          true
        );
      } finally {
        setSubmitDisabled(false);
      }
    }
  };
  reader.readAsDataURL(file);
}

function handleProductSubmit(event) {
  event.preventDefault();
  const id = productIdInput.value || String(Date.now());

  const products = loadProducts();
  const existingIndex = products.findIndex((p) => p.id === id);

  const baseProduct = existingIndex >= 0 ? products[existingIndex] : {};

  const product = {
    id,
    name: productNameInput.value.trim(),
    category: productCategorySelect.value,
    section:
      (productCategorySelect.value === "pallet"
        ? "pallet"
        : inferProductSection({
            name: productNameInput.value.trim(),
            description: productDescriptionInput.value.trim(),
            category: productCategorySelect.value,
            section: baseProduct.section || "",
          })) || "drink-other",
    price: productPriceInput.value.trim(),
    description: productDescriptionInput.value.trim(),
    imagePath: productImagePathInput ? productImagePathInput.value.trim() : "",
    imageDataUrl:
      productImagePreview.dataset.imageDataUrl || baseProduct.imageDataUrl || "",
  };

  if (!product.name) {
    alert("Укажите название товара.");
    return;
  }

  if (existingIndex >= 0) {
    products[existingIndex] = product;
  } else {
    products.push(product);
  }

  const ok = saveProducts(products);
  if (!ok) return;
  renderCatalog(getCurrentFilter());
  renderAdminList();
  resetProductForm();
}

function getCurrentFilter() {
  const active = document.querySelector(".filter-btn.active");
  if (!active) return "all";
  return active.getAttribute("data-filter") || "all";
}

// Рендер списка в админке
function renderAdminList() {
  if (!adminProductsList) return;
  const products = loadProducts();
  adminProductsList.innerHTML = "";

  if (!products.length) {
    const empty = document.createElement("div");
    empty.style.padding = "10px 14px";
    empty.style.fontSize = "13px";
    empty.style.color = "#afc2f4";
    empty.textContent = "Каталог пуст. Добавьте первый товар с помощью формы слева.";
    adminProductsList.appendChild(empty);
    return;
  }

  products.forEach((product) => {
    const item = document.createElement("div");
    item.className = "admin-product-item";

    const meta = document.createElement("div");
    meta.className = "admin-product-meta";

    const name = document.createElement("div");
    name.className = "admin-product-name";
    name.textContent = product.name || "Без названия";

    const extra = document.createElement("div");
    extra.className = "admin-product-extra";
    const categoryText =
      product.category === "pallet"
        ? "Поддоны"
        : getProductSectionLabel(product);
    const priceText = product.price ? `${product.price} ₽` : "цена по запросу";
    extra.textContent = `${categoryText} • ${priceText}`;

    meta.appendChild(name);
    meta.appendChild(extra);

    const actions = document.createElement("div");
    actions.className = "admin-product-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.textContent = "Редактировать";
    editBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      fillFormForEdit(product);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Удалить";
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteProduct(product.id);
    });

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    item.appendChild(meta);
    item.appendChild(actions);

    item.addEventListener("click", () => fillFormForEdit(product));

    adminProductsList.appendChild(item);
  });
}

function fillFormForEdit(product) {
  productIdInput.value = product.id;
  productNameInput.value = product.name || "";
  productCategorySelect.value = product.category || "pallet";
  productPriceInput.value = product.price || "";
  productDescriptionInput.value = product.description || "";
  if (productImagePathInput) {
    productImagePathInput.value = product.imagePath || "";
  }

  if (product.imageDataUrl) {
    productImagePreview.src = product.imageDataUrl;
    productImagePreview.classList.remove("hidden");
    productImagePreview.dataset.imageDataUrl = product.imageDataUrl;
  } else {
    productImagePreview.classList.add("hidden");
    productImagePreview.src = "";
    delete productImagePreview.dataset.imageDataUrl;
  }
}

function deleteProduct(id) {
  if (!confirm("Удалить этот товар из каталога?")) return;
  const products = loadProducts().filter((p) => p.id !== id);
  saveProducts(products);
  renderCatalog(getCurrentFilter());
  renderAdminList();
}

function clearAllProducts() {
  if (
    !confirm(
      "Вы уверены, что хотите полностью очистить каталог? Это действие нельзя отменить."
    )
  ) {
    return;
  }
  saveProducts([]);
  renderCatalog(getCurrentFilter());
  renderAdminList();
  resetProductForm();
}

// Навешиваем обработчики
if (adminCloseBtn) {
  adminCloseBtn.addEventListener("click", closeAdminOverlay);
}

if (adminLoginBtn) {
  adminLoginBtn.addEventListener("click", tryAdminLogin);
}

if (adminPasswordInput) {
  adminPasswordInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      tryAdminLogin();
    }
  });
}

if (productForm) {
  productForm.addEventListener("submit", handleProductSubmit);
}

if (productImageInput) {
  productImageInput.addEventListener("change", handleImageChange);
}

if (productResetBtn) {
  productResetBtn.addEventListener("click", resetProductForm);
}

if (clearAllProductsBtn) {
  clearAllProductsBtn.addEventListener("click", clearAllProducts);
}

// Закрытие админки по Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !adminOverlay.classList.contains("hidden")) {
    closeAdminOverlay();
  }
});

// Открытие админки по хэшу и секретному сочетанию клавиш
window.addEventListener("hashchange", checkAdminHash);
document.addEventListener("keydown", (e) => {
  // Ctrl + Shift + A — альтернативное скрытое открытие
  if (e.ctrlKey && e.shiftKey && (e.key === "A" || e.key === "Ф")) {
    openAdminOverlay({ setHash: true });
  }
});

if (footerAdminLink) {
  footerAdminLink.addEventListener("click", (e) => {
    // ссылку оставляем, но сразу открываем оверлей для более плавного UX
    e.preventDefault();
    openAdminOverlay({ setHash: true });
  });
}

// Инициализация
ensureAdminPassword();
ensureDefaultProducts();
syncDefaultProductPrices();
renderCatalog("all");
checkAdminHash();

