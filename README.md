# ShopEasy

ShopEasy is a simple Amazon-style practice storefront built with plain HTML, CSS, and JavaScript.

> **Note:** This is a beginner practice project and is not affiliated with, endorsed by, or connected to Amazon in any way.

## Features

- **Navigation bar** with the ShopEasy logo, search bar (filters as you type or on **Search** click), **Dark Mode** toggle, and cart button with live item count
- **Home banner** built with CSS gradient colors only
- **Deals section** showing selected products with both old (strikethrough) and discounted prices — cart totals, sorting, and checkout always use the discounted price
- **Product grid** generated from a JavaScript array with placeholder images, descriptions, categories, sample star ratings, and prices
- **Filtering & sorting** that work together:
  - Live search by product name
  - Category filter buttons (**All**, **Electronics**, **Fashion**, **Home**)
  - Wishlist-only filter button
  - Price sort dropdown (**Default**, **Low to High**, **High to Low**)
  - **Reset** button to clear search, category, and sorting
- **Wishlist** heart buttons on every card, synced across all sections and saved in `localStorage`
- **Product details popup** opened by clicking a picture or name (or pressing **Enter** / **Space**), showing details, image description, and clickable **Related products** from the same category
- **Recently viewed section** tracking the 3 most recently opened products in `localStorage`
- **Slide-in cart panel** with:
  - Item list, `+` / `-` quantity controls, and **Remove** buttons
  - Live item count and total price saved in `localStorage`
  - **Checkout** button showing a demo order summary and *"Demo order placed"* message (no payment or personal details requested)
  - **Clear Cart** button with confirmation dialog
- **Toast notification** when an item is added to the cart
- **Friendly empty states** when the cart is empty or a search finds no products
- **Dark mode** toggle that remembers your choice in `localStorage`
- **Keyboard accessibility** with focus outlines, ARIA labels, **Enter**/**Space** activation, and **Escape** to close popups and the cart panel
- **Responsive layout** for desktop, tablet, and phone screens
- **Footer** with a smooth-scrolling **Back to top** button

## Project Files

- `index.html` — page structure (navbar, banner, deals, products, recently viewed, footer, cart panel, modals, and toast)
- `style.css` — layout, light/dark mode styles, hover transitions, focus outlines, and responsive media queries
- `script.js` — product data, rendering, filtering, sorting, wishlist, recently viewed, cart, checkout, modals, dark mode, and keyboard support

## How to Run

Open `index.html` directly in any web browser. No build step, package install, or server is required.
