# Paradise Nursery

Paradise Nursery is a React + Redux shopping cart application for an online plant store. Visitors can browse houseplants grouped by category, view details such as thumbnails, names, and prices, add plants to a shopping cart, and manage cart contents (change quantities or remove items) before checking out.

## Features

- Landing page with the Paradise Nursery brand, a background image, an "About Us" section, and a "Get Started" button.
- Product listing page with plants grouped into at least three categories, each showing a thumbnail, name, and price.
- "Add to Cart" buttons that add the plant to the cart, disable themselves once added, and update the cart item count shown in the navigation bar.
- A navigation bar (shown on the product and cart pages) with links to Home, Plants, and Cart, plus a live cart item count.
- A cart page that lists every item with its thumbnail, unit price, and subtotal, lets users increase/decrease quantity or delete an item, shows the cart total, and offers "Checkout" and "Continue Shopping" actions.
- Cart state is managed globally with Redux Toolkit (`CartSlice.jsx`).

## Tech Stack

- React 19
- Redux Toolkit / React-Redux
- Vite

## Project Structure

```
src/
  components/
    AboutUs.jsx
    Navbar.jsx
    ProductList.jsx
    CartItem.jsx
  data/
    plantsData.js
  redux/
    store.js
    CartSlice.jsx
  App.jsx
  App.css
  main.jsx
```

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

## Build

```bash
npm run build
```
