const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="border p-4 rounded-xl shadow">
      <div className="text-3xl">{product.icon}</div>

      <h2 className="font-bold text-lg">{product.name}</h2>
      <p className="text-gray-600">{product.description}</p>

      <p className="mt-2 font-semibold">
        ${product.price} / {product.period}
      </p>

      <span className="text-sm bg-yellow-200 px-2 rounded">
        {product.tagType}
      </span>

      <ul className="text-sm mt-2">
        {product.features.map((f, i) => (
          <li key={i}>✔ {f}</li>
        ))}
      </ul>

      <button
        onClick={() => addToCart(product)}
        className="bg-green-500 text-white px-4 py-2 mt-3 rounded cursor-pointer"
      >
        Buy Now
      </button>
    </div>
  );
};

export default ProductCard;