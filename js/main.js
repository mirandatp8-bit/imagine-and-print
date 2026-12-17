/* ==========================================================
   IMAGINE&PRINT - JAVASCRIPT PRINCIPAL (único JS)
   ----------------------------------------------------------
   Contiene:
   1. Datos de productos (un único array para Inicio y Tienda)
   2. Utilidades y puntero personalizado interactivo
   3. Carrito (localStorage, panel, contador)
   4. Menú móvil
   5. Animaciones al hacer scroll
   6. Inicio: render de productos destacados
   7. Tienda: render, filtros y categorías
   8. Simulador 3D (Three.js)
   9. Contacto: validación y envío simulado
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initCustomCursor();
  initCart();
  initMobileMenu();
  initScrollReveal();
  renderFeaturedProducts();
  initShop();
  initSimulator();
  initContactForm();
});

/* =========================
   1. DATOS DE PRODUCTOS
   =========================
   Un único array para toda la web (Inicio y Tienda).
   - featured: true => aparece en "Los favoritos" de Inicio.
   - image: ruta del producto en images/. Si alguna imagen faltase o
     no cargase, sustituirImagenRota() muestra el placeholder indicado
     en `placeholder` sin romper la tarjeta ni el carrito.
*/
const PRODUCTS = [
  { id: "p1",  name: "Astronauta Orbit",      category: "Coleccionables", price: 31.90, image: "images/astronauta-orbit.png",       placeholder: "ph-1",  featured: false, tagClass: "tag-morado" },
  { id: "p2",  name: "Robot N-01",            category: "Coleccionables", price: 39.90, image: "images/robot-n01.png",              placeholder: "ph-2",  featured: false, tagClass: "tag-morado" },
  { id: "p3",  name: "Calaveras Pop",         category: "Halloween",      price: 28.50, image: "images/calaveras-pop.png",          placeholder: "ph-3",  featured: false, tagClass: "tag-coral" },
  { id: "p4",  name: "Villa Fantasma",        category: "Halloween",      price: 46.90, image: "images/villa-fantasma.png",         placeholder: "ph-4",  featured: false, tagClass: "tag-coral" },
  { id: "p5",  name: "Colección Mini Pop",    category: "Coleccionables", price: 24.90, image: "images/mini-pop.png",               placeholder: "ph-5",  featured: true,  tagClass: "tag-lima" },
  { id: "p6",  name: "Jarrón Twist",          category: "Decoración",     price: 36.00, image: "images/jarron-twist.png",           placeholder: "ph-6",  featured: true,  tagClass: "tag-morado" },
  { id: "p7",  name: "Set Wave",              category: "Hogar",          price: 42.50, image: "images/set-wave.png",               placeholder: "ph-7",  featured: true,  tagClass: "tag-coral" },
  { id: "p8",  name: "Jarrón Helix",          category: "Decoración",     price: 29.90, image: "images/jarron-helix.png",           placeholder: "ph-8",  featured: false, tagClass: "tag-morado" },
  { id: "p9",  name: "Bosque de Invierno",    category: "Navidad",        price: 34.90, image: "images/bosque-invierno.png",        placeholder: "ph-9",  featured: false, tagClass: "tag-cian" },
  { id: "p10", name: "Lámpara Jack",          category: "Halloween",      price: 26.90, image: "images/lampara-jack.png",           placeholder: "ph-10", featured: false, tagClass: "tag-coral" },
  { id: "p11", name: "Guardianes Blue",       category: "Coleccionables", price: 32.50, image: "images/guardianes-blue.png",        placeholder: "ph-11", featured: false, tagClass: "tag-morado" },
  { id: "p12", name: "Araña Neon",            category: "Halloween",      price: 21.90, image: "images/arana-neon.png",             placeholder: "ph-12", featured: false, tagClass: "tag-coral" },
  { id: "p13", name: "Dragón Orbe Rubí",      category: "Coleccionables", price: 42.90, image: "images/dragon-orbe-rubi.png",       placeholder: "ph-13", featured: true,  tagClass: "tag-lima" },
  { id: "p14", name: "Dragón Articulado",     category: "Coleccionables", price: 27.90, image: "images/dragon-articulado.png",      placeholder: "ph-14", featured: false, tagClass: "tag-lima" },
  { id: "p15", name: "Castillo Pixel",        category: "Coleccionables", price: 44.90, image: "images/castillo-pixel.png",         placeholder: "ph-15", featured: false, tagClass: "tag-cian" },
  { id: "p16", name: "Portavelas Aurora",     category: "Decoración",     price: 29.90, image: "images/portavelas-aurora.png",      placeholder: "ph-16", featured: false, tagClass: "tag-coral" },
  { id: "p17", name: "Espejo Halo Solar",     category: "Decoración",     price: 39.90, image: "images/espejo-halo-solar.png",      placeholder: "ph-17", featured: false, tagClass: "tag-lima" },
  { id: "p18", name: "Maceta Autorriego Orbit", category: "Hogar",        price: 26.90, image: "images/maceta-autorriego-orbit.png", placeholder: "ph-18", featured: false, tagClass: "tag-cian" },
  { id: "p19", name: "Lámpara Luna Creciente", category: "Hogar",         price: 41.90, image: "images/lampara-luna-creciente.png",  placeholder: "ph-19", featured: false, tagClass: "tag-morado" },
  { id: "p20", name: "Renos Luminosos",       category: "Navidad",        price: 32.90, image: "images/renos-luminosos.png",        placeholder: "ph-20", featured: false, tagClass: "tag-lima" },
  { id: "p21", name: "Pueblo Navideño Mini",  category: "Navidad",        price: 36.90, image: "images/pueblo-navideno-mini.png",   placeholder: "ph-21", featured: false, tagClass: "tag-coral" },
  { id: "p22", name: "Calabaza Giratoria",    category: "Halloween",      price: 23.90, image: "images/calabaza-giratoria.png",     placeholder: "ph-22", featured: false, tagClass: "tag-cian" },
  { id: "p23", name: "Organizador Aurora",    category: "Oficina",        price: 24.90, image: "images/organizador-aurora.png",     placeholder: "ph-23", featured: false, tagClass: "tag-lima" },
  { id: "p24", name: "Portalápices Bauhaus",  category: "Oficina",        price: 17.90, image: "images/portalapices-bauhaus.png",   placeholder: "ph-24", featured: false, tagClass: "tag-morado" },
  { id: "p25", name: "Soporte Móvil Flex",    category: "Oficina",        price: 21.90, image: "images/soporte-movil-flex.png",     placeholder: "ph-25", featured: false, tagClass: "tag-coral" },
  { id: "p26", name: "Estación de Carga Nórdica", category: "Oficina",    price: 34.90, image: "images/estacion-carga-nordica.png", placeholder: "ph-26", featured: false, tagClass: "tag-cian" }
];

