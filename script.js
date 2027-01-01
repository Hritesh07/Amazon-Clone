const products = [
  {
    name: "Wireless Headphones",
    oldPrice: 69.99,
    price: 49.99,
    category: "Electronics",
    rating: 4.6,
    image: "images/wireless-headphones.svg",
    imageAlt: "Illustration of black Wireless Headphones with amber accents",
    description: "Comfortable over-ear headphones with clear sound and long battery life."
  },
  {
    name: "Smart Watch",
    price: 89.99,
    category: "Electronics",
    rating: 4.3,
    image: "images/smart-watch.svg",
    imageAlt: "Illustration of a dark Smart Watch displaying the time 10:09",
    description: "Track your steps, heart rate, and notifications right from your wrist."
  },
  {
    name: "Bluetooth Speaker",
    oldPrice: 49.99,
    price: 34.99,
    category: "Electronics",
    rating: 4.8,
    image: "images/bluetooth-speaker.svg",
    imageAlt: "Illustration of a portable Bluetooth Speaker with wireless waves",
    description: "Portable wireless speaker with rich audio for indoor or outdoor use."
  },
  {
    name: "Running Shoes",
    price: 59.99,
    category: "Fashion",
    rating: 4.4,
    image: "images/running-shoes.svg",
    imageAlt: "Illustration of dark blue Running Shoes with white sole",
    description: "Lightweight, cushioned sneakers built for everyday comfort and running."
  },
  {
    name: "Coffee Maker",
    price: 44.99,
    category: "Home",
    rating: 4.2,
    image: "images/coffee-maker.svg",
    imageAlt: "Illustration of a countertop Coffee Maker with a glass carafe",
    description: "Simple drip coffee maker that brews a fresh pot in just minutes."
  },
  {
    name: "Travel Backpack",
    oldPrice: 54.99,
    price: 39.99,
    category: "Fashion",
    rating: 4.7,
    image: "images/travel-backpack.svg",
    imageAlt: "Illustration of a navy Travel Backpack with front pocket",
    description: "Spacious everyday backpack with padded straps and multiple pockets."
  }
];

function loadSavedArray(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key));
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function normalizeCart(rawCart) {
  const cleaned = [];
  rawCart.forEach(function (item) {
    if (!item || typeof item.name !== "string") {
      return;
    }
    const product = products.find(function (p) {
      return p.name === item.name;
    });
    const unitPrice = product ? product.price : Number(item.price);
    const qty = Math.max(1, Math.floor(Number(item.quantity) || 1));
    if (!Number.isFinite(unitPrice) || unitPrice < 0) {
      return;
    }
    cleaned.push({ name: item.name, price: unitPrice, quantity: qty });
  });
  return cleaned;
}

