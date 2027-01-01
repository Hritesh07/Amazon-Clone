const products = [
  {
    name: "Wireless Headphones",
    oldPrice: 69.99,
    price: 49.99,
    category: "Electronics",
    rating: 4.6,
    image: "Image",
    imageAlt: "Placeholder image for Wireless Headphones",
    description: "Comfortable over-ear headphones with clear sound and long battery life."
  },
  {
    name: "Smart Watch",
    price: 89.99,
    category: "Electronics",
    rating: 4.3,
    image: "Image",
    imageAlt: "Placeholder image for Smart Watch",
    description: "Track your steps, heart rate, and notifications right from your wrist."
  },
  {
    name: "Bluetooth Speaker",
    oldPrice: 49.99,
    price: 34.99,
    category: "Electronics",
    rating: 4.8,
    image: "Image",
    imageAlt: "Placeholder image for Bluetooth Speaker",
    description: "Portable wireless speaker with rich audio for indoor or outdoor use."
  },
  {
    name: "Running Shoes",
    price: 59.99,
    category: "Fashion",
    rating: 4.4,
    image: "Image",
    imageAlt: "Placeholder image for Running Shoes",
    description: "Lightweight, cushioned sneakers built for everyday comfort and running."
  },
  {
    name: "Coffee Maker",
    price: 44.99,
    category: "Home",
    rating: 4.2,
    image: "Image",
    imageAlt: "Placeholder image for Coffee Maker",
    description: "Simple drip coffee maker that brews a fresh pot in just minutes."
  },
  {
    name: "Travel Backpack",
    oldPrice: 54.99,
    price: 39.99,
    category: "Fashion",
    rating: 4.7,
    image: "Image",
    imageAlt: "Placeholder image for Travel Backpack",
    description: "Spacious everyday backpack with padded straps and multiple pockets."
  }
];

const dealsGrid = document.getElementById("deals-grid");
const productGrid = document.getElementById("product-grid");
const recentlyViewedSection = document.getElementById("recently-viewed-section");
const recentlyViewedGrid = document.getElementById("recently-viewed-grid");
const searchInput = document.getElementById("search-input");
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
const modalPrice = document.getElementById("modal-price");
const modalDescription = document.getElementById("modal-description");
const relatedSection = document.getElementById("related-section");
const relatedList = document.getElementById("related-list");
const backToTopBtn = document.getElementById("back-to-top-btn");
const darkModeBtn = document.getElementById("dark-mode-btn");
const toast = document.getElementById("toast");

let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2000);
}

const cart = JSON.parse(localStorage.getItem("cart")) || [];
const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
const recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed")) || [];
let selectedCategory = "All";
let showWishlistOnly = false;

function updateWishlistUI() {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  wishlistCountElement.textContent = wishlist.length;
}

function toggleWishlist(productName) {
  const index = wishlist.indexOf(productName);
  if (index === -1) {
    wishlist.push(productName);
  } else {
    wishlist.splice(index, 1);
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

  localStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed));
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
    existingItem.quantity = (existingItem.quantity || 1) + 1;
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
  localStorage.setItem("cart", JSON.stringify(cart));

  let totalCount = 0;
  let total = 0;

  cart.forEach(function (item) {
    const qty = item.quantity || 1;
    totalCount += qty;
    total += item.price * qty;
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
    const qty = item.quantity || 1;

    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";

    const infoDiv = document.createElement("div");
    infoDiv.className = "cart-item-info";

    const itemName = document.createElement("p");
    itemName.textContent = item.name;

    const itemPrice = document.createElement("p");
    itemPrice.className = "cart-item-price";
    itemPrice.textContent = "$" + (item.price * qty).toFixed(2);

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
      if (qty > 1) {
        item.quantity = qty - 1;
      } else {
        cart.splice(index, 1);
      }
      updateCart();
    });

    const qtySpan = document.createElement("span");
    qtySpan.className = "qty-value";
    qtySpan.textContent = qty;

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.className = "qty-btn";
    plusBtn.textContent = "+";
    plusBtn.setAttribute("aria-label", "Increase quantity of " + item.name);
    plusBtn.addEventListener("click", function () {
      item.quantity = qty + 1;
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
    });

    actionsDiv.appendChild(qtyControls);
    actionsDiv.appendChild(removeBtn);

    itemDiv.appendChild(infoDiv);
    itemDiv.appendChild(actionsDiv);

    cartItemsContainer.appendChild(itemDiv);
  });

  cartTotalElement.textContent = total.toFixed(2);
}