/* =========================
   2. UTILIDADES
   ========================= */
function formatPrice(value) {
  return Number(value).toFixed(2).replace(".", ",") + " €";
}
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
function uid() {
  return "c_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
}

/* Si una imagen prevista aún no existe, se sustituye por su placeholder.
   El listener en fase de captura también detecta errores de <img>. */
function sustituirImagenRota(event) {
  const img = event.target;
  if (!(img instanceof HTMLImageElement)) return;

  if (img.classList.contains("product-img")) {
    const placeholder = document.createElement("div");
    placeholder.className = "product-placeholder " + (img.dataset.placeholder || "ph-1");
    placeholder.setAttribute("role", "img");
    placeholder.setAttribute("aria-label", "Imagen pendiente: " + img.alt);

    const text = document.createElement("span");
    text.className = "product-placeholder-inner";
    text.textContent = "Imagen pendiente";
    text.appendChild(document.createElement("br"));
    text.appendChild(document.createTextNode(img.alt));
    placeholder.appendChild(text);
    img.replaceWith(placeholder);
  }

  if (img.classList.contains("cart-item-thumb")) {
    const placeholder = document.createElement("div");
    placeholder.className = "cart-item-thumb cart-item-thumb-placeholder";
    placeholder.setAttribute("aria-hidden", "true");
    img.replaceWith(placeholder);
  }
}
document.addEventListener("error", sustituirImagenRota, true);

/* Puntero personalizado interactivo (todas las páginas).
   - Punto central que sigue al ratón y anillo con retardo suave.
   - Crece sobre elementos interactivos, se adapta a campos de texto
     y al canvas 3D, y suelta pequeñas chispas al moverse.
   - Solo con puntero fino y sin prefers-reduced-motion; en táctil
     no se crea nada y se conserva el comportamiento normal. */
function initCustomCursor() {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!finePointer.matches || reducedMotion.matches) return;

  document.body.classList.add("has-custom-cursor");

  const ring = document.createElement("span");
  ring.className = "cursor-ring";
  ring.setAttribute("aria-hidden", "true");
  ring.appendChild(document.createElement("i"));

  const dot = document.createElement("span");
  dot.className = "cursor-dot";
  dot.setAttribute("aria-hidden", "true");
  dot.appendChild(document.createElement("i"));

  document.body.appendChild(ring);
  document.body.appendChild(dot);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let lastSparkX = mouseX;
  let lastSparkY = mouseY;
  let lastSparkTime = 0;

  const interactiveSelector = "a, button, input, select, textarea, label, [data-add-to-cart], .product-card, .category-card, .material-card, .segmented-btn, .color-swatch, .sim-icon-btn, .filter-btn";
  const sparkColors = ["#D7FF3F", "#8B5CF6", "#FF7A59", "#5CE1E6"];

  function spawnSpark(x, y) {
    if (document.querySelectorAll(".cursor-spark").length >= 26) return;
    const spark = document.createElement("span");
    spark.className = "cursor-spark";
    spark.setAttribute("aria-hidden", "true");
    spark.style.left = x + "px";
    spark.style.top = y + "px";
    spark.style.background = sparkColors[Math.floor(Math.random() * sparkColors.length)];
    spark.style.setProperty("--dx", (Math.random() * 36 - 18).toFixed(1) + "px");
    spark.style.setProperty("--dy", (Math.random() * 22 + 10).toFixed(1) + "px");
    document.body.appendChild(spark);
    window.setTimeout(() => spark.remove(), 750);
  }

  // Muestra u oculta el puntero personalizado (p. ej. al salir de la ventana)
  function setVisible(value) {
    ring.classList.toggle("is-visible", value);
    dot.classList.toggle("is-visible", value);
  }

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;

    mouseX = event.clientX;
    mouseY = event.clientY;
    setVisible(true);
    dot.style.transform = "translate3d(" + mouseX + "px," + mouseY + "px,0)";

    const target = event.target instanceof Element ? event.target : null;
    const isText = Boolean(target && target.closest('input[type="text"], textarea'));
    const isInteractive = Boolean(target && target.closest(interactiveSelector));
    const isCanvas = Boolean(target && target.closest("canvas"));

    ring.classList.toggle("is-text", isText);
    dot.classList.toggle("is-text", isText);
    ring.classList.toggle("is-hover", isInteractive && !isText);
    ring.classList.toggle("is-grabbing", isCanvas && event.buttons > 0);

    const now = performance.now();
    const moved = Math.hypot(mouseX - lastSparkX, mouseY - lastSparkY);
    if (moved > 30 && now - lastSparkTime > 55) {
      spawnSpark(mouseX, mouseY);
      lastSparkX = mouseX;
      lastSparkY = mouseY;
      lastSparkTime = now;
    }
  }, { passive: true });

  window.addEventListener("pointerdown", (event) => {
    ring.classList.add("is-pressed");
    const target = event.target instanceof Element ? event.target : null;
    if (target && target.closest("canvas")) ring.classList.add("is-grabbing");
  }, { passive: true });

  window.addEventListener("pointerup", () => {
    ring.classList.remove("is-pressed", "is-grabbing");
  }, { passive: true });

  window.addEventListener("blur", () => setVisible(false));
  document.documentElement.addEventListener("mouseleave", () => setVisible(false));

  // Bucle suave solo para el anillo (el punto se mueve al instante)
  (function animateCursor() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = "translate3d(" + ringX.toFixed(1) + "px," + ringY.toFixed(1) + "px,0)";
    requestAnimationFrame(animateCursor);
  })();
}

