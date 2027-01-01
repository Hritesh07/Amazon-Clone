const products = [
  { name: "Wireless Headphones", price: 49.99, image: "Image" },
  { name: "Smart Watch", price: 89.99, image: "Image" },
  { name: "Bluetooth Speaker", price: 34.99, image: "Image" },
  { name: "Running Shoes", price: 59.99, image: "Image" },
  { name: "Coffee Maker", price: 44.99, image: "Image" },
  { name: "Travel Backpack", price: 39.99, image: "Image" }
];

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const cartCountElement = document.getElementById("cart-count");
const cartBtn = document.getElementById("cart-btn");
const cartPanel = document.getElementById("cart-panel");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalElement = document.getElementById("cart-total");

const cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  cartCountElement.textContent = cart.length;
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "Your cart is empty.";
    cartItemsContainer.appendChild(emptyMessage);
    cartTotalElement.textContent = "0.00";
    return;
  }

  let total = 0;

  cart.forEach(function (item, index) {
    total += item.price;

    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";

    const infoDiv = document.createElement("div");
    infoDiv.className = "cart-item-info";

    const itemName = document.createElement("p");
    itemName.textContent = item.name;

    const itemPrice = document.createElement("p");
    itemPrice.className = "cart-item-price";
    itemPrice.textContent = "$" + item.price.toFixed(2);

    infoDiv.appendChild(itemName);
    infoDiv.appendChild(itemPrice);

    const removeBtn = document.createElement("button");
    removeBtn.className = "remove-btn";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      cart.splice(index, 1);
      updateCart();
    });

    itemDiv.appendChild(infoDiv);
    itemDiv.appendChild(removeBtn);

    cartItemsContainer.appendChild(itemDiv);
  });

  cartTotalElement.textContent = total.toFixed(2);
}

function renderProducts(list) {
  productGrid.innerHTML = "";

  if (list.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No products found.";
    productGrid.appendChild(message);
    return;
  }

  list.forEach(function (product) {
    const card = document.createElement("div");
    card.className = "product-card";

    const image = document.createElement("div");
    image.className = "product-image";
    image.textContent = product.image;

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = "$" + product.price.toFixed(2);

    const button = document.createElement("button");
    button.className = "add-to-cart-btn";
    button.textContent = "Add to Cart";
    button.addEventListener("click", function () {
      cart.push(product);
      updateCart();
    });

    card.appendChild(image);
    card.appendChild(name);
    card.appendChild(price);
    card.appendChild(button);

    productGrid.appendChild(card);
  });
}

renderProducts(products);
updateCart();

cartBtn.addEventListener("click", function () {
  cartPanel.classList.toggle("open");
});

closeCartBtn.addEventListener("click", function () {
  cartPanel.classList.remove("open");
});

searchInput.addEventListener("input", function () {
  const query = searchInput.value.toLowerCase();
  const filtered = products.filter(function (product) {
    return product.name.toLowerCase().includes(query);
  });
  renderProducts(filtered);
});
