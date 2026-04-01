const ToggleButtons = ({ view, setView }) => {
  return (
    <div className="flex justify-center gap-4 my-6">
      <button
        onClick={() => setView("products")}
        className={`px-6 py-2 rounded ${
          view === "products" ? "bg-blue-500 text-white" : "bg-gray-300"
        }`}
      >
        Products
      </button>

      <button
        onClick={() => setView("cart")}
        className={`px-6 py-2 rounded ${
          view === "cart" ? "bg-blue-500 text-white" : "bg-gray-300"
        }`}
      >
        Cart
      </button>
    </div>
  );
};

export default ToggleButtons;