/* =========================
   3. CARRITO (localStorage)
   ========================= */
const CART_KEY = "imagineprint_cart";

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) { return []; }
}
function saveCart(cart) {
  // Si el almacenamiento está bloqueado (modo privado, cuota llena…),
  // se ignora el error para no interrumpir la navegación.
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* el carrito seguirá solo en memoria */ }
}
function cartCount(cart) { return cart.reduce((s, it) => s + (Number(it.qty) || 0), 0); }
function cartTotal(cart) { return cart.reduce((s, it) => s + (Number(it.price) || 0) * (Number(it.qty) || 0), 0); }

function updateCartBadge() {
  const cart = getCart();
  const count = cartCount(cart);
  const badge = document.getElementById("cart-count");
  const titleCount = document.getElementById("cart-title-count");
  if (badge) badge.textContent = count;
  if (titleCount) titleCount.textContent = count;
}

function renderCart() {
  const cart = getCart();
  const emptyEl = document.getElementById("cart-empty");
  const itemsEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  const checkoutBtn = document.getElementById("cart-checkout");
  if (!emptyEl || !itemsEl || !totalEl || !checkoutBtn) return;

  updateCartBadge();
  totalEl.textContent = formatPrice(cartTotal(cart));

  if (cart.length === 0) {
    emptyEl.style.display = "flex";
    itemsEl.classList.remove("has-items");
    itemsEl.innerHTML = "";
    checkoutBtn.disabled = true;
    return;
  }

  emptyEl.style.display = "none";
  itemsEl.classList.add("has-items");
  checkoutBtn.disabled = false;

  itemsEl.innerHTML = cart.map(item => {
    const configHtml = item.config ? `<p class="cart-item-config">${escapeHTML(item.config)}</p>` : "";
    const thumbHtml = item.image
      ? `<img class="cart-item-thumb" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}">`
      : `<div class="cart-item-thumb cart-item-thumb-placeholder" aria-hidden="true"></div>`;
    return `
      <div class="cart-item" data-cart-id="${escapeHTML(item.cartId)}">
        ${thumbHtml}
        <div class="cart-item-main">
          <p class="cart-item-name">${escapeHTML(item.name)}</p>
          <p class="cart-item-price">${formatPrice(item.price)}</p>
          ${configHtml}
          <div class="cart-qty" aria-label="Cantidad">
            <button class="cart-qty-btn" data-action="dec" aria-label="Reducir cantidad">−</button>
            <span class="cart-qty-num">${Number(item.qty) || 1}</span>
            <button class="cart-qty-btn" data-action="inc" aria-label="Aumentar cantidad">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-action="remove" aria-label="Eliminar ${escapeHTML(item.name)}">Eliminar</button>
      </div>`;
  }).join("");
}

function addToCart(product) {
  const cart = getCart();
  // Productos normales (sin config) se agrupan; los del simulador (con config) se añaden como línea nueva
  if (!product.config) {
    const existing = cart.find(it => it.id === product.id && !it.config);
    if (existing) { existing.qty += 1; saveCart(cart); renderCart(); openCart(); return; }
  }
  cart.push({
    cartId: uid(),
    id: product.id || uid(),
    name: product.name,
    price: Number(product.price),
    qty: 1,
    image: product.image || null,
    config: product.config || null
  });
  saveCart(cart);
  renderCart();
  openCart();
}

function handleCartAction(cartId, action) {
  const cart = getCart();
  const index = cart.findIndex(it => it.cartId === cartId);
  if (index === -1) return;
  if (action === "inc") cart[index].qty += 1;
  else if (action === "dec") { cart[index].qty -= 1; if (cart[index].qty <= 0) cart.splice(index, 1); }
  else if (action === "remove") cart.splice(index, 1);
  saveCart(cart);
  renderCart();
}