const logoLink = document.getElementById("logo-link");
const dealsGrid = document.getElementById("deals-grid");
const productsSection = document.getElementById("products-section");
const productGrid = document.getElementById("product-grid");
const recentlyViewedSection = document.getElementById("recently-viewed-section");
const recentlyViewedGrid = document.getElementById("recently-viewed-grid");
const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search-btn");
const searchBtn = document.getElementById("search-btn");
const categoryButtons = document.querySelectorAll(".category-btn");
const sortSelect = document.getElementById("sort-select");
const resetFiltersBtn = document.getElementById("reset-filters-btn");
const wishlistFilterBtn = document.getElementById("wishlist-filter-btn");
const wishlistCountElement = document.getElementById("wishlist-count");
const cartCountElement = document.getElementById("cart-count");
const cartBtn = document.getElementById("cart-btn");
const cartPanel = document.getElementById("cart-panel");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalElement = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");
const clearCartBtn = document.getElementById("clear-cart-btn");
const orderModal = document.getElementById("order-modal");
const closeOrderBtn = document.getElementById("close-order-btn");
const orderSummary = document.getElementById("order-summary");
const orderTotalElement = document.getElementById("order-total");
const productModal = document.getElementById("product-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const modalImage = document.getElementById("modal-image");
const modalName = document.getElementById("modal-name");
const modalCategory = document.getElementById("modal-category");
const modalRating = document.getElementById("modal-rating");
const modalPrice = document.getElementById("modal-price");
const modalDescription = document.getElementById("modal-description");
const modalAddToCartBtn = document.getElementById("modal-add-to-cart-btn");
const relatedSection = document.getElementById("related-section");
const relatedList = document.getElementById("related-list");
const backToTopBtn = document.getElementById("back-to-top-btn");
const darkModeBtn = document.getElementById("dark-mode-btn");
const toast = document.getElementById("toast");

const cart = normalizeCart(loadSavedArray("cart"));
const wishlist = loadSavedArray("wishlist").filter(function (name) {
  return typeof name === "string" && products.some(function (p) { return p.name === name; });
});
const recentlyViewed = loadSavedArray("recentlyViewed").filter(function (name) {
  return typeof name === "string" && products.some(function (p) { return p.name === name; });
});

let selectedCategory = "All";
let showWishlistOnly = false;
let currentModalProduct = null;
let lastFocusedElement = null;
let toastTimer;

function formatStars(rating) {
  const fullStars = Math.round(rating);
  return "★".repeat(fullStars) + "☆".repeat(5 - fullStars) + " " + rating.toFixed(1);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2200);
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Ignore storage quota or private-browsing errors
  }
}

function updateClearSearchButton() {
  clearSearchBtn.classList.toggle("visible", searchInput.value.length > 0);
}

