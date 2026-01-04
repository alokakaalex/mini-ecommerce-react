# Mini E-Commerce Product & Cart (React)

## Objective
This project is a small e-commerce UI built using React functional components.  
It demonstrates understanding of component design, state management, clean code practices, and React fundamentals, as required in the assignment.

The scope is intentionally kept simple, focusing on clarity and correctness rather than unnecessary features.

---

## Features Implemented

### Product Listing
- Displays products in a grid layout
- Each product shows:
  - Product name
  - Price
  - Category
  - Stock status
  - Add to Cart button (disabled if out of stock)

### Filters & Search
- Search products by name
- Filter products by category
- Sort products by price:
  - Low → High
  - High → Low
- Clear all filters
- Filters work together (search + category + sort)

### Cart
- Add items to cart
- Remove items from cart
- Update item quantity
- Displays:
  - Total items in cart
  - Total price
- Cart updates reflect immediately

### UI & State Handling
- Product list does not re-render unnecessarily on cart updates
- Cart state handled cleanly using a custom hook
- Appropriate empty states:
  - No products found
  - Empty cart

---

## Bonus Features
- Cart persistence using localStorage

---

## Tech Stack & Constraints
- React (functional components only)
- No UI libraries (Material UI, Ant Design, Chakra, etc.)
- No backend (data fetched from public API)
- Basic CSS for styling
- Clean and readable code structure

---

## API Used
- https://fakestoreapi.com/products
