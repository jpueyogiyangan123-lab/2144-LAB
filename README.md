# GearHub Mini E-Commerce

A small single-page React app for browsing tech accessories, filtering/sorting products, managing a shopping cart, and running through a simulated checkout.

## Features

- Product grid loaded from mock data (`src/data/products.js`)
- Filter products by category, max price, and search text
- Sort products by price (low to high / high to low) or title
- Slide-out cart drawer: add items, remove items, adjust quantity with +/-
- Real-time subtotal per item and grand total for the whole cart
- Cart icon badge showing the total number of items (not just line items)
- Simulated checkout that confirms the order total and clears the cart

## Tech Stack

- React
- Global state managed with React's `useReducer` + `createContext` (see `src/context/StoreContext.js`) — no external state library

## How to Run

1. Install dependencies:
   ```
   npm install
   ```
2. Start the development server:
   ```
   npm start
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

To create a production build instead, run `npm run build`.

## Project Structure

```
src/
  data/products.js        mock product catalog
  context/StoreContext.js global state (Context + useReducer)
  components/              Header, Filters, ProductGrid, ProductCard, CartDrawer, CartLineItem
  App.js                    top-level layout
```