function openProductModal(product) {
  modalImage.textContent = product.image;
  modalImage.setAttribute("aria-label", product.imageAlt);
  modalName.textContent = product.name;
  modalCategory.textContent = "Category: " + product.category;
  modalPrice.textContent = "$" + product.price.toFixed(2);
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

  const image = document.createElement("div");
  image.className = "product-image";
  image.textContent = product.image;
  image.setAttribute("aria-label", product.imageAlt);
  image.addEventListener("click", function () {
    openProductModal(product);
  });
  addKeyboardOpen(image, function () {
    openProductModal(product);
  });

  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product.name;
  name.addEventListener("click", function () {
    openProductModal(product);
  });
  addKeyboardOpen(name, function () {
    openProductModal(product);
  });

  const category = document.createElement("p");
  category.className = "product-category";
  category.textContent = product.category;

  const fullStars = Math.round(product.rating);
  const stars = "★".repeat(fullStars) + "☆".repeat(5 - fullStars);
  const rating = document.createElement("p");
  rating.className = "product-rating";
  rating.textContent = stars + " " + product.rating.toFixed(1);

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
  card.appendChild(image);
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
    title.textContent = "No products matched your search.";

    const text = document.createElement("p");
    text.textContent = "Try a different keyword or clear your filters.";

    emptyBox.appendChild(title);
    emptyBox.appendChild(text);
    productGrid.appendChild(emptyBox);
    return;
  }

  list.forEach(function (product) {
    productGrid.appendChild(createProductCard(product));
  });
}

renderDeals();
renderProducts(products);
renderRecentlyViewed();
updateCart();
updateWishlistUI();

cartBtn.addEventListener("click", function () {
  cartPanel.classList.toggle("open");
  if (cartPanel.classList.contains("open")) {
    closeCartBtn.focus();
  }
});

closeCartBtn.addEventListener("click", function () {
  cartPanel.classList.remove("open");
});

clearCartBtn.addEventListener("click", function () {
  if (cart.length === 0) {
    return;
  }

  if (confirm("Are you sure you want to clear your cart?")) {
    cart.length = 0;
    updateCart();
  }
});

checkoutBtn.addEventListener("click", function () {
  if (cart.length === 0) {
    return;
  }

  orderSummary.innerHTML = "";
  let total = 0;

  cart.forEach(function (item) {
    const qty = item.quantity || 1;
    const lineTotal = item.price * qty;
    total += lineTotal;

    const row = document.createElement("div");
    row.className = "order-item";

    const label = document.createElement("span");
    label.textContent = item.name + " x " + qty;

    const amount = document.createElement("span");
    amount.textContent = "$" + lineTotal.toFixed(2);

    row.appendChild(label);
    row.appendChild(amount);
    orderSummary.appendChild(row);
  });

  orderTotalElement.textContent = total.toFixed(2);

  cartPanel.classList.remove("open");
  orderModal.classList.add("open");
  closeOrderBtn.focus();

  cart.length = 0;
  updateCart();
});

closeOrderBtn.addEventListener("click", function () {
  orderModal.classList.remove("open");
});

orderModal.addEventListener("click", function (event) {
  if (event.target === orderModal) {
    orderModal.classList.remove("open");
  }
});

closeModalBtn.addEventListener("click", function () {
  productModal.classList.remove("open");
});

productModal.addEventListener("click", function (event) {
  if (event.target === productModal) {
    productModal.classList.remove("open");
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    productModal.classList.remove("open");
    orderModal.classList.remove("open");
    cartPanel.classList.remove("open");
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
  localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
});

function applyFilters() {
  const query = searchInput.value.toLowerCase();
  const filtered = products.filter(function (product) {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(query);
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

searchInput.addEventListener("input", applyFilters);
searchBtn.addEventListener("click", applyFilters);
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
