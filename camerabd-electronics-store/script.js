const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("product-search");
const filterGroup = document.getElementById("filter-group");
const resultCount = document.getElementById("result-count");
const emptyState = document.getElementById("empty-state");
const resetFilters = document.getElementById("reset-filters");
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.querySelector(".main-nav");

let activeFilter = "all";
let activeSearch = "";

const formatPrice = (amount) => `৳${Number(amount).toLocaleString("en-BD")}`;

function productCard(product, index) {
  const highlights = product.highlights.slice(0, 3).map((item) => `<li>${item}</li>`).join("");
  const discount = product.previousPrice > product.price
    ? Math.round((1 - product.price / product.previousPrice) * 100)
    : null;

  return `
    <article class="product-card" style="--card-index:${index}">
      <div class="product-visual">
        <span class="product-badge">${product.badge}</span>
        ${discount ? `<span class="discount-badge">-${discount}%</span>` : ""}
        <img src="${product.image}" alt="${product.imageAlt}" loading="lazy" />
        <div class="image-brand">${product.brand}</div>
      </div>
      <div class="product-info">
        <div class="product-category">${product.categoryLabel}</div>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <ul class="product-highlights">${highlights}</ul>
        <div class="product-card-bottom">
          <div class="price-block">
            <strong>${formatPrice(product.price)}</strong>
            ${product.previousPrice ? `<del>${formatPrice(product.previousPrice)}</del>` : ""}
          </div>
          <a class="product-link" href="${product.link}" target="_blank" rel="sponsored noopener noreferrer" aria-label="View ${product.name} on Star Tech">View offer <span aria-hidden="true">↗</span></a>
        </div>
        <div class="retailer-note"><span class="retailer-dot"></span> Available through Star Tech <span class="external-mark">↗</span></div>
      </div>
    </article>
  `;
}

function renderProducts() {
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeFilter === "all" || product.category === activeFilter;
    const searchContent = `${product.name} ${product.brand} ${product.categoryLabel} ${product.description} ${product.highlights.join(" ")}`.toLowerCase();
    const matchesSearch = searchContent.includes(activeSearch);
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = filteredProducts.map(productCard).join("");
  resultCount.textContent = `Showing ${filteredProducts.length} of ${PRODUCTS.length} products`;
  emptyState.hidden = filteredProducts.length !== 0;
  productGrid.hidden = filteredProducts.length === 0;

  // Keep broken remote images from leaving empty image boxes.
  productGrid.querySelectorAll(".product-visual img").forEach((img) => {
    img.addEventListener("error", () => {
      img.classList.add("image-unavailable");
      img.alt = "Product image unavailable — open the retailer listing to view the product image";
      img.removeAttribute("src");
    }, { once: true });
  });
}

filterGroup.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  filterGroup.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip === button));
  renderProducts();
});

searchInput.addEventListener("input", () => {
  activeSearch = searchInput.value.trim().toLowerCase();
  renderProducts();
});

resetFilters.addEventListener("click", () => {
  activeFilter = "all";
  activeSearch = "";
  searchInput.value = "";
  filterGroup.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.filter === "all"));
  renderProducts();
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  mainNav.classList.toggle("nav-open", !isOpen);
});

mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  mainNav.classList.remove("nav-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}));

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== searchInput && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) searchInput.blur();
});

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
