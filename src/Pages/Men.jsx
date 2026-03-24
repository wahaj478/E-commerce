import React, { useState } from "react";
import products from "../data/Products";
import ProductCard from "../Components/ProductCard";
import men from '../assets/men.jpg';

function Men({ addToCart }) {

  const menProducts = products.filter(
    (item) => item.category === "Men"
  );

  const [visible, setVisible] = useState(8);

  return (
    <div>
      <div className="bg-gradient-to-r from-gray-900 via-black to-gray-800 text-white py-20 mb-3.5">

        <div className="max-w-7xl mx-auto px-6 lg:flex items-center justify-between">

          <div className="lg:w-1/2 space-y-6">

            <span className="bg-red-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
              🔥 Big Sale 50% Off
            </span>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Upgrade Your <br />
              <span className="text-yellow-400">Style Today</span>
            </h1>

            <p className="text-gray-300 text-lg max-w-lg">
              Discover the latest fashion collection with premium quality.
              Limited time sale — don't miss the best deals of the season.
            </p>

            <div className="flex gap-4">

              <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
                Shop Now
              </button>

              <button className="border border-gray-400 px-6 py-3 rounded-lg hover:bg-white hover:text-black transition">
                Explore
              </button>

            </div>

          </div>

          <div className="lg:w-1/2 mt-12 lg:mt-0 flex justify-center">

            <div className="relative group">

              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-red-500 rounded-xl blur opacity-30 group-hover:opacity-60 transition"></div>

              <img
                src={men}
                alt="Fashion Sale"
                className="relative rounded-xl shadow-2xl w-[400px] hover:scale-105 transition duration-300"
              />

            </div>

          </div>

        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 pb-12">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {menProducts.slice(0, visible).map((p) => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}

        </div>

        {visible < menProducts.length && (

          <div className="text-center mt-10">

            <button
              onClick={() => setVisible(visible + 4)}
              className="bg-blue-500 hover:bg-blue-600 text-black px-6 py-2 rounded-lg hover:scale-105 transition"
            >
              Show More
            </button>

          </div>

        )}

      </div>

    </div>
  );
}

export default Men;