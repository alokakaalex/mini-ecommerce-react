export default function CartItem({ item, remove, update }) {
  return (
    <div className="cart-item">
      <span>{item.title}</span>

      <input
        type="number"
        min="1"
        value={item.quantity}
        onChange={e => update(item.id, Number(e.target.value))}
      />

      <button onClick={() => remove(item.id)}>Remove</button>
    </div>
  );
}