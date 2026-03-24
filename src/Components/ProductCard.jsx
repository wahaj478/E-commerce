import { useContext } from "react";
import { CartContext } from "../Pages/CartContext";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {


  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition overflow-hidden max-w-sm">

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-52 object-cover"
      />

      <div className="p-4">

        <p className="text-[10px] tracking-widest text-gray-400 uppercase">
          {product.category}
        </p>

        <h2 className="text-base font-semibold text-gray-900 mt-1">
          {product.name}
        </h2>

        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
          {product.detail}
        </p>

        <div className="flex items-center gap-2 mt-2">

          <span className="text-gray-400 line-through text-xs">
            ${product.oldPrice}
          </span>

          <span className="text-lg font-bold text-black">
            ${product.price}
          </span>

        </div>

        <div className="flex gap-2 mt-3">

          <button onClick={() => addToCart(product)} className="flex-1 border border-black cursor-pointer text-black text-sm py-1.5 rounded-md hover:bg-black hover:text-white transition">
            Add
          </button>

          <button
            className="flex-1 bg-black text-white text-sm py-1.5 rounded-md hover:bg-gray-800 transition"
          >
            Buy
          </button>

        </div>

      </div>
    </div>
  );
}

export default ProductCard;