function closeOverlay(overlay) {
  if (!overlay.classList.contains("open")) {
    return;
  }
  overlay.classList.remove("open");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

function updateWishlistUI() {
  saveStorage("wishlist", wishlist);
  wishlistCountElement.textContent = wishlist.length;
}

function toggleWishlist(productName) {
  const index = wishlist.indexOf(productName);
  if (index === -1) {
    wishlist.push(productName);
    showToast(productName + " saved to wishlist.");
  } else {
    wishlist.splice(index, 1);
    showToast(productName + " removed from wishlist.");
  }
  updateWishlistUI();
  renderDeals();
  renderRecentlyViewed();
  applyFilters();
}

function addToRecentlyViewed(productName) {
  const existingIndex = recentlyViewed.indexOf(productName);
  if (existingIndex !== -1) {
    recentlyViewed.splice(existingIndex, 1);
  }
  recentlyViewed.unshift(productName);

  if (recentlyViewed.length > 3) {
    recentlyViewed.pop();
  }

  saveStorage("recentlyViewed", recentlyViewed);
  renderRecentlyViewed();
}

function renderRecentlyViewed() {
  recentlyViewedGrid.innerHTML = "";

  const viewedProducts = recentlyViewed
    .map(function (name) {
      return products.find(function (product) {
        return product.name === name;
      });
    })
    .filter(Boolean);

  if (viewedProducts.length === 0) {
    recentlyViewedSection.classList.remove("has-items");
    return;
  }

  recentlyViewedSection.classList.add("has-items");
  viewedProducts.forEach(function (product) {
    recentlyViewedGrid.appendChild(createProductCard(product));
  });
}

function addToCart(product) {
  const existingItem = cart.find(function (item) {
    return item.name === product.name;
  });

  if (existingItem) {
    existingItem.quantity += 1;
    existingItem.price = product.price;
  } else {
    cart.push({
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  updateCart();
  showToast(product.name + " added to cart.");
}

function updateCart() {
  saveStorage("cart", cart);

  let totalCount = 0;
  let total = 0;

  cart.forEach(function (item) {
    totalCount += item.quantity;
    total += item.price * item.quantity;
  });

  cartCountElement.textContent = totalCount;
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.className = "empty-state";

    const title = document.createElement("strong");
    title.textContent = "Your cart is feeling a little light!";

    const text = document.createElement("p");
    text.textContent = "Add some items from the store to get started.";

    emptyBox.appendChild(title);
    emptyBox.appendChild(text);
    cartItemsContainer.appendChild(emptyBox);
    cartTotalElement.textContent = "0.00";
    checkoutBtn.disabled = true;
    clearCartBtn.disabled = true;
    return;
  }

  checkoutBtn.disabled = false;
  clearCartBtn.disabled = false;

  cart.forEach(function (item, index) {
    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";

    const infoDiv = document.createElement("div");
    infoDiv.className = "cart-item-info";

    const itemName = document.createElement("p");
    itemName.textContent = item.name;

    const itemPrice = document.createElement("p");
    itemPrice.className = "cart-item-price";
    itemPrice.textContent = "$" + (item.price * item.quantity).toFixed(2);

    infoDiv.appendChild(itemName);
    infoDiv.appendChild(itemPrice);

    const actionsDiv = document.createElement("div");
    actionsDiv.className = "cart-item-actions";

    const qtyControls = document.createElement("div");
    qtyControls.className = "qty-controls";

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.className = "qty-btn";
    minusBtn.textContent = "-";
    minusBtn.setAttribute("aria-label", "Decrease quantity of " + item.name);
    minusBtn.addEventListener("click", function () {
      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        cart.splice(index, 1);
      }
      updateCart();
    });

    const qtySpan = document.createElement("span");
    qtySpan.className = "qty-value";
    qtySpan.textContent = item.quantity;

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.className = "qty-btn";
    plusBtn.textContent = "+";
    plusBtn.setAttribute("aria-label", "Increase quantity of " + item.name);
    plusBtn.addEventListener("click", function () {
      item.quantity += 1;
      updateCart();
    });

    qtyControls.appendChild(minusBtn);
    qtyControls.appendChild(qtySpan);
    qtyControls.appendChild(plusBtn);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-btn";
    removeBtn.textContent = "Remove";
    removeBtn.setAttribute("aria-label", "Remove " + item.name + " from cart");
    removeBtn.addEventListener("click", function () {
      cart.splice(index, 1);
      updateCart();
      showToast(item.name + " removed from cart.");
    });

    actionsDiv.appendChild(qtyControls);
    actionsDiv.appendChild(removeBtn);

    itemDiv.appendChild(infoDiv);
    itemDiv.appendChild(actionsDiv);

    cartItemsContainer.appendChild(itemDiv);
  });

  cartTotalElement.textContent = total.toFixed(2);
}

function openProductModal(product, opener) {
  if (opener) {
    lastFocusedElement = opener;
  } else if (!productModal.classList.contains("open")) {
    lastFocusedElement = document.activeElement;
  }

  currentModalProduct = product;
  modalImage.src = product.image;
  modalImage.alt = product.imageAlt;
  modalName.textContent = product.name;
  modalCategory.textContent = "Category: " + product.category;
  modalRating.textContent = formatStars(product.rating);

  modalPrice.innerHTML = "";
  modalPrice.textContent = "$" + product.price.toFixed(2);
  if (product.oldPrice) {
    const oldSpan = document.createElement("span");
    oldSpan.className = "old-price";
    oldSpan.textContent = "$" + product.oldPrice.toFixed(2);
    modalPrice.appendChild(oldSpan);
  }

  modalDescription.textContent = product.description;

  relatedList.innerHTML = "";
  const relatedProducts = products.filter(function (item) {
    return item.category === product.category && item.name !== product.name;
  });

  if (relatedProducts.length === 0) {
    relatedSection.classList.remove("has-items");
  } else {
    relatedSection.classList.add("has-items");
    relatedProducts.forEach(function (item) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "related-item";

      const itemName = document.createElement("span");
      itemName.className = "related-item-name";
      itemName.textContent = item.name;

      const itemPrice = document.createElement("span");
      itemPrice.className = "related-item-price";
      itemPrice.textContent = "$" + item.price.toFixed(2);

      btn.appendChild(itemName);
      btn.appendChild(itemPrice);
      btn.addEventListener("click", function () {
        openProductModal(item);
      });

      relatedList.appendChild(btn);
    });
  }

  productModal.classList.add("open");
  closeModalBtn.focus();
  addToRecentlyViewed(product.name);
}

function addKeyboardOpen(element, handler) {
  element.tabIndex = 0;
  element.setAttribute("role", "button");
  element.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handler();
    }
  });
}

