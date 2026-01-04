export default function ProductCard({ product, addToCart }) {
  const inStock = product.rating?.count > 0;

  return (
    <div className="card">
      <h3>{product.title}</h3>
      <p>₹ {product.price}</p>
      <p>{product.category}</p>
      <p>{inStock ? "In stock" : "Out of stock"}</p>

      <button
        disabled={!inStock}
        onClick={() => addToCart(product)}
      >
        Add to cart
      </button>
    </div>
  );
}