function openCart() {
  const overlay = document.getElementById("cart-overlay");
  if (!overlay) return;
  overlay.classList.add("is-open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("cart-open");
  renderCart();
}
function closeCart() {
  const overlay = document.getElementById("cart-overlay");
  if (!overlay) return;
  overlay.classList.remove("is-open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("cart-open");
}

function initCart() {
  const trigger = document.getElementById("cart-trigger");
  const overlay = document.getElementById("cart-overlay");
  const closeBtn = document.getElementById("cart-close");
  const itemsEl = document.getElementById("cart-items");
  const checkoutBtn = document.getElementById("cart-checkout");

  if (trigger) trigger.addEventListener("click", openCart);
  if (closeBtn) closeBtn.addEventListener("click", closeCart);
  if (overlay) overlay.addEventListener("click", (e) => { if (e.target === overlay) closeCart(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });

  if (itemsEl) {
    itemsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const itemEl = btn.closest(".cart-item");
      if (!itemEl) return;
      handleCartAction(itemEl.dataset.cartId, btn.dataset.action);
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (checkoutBtn.disabled) return;
      alert("¡Gracias! Este es un proyecto de demostración. El pedido no se procesa realmente.");
    });
  }
  renderCart();
}

/* =========================
   4. MENÚ MÓVIL
   ========================= */
function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  // Al volver a escritorio (>992px, el breakpoint del menú) se cierra el menú móvil
  window.addEventListener("resize", () => {
    if (window.innerWidth > 992) {
      nav.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* =========================
   5. ANIMACIONES AL HACER SCROLL
   ========================= */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (elements.length === 0) return;
  if (!("IntersectionObserver" in window)) {
    elements.forEach(el => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach(el => observer.observe(el));
}

/* =========================
   6. INICIO: PRODUCTOS DESTACADOS
   ========================= */
function productCardHTML(product) {
  const mediaInner = product.image
    ? `<img class="product-img" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" data-placeholder="${escapeHTML(product.placeholder || "ph-1")}">`
    : `
      <!-- Respaldo: solo se usa si un producto no tuviera imagen asignada -->
      <div class="product-placeholder ${escapeHTML(product.placeholder || "ph-1")}" role="img" aria-label="Imagen pendiente: ${escapeHTML(product.name)}">
        <span class="product-placeholder-inner">Imagen pendiente<br>${escapeHTML(product.name)}</span>
      </div>`;

  return `
    <article class="product-card" data-product-id="${escapeHTML(product.id)}" data-category="${escapeHTML(product.category)}">
      <div class="product-media">
        <span class="product-tag ${escapeHTML(product.tagClass || "tag-lima")}">${escapeHTML(product.category)}</span>
        ${mediaInner}
        <button class="product-add" data-add-to-cart="${escapeHTML(product.id)}" aria-label="Añadir ${escapeHTML(product.name)} al carrito">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 8V6a6 6 0 1 1 12 0v2" stroke="currentColor" stroke-width="1.6"/>
            <path d="M3 8h18l-1 13H4L3 8Z" stroke="currentColor" stroke-width="1.6"/>
          </svg>
        </button>
      </div>
      <div class="product-info">
        <div class="product-info-row">
          <h3 class="product-name">${escapeHTML(product.name)}</h3>
          <p class="product-price">${formatPrice(product.price)}</p>
        </div>
        <p class="product-meta">IMPRESO BAJO PEDIDO</p>
      </div>
    </article>`;
}

function renderFeaturedProducts() {
  const container = document.getElementById("featured-products");
  if (!container) return;
  const featured = PRODUCTS.filter(p => p.featured);
  container.innerHTML = featured.map(productCardHTML).join("");
  container.addEventListener("click", onProductAddClick);
}

function onProductAddClick(e) {
  const btn = e.target.closest("[data-add-to-cart]");
  if (!btn) return;
  const id = btn.getAttribute("data-add-to-cart");
  const product = PRODUCTS.find(p => p.id === id);
  if (product) addToCart({ id: product.id, name: product.name, price: product.price, image: product.image });
}

/* =========================
   7. TIENDA: RENDER Y FILTROS
   ========================= */
function initShop() {
  const grid = document.getElementById("shop-products");
  if (!grid) return;

  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const categoryCards = Array.from(document.querySelectorAll("[data-category-filter]"));
  const countEl = document.getElementById("shop-count");

  function renderShop(filter) {
    const list = filter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
    grid.innerHTML = list.map(productCardHTML).join("");
    if (countEl) {
      const n = list.length;
      countEl.textContent = n + " " + (n === 1 ? "PRODUCTO" : "PRODUCTOS");
    }
    filterButtons.forEach(btn => {
      const isActive = btn.dataset.filter === filter;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
    grid.classList.remove("is-filtering");
    void grid.offsetWidth;
    grid.classList.add("is-filtering");
  }

  filterButtons.forEach(btn => btn.addEventListener("click", () => renderShop(btn.dataset.filter)));

  categoryCards.forEach(card => {
    card.addEventListener("click", () => {
      const cat = card.dataset.categoryFilter;
      renderShop(cat);
      const target = document.getElementById("shop-listing");
      if (target) {
        const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 78;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 10;
        window.scrollTo({ top: top, behavior: "smooth" });
      }
    });
  });

  grid.addEventListener("click", onProductAddClick);
  renderShop("all");
}

/* =========================
   8. SIMULADOR 3D (Three.js)
   =========================
   - Solo se ejecuta si existe #simulador-3d.
   - Carga Three.js dinámicamente desde CDN (no crea archivos nuevos).
   - Permite girar 360° (OrbitControls), zoom, auto-rotación, wireframe,
     cambio de modelo/material/color/tamaño/calidad/relleno/acabado/extras,
     carga de STL y cálculo de precio en tiempo real.
*/
function initSimulator() {
  const root = document.getElementById("simulador-3d");
  if (!root) return;

  // Referencias UI
  const canvas = document.getElementById("sim-canvas");
  const wrap = document.getElementById("sim-canvas-wrap");
  const glow = document.getElementById("sim-glow");
  const modelSelect = document.getElementById("sim-model");
  const uploadWrap = document.getElementById("sim-upload-wrap");
  const stlInput = document.getElementById("sim-stl-input");
  const stlName = document.getElementById("sim-stl-name");
  const materialCards = Array.from(document.querySelectorAll("[data-material]"));
  const colorSwatches = Array.from(document.querySelectorAll("[data-color]"));
  const sizeInput = document.getElementById("sim-size");
  const sizeValue = document.getElementById("size-value");
  const qualityBtns = Array.from(document.querySelectorAll("[data-quality]"));
  const infillInput = document.getElementById("sim-infill");
  const infillValue = document.getElementById("infill-value");
  const finishBtns = Array.from(document.querySelectorAll("[data-finish]"));
  const extraBase = document.getElementById("extra-base");
  const extraPaint = document.getElementById("extra-paint");
  const extraText = document.getElementById("extra-text");
  const extraTextValue = document.getElementById("extra-text-value");
  const widthEl = document.getElementById("sim-width");
  const heightEl = document.getElementById("sim-height");
  const priceEl = document.getElementById("sim-price");
  const addBtn = document.getElementById("sim-add-cart");
  const resetBtn = document.getElementById("sim-reset-view");
  const rotateBtn = document.getElementById("sim-toggle-rotate");
  const wireBtn = document.getElementById("sim-toggle-wire");

  // Estado del configurador
  const state = {
    model: "organic",
    material: "PLA",
    color: "#8B5CF6",
    sizeCm: 18,
    quality: "estandar",
    infill: 20,
    finish: "mate",
    base: false,
    paint: false,
    text: false,
    textValue: "",
    autoRotate: true,
    wireframe: false,
    customGeometry: null,
    customName: null
  };

  let THREE, OrbitControls, STLLoader;
  let renderer, scene, camera, controls;
  let mainMesh = null;
  let baseMesh = null;
  let shadowMesh = null;
  let currentObject = null;
  const BASE_UNIT = 1.8;

  // Carga dinámica de Three.js usando el importmap de simulador.html
  // (solo se ejecuta en esta página; no crea archivos nuevos).
  Promise.all([
    import("three"),
    import("three/addons/controls/OrbitControls.js"),
    import("three/addons/loaders/STLLoader.js")
  ]).then(([threeMod, controlsMod, stlMod]) => {
    THREE = threeMod;
    OrbitControls = controlsMod.OrbitControls;
    STLLoader = stlMod.STLLoader;
    setupScene();
    buildModel(state.model);
    syncUI();
    updatePrice();
    bindEvents();
    animate();
  }).catch((err) => {
    console.error("Error cargando Three.js:", err);
    if (wrap) {
      wrap.innerHTML = '<p style="padding:40px;text-align:center;color:#666;">No se pudo cargar el visor 3D. Comprueba tu conexión a internet.</p>';
    }
  });

  function getWrapSize() {
    const rect = wrap.getBoundingClientRect();
    return { width: Math.max(320, Math.floor(rect.width)), height: Math.max(320, Math.floor(rect.height)) };
  }

  function setupScene() {
    scene = new THREE.Scene();
    // Sin color de fondo opaco: se ve el halo de color detrás de la pieza.

    const { width, height } = getWrapSize();
    camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(3.2, 2.6, 4.2);

    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    if (renderer.outputColorSpace !== undefined) renderer.outputColorSpace = THREE.SRGBColorSpace;

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const key = new THREE.DirectionalLight(0xffffff, 1.05); key.position.set(4, 6, 5); scene.add(key);
    const fill = new THREE.DirectionalLight(0xffffff, 0.45); fill.position.set(-5, 2, 4); scene.add(fill);
    const rim = new THREE.DirectionalLight(0xded7ff, 0.5); rim.position.set(-3, 4, -4); scene.add(rim);

    shadowMesh = createShadow();
    shadowMesh.position.y = -0.01;
    scene.add(shadowMesh);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 8;
    controls.target.set(0, 0.9, 0);
    controls.autoRotate = state.autoRotate;
    controls.autoRotateSpeed = 1.4;
    controls.update();

    window.addEventListener("resize", () => {
      if (!renderer || !camera) return;
      const s = getWrapSize();
      camera.aspect = s.width / s.height;
      camera.updateProjectionMatrix();
      renderer.setSize(s.width, s.height, false);
    });
  }

  function createShadow() {
    const size = 256;
    const c = document.createElement("canvas");
    c.width = size; c.height = size;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(size/2, size/2, size*0.1, size/2, size/2, size*0.5);
    g.addColorStop(0, "rgba(0,0,0,0.28)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g; ctx.fillRect(0,0,size,size);
    const texture = new THREE.CanvasTexture(c);
    const mat = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false });
    const geo = new THREE.PlaneGeometry(3.2, 3.2);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    return mesh;
  }

  function getMaterial() {
    const matSettings = {
      PLA:    { roughness: 0.72, metalness: 0.05, clearcoat: 0.0,  clearcoatRoughness: 0.4 },
      PETG:   { roughness: 0.38, metalness: 0.08, clearcoat: 0.25, clearcoatRoughness: 0.25 },
      Resina: { roughness: 0.16, metalness: 0.04, clearcoat: 0.7,  clearcoatRoughness: 0.12 }
    };
    const finishSettings = {
      mate:      { roughnessAdd: 0.18,  metalness: 0.04, clearcoat: 0.0 },
      brillo:    { roughnessAdd: -0.18, metalness: 0.06, clearcoat: 0.6 },
      metalizado:{ roughnessAdd: -0.05, metalness: 0.72, clearcoat: 0.35 }
    };
    const base = matSettings[state.material] || matSettings.PLA;
    const fin = finishSettings[state.finish] || finishSettings.mate;
    let metalness = (state.finish === "metalizado") ? fin.metalness : base.metalness;
    let roughness = Math.min(1, Math.max(0.06, base.roughness + fin.roughnessAdd));
    let clearcoat = (state.finish === "mate") ? 0.0 : Math.max(base.clearcoat, fin.clearcoat);

    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(state.color),
      roughness, metalness, clearcoat,
      clearcoatRoughness: state.finish === "brillo" ? 0.08 : 0.25,
      wireframe: state.wireframe
    });
  }

  function makeOrganicBlob() {
    const geo = new THREE.SphereGeometry(1, 96, 96);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const n = 0.18 * Math.sin(v.x * 2.2 + v.y * 1.3)
              + 0.14 * Math.cos(v.y * 2.6 + v.z * 1.8)
              + 0.10 * Math.sin(v.z * 2.0 + v.x * 2.4);
      const taper = 1 - (v.y * 0.12);
      v.multiplyScalar((1 + n) * taper);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }

  function makeVase() {
    const points = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = t * 1.9;
      let r = 0.55 + 0.25 * Math.sin(t * Math.PI) - 0.12 * Math.sin(t * Math.PI * 2.2);
      if (t > 0.75) r += (t - 0.75) * 0.45;
      if (t < 0.08) r = 0.45 + t * 1.2;
      points.push(new THREE.Vector2(r, y));
    }
    const geo = new THREE.LatheGeometry(points, 96);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const angle = Math.atan2(v.z, v.x);
      const wave = 1 + 0.06 * Math.sin(angle * 6 + v.y * 2.2);
      v.x *= wave; v.z *= wave;
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }

  function makeGeometry(type) {
    switch (type) {
      case "organic":  return makeOrganicBlob();
      case "vase":     return makeVase();
      case "sphere":   return new THREE.SphereGeometry(0.95, 64, 64);
      case "cube":     return new THREE.BoxGeometry(1.4, 1.4, 1.4, 4, 4, 4);
      case "torus":    return new THREE.TorusGeometry(0.85, 0.35, 32, 100);
      case "knot":     return new THREE.TorusKnotGeometry(0.65, 0.24, 180, 24, 2, 3);
      case "pyramid":  return new THREE.ConeGeometry(1.0, 1.7, 4, 1);
      case "cylinder": return new THREE.CylinderGeometry(0.75, 0.85, 1.7, 64, 1, false);
      default:         return new THREE.SphereGeometry(0.95, 48, 48);
    }
  }

  function disposeObject(obj) {
    obj.traverse((child) => {
      if (child.isMesh) {
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          if (Array.isArray(child.material)) child.material.forEach(m => m.dispose());
          else child.material.dispose();
        }
      }
    });
  }

  function placeOnFloor(mesh) {
    mesh.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(mesh);
    mesh.position.y -= box.min.y;
    mesh.position.y += 0.01;
  }

  function normalizeAndPlace(mesh, type) {
    mesh.geometry.computeBoundingBox();
    const box = mesh.geometry.boundingBox;
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    mesh.scale.setScalar(BASE_UNIT / maxDim);

    if (type === "pyramid") mesh.rotation.set(0, Math.PI * 0.15, 0);
    else if (type === "knot") mesh.rotation.set(0.2, 0.4, 0);
    else if (type === "torus") mesh.rotation.set(0.5, 0.2, 0);
    else mesh.rotation.set(0, 0.25, 0);

    placeOnFloor(mesh);
  }

  function updateShadow() {
    if (!shadowMesh || !mainMesh) return;
    mainMesh.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(mainMesh);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxXZ = Math.max(size.x, size.z);
    const s = Math.max(1.2, maxXZ * 1.35);
    shadowMesh.scale.set(s, s, 1);
  }

  function fitScaleAndMeasures() {
    if (!mainMesh) return;
    const targetHeightUnits = (state.sizeCm / 18) * 1.8;
    mainMesh.updateMatrixWorld(true);
    let box = new THREE.Box3().setFromObject(mainMesh);
    let size = new THREE.Vector3();
    box.getSize(size);
    const currentH = size.y || 1;
    mainMesh.scale.multiplyScalar(targetHeightUnits / currentH);
    placeOnFloor(mainMesh);

    if (baseMesh) {
      mainMesh.updateMatrixWorld(true);
      box = new THREE.Box3().setFromObject(mainMesh);
      baseMesh.position.y = box.min.y - 0.09;
    }

    mainMesh.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(mainMesh);
    box.getSize(size);
    const unitsToCm = state.sizeCm / (size.y || 1);
    const widthCm = size.x * unitsToCm;
    const heightCm = size.y * unitsToCm;
    if (widthEl) widthEl.textContent = formatCm(widthCm) + " cm";
    if (heightEl) heightEl.textContent = formatCm(heightCm) + " cm";
    updateShadow();
  }

  function formatCm(v) {
    const rounded = Math.round(v * 10) / 10;
    return String(rounded.toFixed(rounded % 1 === 0 ? 0 : 1)).replace(".", ",");
  }

  function buildModel(type) {
    if (currentObject) {
      scene.remove(currentObject);
      disposeObject(currentObject);
      currentObject = null; mainMesh = null; baseMesh = null;
    }

    const group = new THREE.Group();

    if (type === "custom" && state.customGeometry) {
      const geo = state.customGeometry.clone();
      geo.center();
      geo.computeVertexNormals();
      mainMesh = new THREE.Mesh(geo, getMaterial());
      normalizeAndPlace(mainMesh, type);
      group.add(mainMesh);
    } else {
      const geo = makeGeometry(type);
      mainMesh = new THREE.Mesh(geo, getMaterial());
      normalizeAndPlace(mainMesh, type);
      group.add(mainMesh);
    }

    if (state.base) {
      const baseGeo = new THREE.CylinderGeometry(0.95, 1.05, 0.16, 64);
      const baseMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.6, metalness: 0.1, wireframe: state.wireframe });
      baseMesh = new THREE.Mesh(baseGeo, baseMat);
      const box = new THREE.Box3().setFromObject(mainMesh);
      baseMesh.position.y = box.min.y - 0.09;
      group.add(baseMesh);
    }

    currentObject = group;
    scene.add(currentObject);
    fitScaleAndMeasures();
    updateShadow();
  }

  // Recrea el material con el color/material/acabado/malla actuales y lo aplica a la pieza
  function applyMaterialToModel() {
    if (!mainMesh) return;
    const mat = getMaterial();
    mat.wireframe = state.wireframe;
    mainMesh.material.dispose();
    mainMesh.material = mat;
    if (baseMesh) baseMesh.material.wireframe = state.wireframe;
  }
  /* ---- Precio y eventos del simulador ---- */

  // Fórmula de precio (explicada):
  // - Precio base según modelo.
  // - Factor de tamaño: (altura / 18) ^ 1.6 (aproxima que el volumen crece más que la altura).
  // - Multiplicador por material: PLA 1.0, PETG 1.2, Resina 1.6.
  // - Multiplicador por calidad: Rápida 0.9, Estándar 1.0, Detalle 1.3.
  // - Extra por relleno: de 0€ (10%) a 6€ (100%).
  // - Extras fijos: peana +3€, pintado a mano +8€, texto grabado +4€ (si hay texto).
  // - Calibración: se ajusta para que la config por defecto salga ~24,40 €.
  //   (Figura orgánica, PLA, 18cm, Estándar, 20%, mate, sin extras)
  function calculatePrice() {
    const baseByModel = {
      organic: 14.0, vase: 15.0, sphere: 11.0, cube: 12.0,
      torus: 13.0, knot: 16.0, pyramid: 11.5, cylinder: 12.5, custom: 16.0
    };
    const materialMul = { PLA: 1.0, PETG: 1.2, Resina: 1.6 };
    const qualityMul  = { rapida: 0.9, estandar: 1.0, detalle: 1.3 };

    const base = baseByModel[state.model] ?? 14.0;
    const sizeFactor = Math.pow(state.sizeCm / 18, 1.6);
    const mat = materialMul[state.material] ?? 1.0;
    const qual = qualityMul[state.quality] ?? 1.0;
    const infillExtra = ((state.infill - 10) / 90) * 6;

    let extras = 0;
    if (state.base) extras += 3.0;
    if (state.paint) extras += 8.0;
    if (state.text && state.textValue.trim().length > 0) extras += 4.0;

    // Calibración para que el defecto (14 * 1 * 1 * 1) + 0.67 relleno = 24,40 €
    const calibration = 1.6952;
    let price = (base * sizeFactor * mat * qual * calibration) + infillExtra + extras;
    return Math.round(price * 100) / 100;
  }

  function updatePrice() {
    const price = calculatePrice();
    if (priceEl) {
      priceEl.textContent = formatPrice(price);
      // Pequeña animación al cambiar el precio
      priceEl.classList.remove("is-updating");
      void priceEl.offsetWidth;
      priceEl.classList.add("is-updating");
      setTimeout(() => priceEl.classList.remove("is-updating"), 180);
    }
  }

  function updateGlow() {
    if (!glow) return;
    const hex = state.color;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    glow.style.background = `radial-gradient(circle, rgba(${r},${g},${b},0.55) 0%, rgba(${r},${g},${b},0.18) 35%, rgba(${r},${g},${b},0.0) 72%)`;
  }

  // Refleja el estado inicial en la interfaz: valores, extra de texto y halo de color
  function syncUI() {
    if (sizeValue) sizeValue.textContent = state.sizeCm + " cm";
    if (infillValue) infillValue.textContent = state.infill + "%";
    if (extraTextValue) extraTextValue.hidden = !state.text;
    updateGlow();
  }

  function bindEvents() {
    // Modelo
    modelSelect.addEventListener("change", () => {
      state.model = modelSelect.value;
      const isCustom = state.model === "custom";
      uploadWrap.hidden = !isCustom;
      if (isCustom) {
        if (state.customGeometry) { buildModel("custom"); updatePrice(); }
        else { stlName.textContent = "Selecciona un archivo .STL para cargarlo."; }
      } else {
        buildModel(state.model);
        updatePrice();
      }
    });

    // Cargar STL
    stlInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (!file.name.toLowerCase().endsWith(".stl")) {
        stlName.textContent = "Formato no válido. Usa un archivo .STL.";
        return;
      }
      stlName.textContent = "Cargando: " + file.name;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const geometry = new STLLoader().parse(ev.target.result);
          state.customGeometry = geometry;
          state.customName = file.name;
          state.model = "custom";
          modelSelect.value = "custom";
          buildModel("custom");
          stlName.textContent = "Cargado: " + file.name;
          updatePrice();
        } catch (err) {
          console.error(err);
          stlName.textContent = "No se pudo leer el STL. Prueba con otro archivo.";
        }
      };
      // Si la lectura del archivo falla (permisos, archivo ilegible…), se avisa en la interfaz
      reader.onerror = () => { stlName.textContent = "No se pudo leer el archivo. Prueba con otro STL."; };
      reader.readAsArrayBuffer(file);
    });

    // Material
    materialCards.forEach(btn => {
      btn.addEventListener("click", () => {
        materialCards.forEach(b => { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        state.material = btn.dataset.material;
        applyMaterialToModel();
        updatePrice();
      });
    });

    // Color
    colorSwatches.forEach(btn => {
      btn.addEventListener("click", () => {
        colorSwatches.forEach(b => { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        state.color = btn.dataset.color;
        applyMaterialToModel();
        updateGlow();
      });
    });

    // Tamaño
    sizeInput.addEventListener("input", () => {
      state.sizeCm = Number(sizeInput.value);
      if (sizeValue) sizeValue.textContent = state.sizeCm + " cm";
      fitScaleAndMeasures();
      updatePrice();
    });

    // Calidad
    qualityBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        qualityBtns.forEach(b => { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        state.quality = btn.dataset.quality;
        updatePrice();
      });
    });

    // Relleno
    infillInput.addEventListener("input", () => {
      state.infill = Number(infillInput.value);
      if (infillValue) infillValue.textContent = state.infill + "%";
      updatePrice();
    });

    // Acabado
    finishBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        finishBtns.forEach(b => { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        state.finish = btn.dataset.finish;
        applyMaterialToModel();
      });
    });

    // Extras
    extraBase.addEventListener("change", () => { state.base = extraBase.checked; buildModel(state.model); updatePrice(); });
    extraPaint.addEventListener("change", () => { state.paint = extraPaint.checked; updatePrice(); });
    extraText.addEventListener("change", () => {
      state.text = extraText.checked;
      extraTextValue.hidden = !state.text;
      if (state.text) extraTextValue.focus();
      if (!state.text) { state.textValue = ""; extraTextValue.value = ""; }
      updatePrice();
    });
    extraTextValue.addEventListener("input", () => { state.textValue = extraTextValue.value; updatePrice(); });

    // Botones del visor: reiniciar vista, giro automático y modo malla
    resetBtn.addEventListener("click", () => {
      controls.target.set(0, 0.9, 0);
      camera.position.set(3.2, 2.6, 4.2);
      controls.update();
    });
    rotateBtn.addEventListener("click", () => {
      state.autoRotate = !state.autoRotate;
      controls.autoRotate = state.autoRotate;
      rotateBtn.classList.toggle("is-active", state.autoRotate);
      rotateBtn.setAttribute("aria-pressed", String(state.autoRotate));
    });
    wireBtn.addEventListener("click", () => {
      state.wireframe = !state.wireframe;
      wireBtn.classList.toggle("is-active", state.wireframe);
      wireBtn.setAttribute("aria-pressed", String(state.wireframe));
      applyMaterialToModel();
    });

    // Añadir al carrito
    addBtn.addEventListener("click", () => {
      const modelNames = {
        organic: "Figura orgánica", vase: "Jarrón ondulado", sphere: "Esfera",
        cube: "Cubo redondeado", torus: "Toroide", knot: "Nudo",
        pyramid: "Pirámide", cylinder: "Cilindro / Maceta",
        custom: state.customName ? ("STL: " + state.customName) : "Modelo personalizado (STL)"
      };
      const name = modelNames[state.model] || "Figura 3D";
      const parts = [
        "Modelo: " + name,
        "Material: " + state.material,
        "Color: " + state.color,
        "Tamaño: " + state.sizeCm + " cm",
        "Calidad: " + state.quality,
        "Relleno: " + state.infill + "%",
        "Acabado: " + state.finish
      ];
      if (state.base) parts.push("Extra: peana");
      if (state.paint) parts.push("Extra: pintado a mano");
      if (state.text && state.textValue.trim()) parts.push('Texto: "' + state.textValue.trim() + '"');

      addToCart({
        id: "sim-" + Date.now(),
        name: "Pieza personalizada",
        price: calculatePrice(),
        image: null,
        config: parts.join(" · ")
      });
    });
  }

  function animate() {
    requestAnimationFrame(animate);
    if (controls) controls.update();
    if (renderer && scene && camera) renderer.render(scene, camera);
  }
}
/* =========================
   9. CONTACTO: VALIDACIÓN Y ENVÍO
   ========================= */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  // IDs reales en contacto.html
  const nameInput = document.getElementById("cf-name");
  const emailInput = document.getElementById("cf-email");
  const subjectInput = document.getElementById("cf-subject");
  const messageInput = document.getElementById("cf-message");
  const fileInput = document.getElementById("cf-file");
  const fileNameEl = document.getElementById("file-name");
  const successEl = document.getElementById("form-success");

  const allowedExt = [".stl", ".obj", ".3mf", ".zip"];
  const maxSize = 20 * 1024 * 1024; // 20 MB

  // Muestra u oculta el error bajo un campo (data-error-for="idDelCampo")
  function setError(input, message) {
    const field = input.closest(".form-field, .file-drop");
    const errorEl = form.querySelector('[data-error-for="' + input.id + '"]');
    if (errorEl) errorEl.textContent = message;
    if (field) field.classList.toggle("is-invalid", Boolean(message));
  }

  function validateFile() {
    setError(fileInput, "");
    const file = fileInput.files && fileInput.files[0];
    if (!file) return true; // opcional

    const extension = file.name.split(".").pop().toLowerCase();
    const okExt = allowedExt.includes("." + extension);
    if (!okExt) {
      setError(fileInput, "Formato no válido. Usa STL, OBJ, 3MF o ZIP.");
      if (fileNameEl) fileNameEl.textContent = "";
      return false;
    }
    if (file.size > maxSize) {
      setError(fileInput, "El archivo supera los 20 MB.");
      if (fileNameEl) fileNameEl.textContent = "";
      return false;
    }
    if (fileNameEl) fileNameEl.textContent = "Archivo: " + file.name;
    return true;
  }

  fileInput.addEventListener("change", validateFile);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (successEl) successEl.hidden = true;

    const required = [
      { input: nameInput, message: "Escribe tu nombre." },
      { input: emailInput, message: "Escribe tu email." },
      { input: subjectInput, message: "Escribe un asunto." },
      { input: messageInput, message: "Cuéntanos tu proyecto." }
    ];

    let valid = true;
    required.forEach(({ input, message }) => {
      const value = input.value.trim();
      setError(input, "");
      if (!value) {
        setError(input, message);
        valid = false;
      } else if (input === emailInput && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setError(input, "Email no válido.");
        valid = false;
      }
    });

    if (!validateFile()) valid = false;
    if (!valid) return;

    // Sin servidor real: confirmamos en la página y limpiamos el formulario
    if (successEl) successEl.hidden = false;
    form.reset();
    if (fileNameEl) fileNameEl.textContent = "";
  });
}