function createProductCard(product) {
  const card = document.createElement("div");
  card.className = "product-card";

  const isSaved = wishlist.includes(product.name);
  const heartBtn = document.createElement("button");
  heartBtn.type = "button";
  heartBtn.className = isSaved ? "heart-btn saved" : "heart-btn";
  heartBtn.textContent = isSaved ? "♥" : "♡";
  heartBtn.setAttribute(
    "aria-label",
    isSaved
      ? "Remove " + product.name + " from wishlist"
      : "Save " + product.name + " to wishlist"
  );
  heartBtn.setAttribute("aria-pressed", isSaved ? "true" : "false");
  heartBtn.addEventListener("click", function () {
    toggleWishlist(product.name);
  });

  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image";
  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.imageAlt;
  img.width = 240;
  img.height = 180;
  img.loading = "lazy";
  imageWrap.appendChild(img);
  imageWrap.addEventListener("click", function () {
    openProductModal(product, imageWrap);
  });
  addKeyboardOpen(imageWrap, function () {
    openProductModal(product, imageWrap);
  });

  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product.name;
  name.addEventListener("click", function () {
    openProductModal(product, name);
  });
  addKeyboardOpen(name, function () {
    openProductModal(product, name);
  });

  const category = document.createElement("p");
  category.className = "product-category";
  category.textContent = product.category;

  const rating = document.createElement("p");
  rating.className = "product-rating";
  rating.textContent = formatStars(product.rating);

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = "$" + product.price.toFixed(2);

  if (product.oldPrice) {
    const oldPrice = document.createElement("span");
    oldPrice.className = "old-price";
    oldPrice.textContent = "$" + product.oldPrice.toFixed(2);
    price.appendChild(oldPrice);
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "add-to-cart-btn";
  button.textContent = "Add to Cart";
  button.addEventListener("click", function () {
    addToCart(product);
  });

  card.appendChild(heartBtn);
  card.appendChild(imageWrap);
  card.appendChild(name);
  card.appendChild(category);
  card.appendChild(rating);
  card.appendChild(price);
  card.appendChild(button);

  return card;
}

function renderDeals() {
  dealsGrid.innerHTML = "";
  const deals = products.filter(function (product) {
    return product.oldPrice;
  });

  deals.forEach(function (product) {
    dealsGrid.appendChild(createProductCard(product));
  });
}

function renderProducts(list) {
  productGrid.innerHTML = "";

  if (list.length === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.className = "empty-state no-results";

    const title = document.createElement("strong");
    title.textContent = "No products found";

    const text = document.createElement("p");
    text.textContent = showWishlistOnly && wishlist.length === 0
      ? "Click the heart button on any product to save it to your wishlist."
      : "Try a different keyword, or click Reset to show all products.";

    emptyBox.appendChild(title);
    emptyBox.appendChild(text);
    productGrid.appendChild(emptyBox);
    return;
  }

  list.forEach(function (product) {
    productGrid.appendChild(createProductCard(product));
  });
}

function applyFilters() {
  updateClearSearchButton();

  const query = searchInput.value.trim().replace(/\s+/g, " ").toLowerCase();
  const filtered = products.filter(function (product) {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch =
      query === "" ||
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);
    const matchesWishlist =
      !showWishlistOnly || wishlist.includes(product.name);
    return matchesCategory && matchesSearch && matchesWishlist;
  });

  if (sortSelect.value === "low-to-high") {
    filtered.sort(function (a, b) {
      return a.price - b.price;
    });
  } else if (sortSelect.value === "high-to-low") {
    filtered.sort(function (a, b) {
      return b.price - a.price;
    });
  }

  renderProducts(filtered);
}

