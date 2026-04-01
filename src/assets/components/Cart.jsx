const Cart = ({ cart, removeFromCart, clearCart }) => {
  if (cart.length === 0) {
    return <p className="text-center mt-10">Cart is empty 🛒</p>;
  }

  return (
    <div className="p-4 space-y-4">
      {cart.map((item, index) => (
        <div
          key={index}
          className="flex justify-between items-center border p-3 rounded"
        >
          <div>
            <span className="text-xl">{item.icon}</span>
            <p>{item.name}</p>
          </div>

          <p>${item.price}</p>

          <button
            onClick={() => removeFromCart(index)}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Remove
          </button>
        </div>
      ))}

      <button
        onClick={clearCart}
        className="bg-black text-white px-6 py-2 rounded"
      >
        Proceed to Checkout
      </button>
    </div>
  );
};

export default Cart;