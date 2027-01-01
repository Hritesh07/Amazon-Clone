const products = [
  { name: "Wireless Headphones", price: 49.99, image: "Image" },
  { name: "Smart Watch", price: 89.99, image: "Image" },
  { name: "Bluetooth Speaker", price: 34.99, image: "Image" },
  { name: "Running Shoes", price: 59.99, image: "Image" },
  { name: "Coffee Maker", price: 44.99, image: "Image" },
  { name: "Travel Backpack", price: 39.99, image: "Image" }
];

const productGrid = document.getElementById("product-grid");

products.forEach(function (product) {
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

  card.appendChild(image);
  card.appendChild(name);
  card.appendChild(price);

  productGrid.appendChild(card);
});