renderDeals();
applyFilters();
renderRecentlyViewed();
updateCart();
updateWishlistUI();

logoLink.addEventListener("click", function (event) {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

cartBtn.addEventListener("click", function () {
  if (cartPanel.classList.contains("open")) {
    closeOverlay(cartPanel);
  } else {
    lastFocusedElement = cartBtn;
    cartPanel.classList.add("open");
    closeCartBtn.focus();
  }
});

closeCartBtn.addEventListener("click", function () {
  closeOverlay(cartPanel);
});

clearCartBtn.addEventListener("click", function () {
  if (cart.length === 0) {
    return;
  }

  if (confirm("Are you sure you want to clear your cart?")) {
    cart.length = 0;
    updateCart();
    showToast("Cart cleared.");
  }
});

checkoutBtn.addEventListener("click", function () {
  if (cart.length === 0) {
    return;
  }

  orderSummary.innerHTML = "";
  let total = 0;

  cart.forEach(function (item) {
    const lineTotal = item.price * item.quantity;
    total += lineTotal;

    const row = document.createElement("div");
    row.className = "order-item";

    const label = document.createElement("span");
    label.textContent = item.name + " x " + item.quantity;

    const amount = document.createElement("span");
    amount.textContent = "$" + lineTotal.toFixed(2);

    row.appendChild(label);
    row.appendChild(amount);
    orderSummary.appendChild(row);
  });

  orderTotalElement.textContent = total.toFixed(2);

  cartPanel.classList.remove("open");
  lastFocusedElement = cartBtn;
  orderModal.classList.add("open");
  closeOrderBtn.focus();

  cart.length = 0;
  updateCart();
});

modalAddToCartBtn.addEventListener("click", function () {
  if (currentModalProduct) {
    addToCart(currentModalProduct);
  }
});

closeOrderBtn.addEventListener("click", function () {
  closeOverlay(orderModal);
});

orderModal.addEventListener("click", function (event) {
  if (event.target === orderModal) {
    closeOverlay(orderModal);
  }
});

closeModalBtn.addEventListener("click", function () {
  closeOverlay(productModal);
});

productModal.addEventListener("click", function (event) {
  if (event.target === productModal) {
    closeOverlay(productModal);
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeOverlay(productModal);
    closeOverlay(orderModal);
    closeOverlay(cartPanel);
  }
});

backToTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

if (localStorage.getItem("darkMode") === "enabled") {
  document.body.classList.add("dark-mode");
  darkModeBtn.textContent = "Light Mode";
}

darkModeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  darkModeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
  try {
    localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
  } catch (error) {
    // Ignore storage errors
  }
});

searchInput.addEventListener("input", applyFilters);

searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    applyFilters();
    productsSection.scrollIntoView({ behavior: "smooth" });
  }
});

searchBtn.addEventListener("click", function () {
  applyFilters();
  productsSection.scrollIntoView({ behavior: "smooth" });
});

clearSearchBtn.addEventListener("click", function () {
  searchInput.value = "";
  applyFilters();
  searchInput.focus();
});

sortSelect.addEventListener("change", applyFilters);

resetFiltersBtn.addEventListener("click", function () {
  searchInput.value = "";
  selectedCategory = "All";
  sortSelect.value = "default";

  categoryButtons.forEach(function (btn) {
    btn.classList.toggle("active", btn.dataset.category === "All");
  });

  applyFilters();
});

wishlistFilterBtn.addEventListener("click", function () {
  showWishlistOnly = !showWishlistOnly;
  wishlistFilterBtn.classList.toggle("active", showWishlistOnly);
  wishlistFilterBtn.setAttribute("aria-pressed", showWishlistOnly ? "true" : "false");
  applyFilters();
});

categoryButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    categoryButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");
    selectedCategory = button.dataset.category;
    applyFilters();
  });
});
