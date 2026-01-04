import CartItem from "./CartItem";

export default function Cart({ cart }) {
  if (cart.items.length === 0) {
    return <p>Cart is empty</p>;
  }

  return (
    <div className="cart">
      <h2>Cart</h2>

      {cart.items.map(item => (
        <CartItem
          key={item.id}
          item={item}
          remove={cart.removeFromCart}
          update={cart.updateQuantity}
        />
      ))}

      <hr />
      <p>Total items: {cart.totalItems}</p>
      <p>Total price: ₹ {cart.totalPrice.toFixed(2)}</p>
    </div>
  );
}