import ProductCard from "./ProductCard";

export default function ProductList({ products, cart }) {
  if (products.length === 0) {
    return <p>No products found</p>;
  }

  return (
    <div className="products">
      {products.map(p => (
        <ProductCard
          key={p.id}
          product={p}
          addToCart={cart.addToCart}
        />
      ))}
    </div>
  );
}