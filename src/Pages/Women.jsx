import React, { useState } from "react";
import products from "../data/Products";
import ProductCard from "../Components/ProductCard";
import women from '../assets/women.jpg';

function Women({ addToCart }) {

  const womenProducts = products.filter(
    (item) => item.category === "Women"
  );

  const [visible, setVisible] = useState(8);

  return (
    <div>

      <div className="py-20 bg-gradient-to-r from-pink-500 via-rose-400 to-purple-500 mb-3.5">

        <div className="max-w-7xl mx-auto px-6 lg:flex items-center justify-between">

          <div className="lg:w-1/2 mb-10 lg:mb-0 flex justify-center">

            <div className="relative group">

              <div className="absolute -inset-1 bg-gradient-to-r from-pink-400 to-purple-500 rounded-xl blur opacity-30 group-hover:opacity-60 transition"></div>

              <img
                src={women}
                alt="Women's Fashion"
                className="relative w-[420px] rounded-xl shadow-2xl hover:scale-105 transition duration-300"
              />

            </div>

          </div>

          <div className="lg:w-1/2 space-y-6">

            <span className="bg-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
              🌸 Women's Collection
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              New Season <br />
              <span className="text-pink-500">Women's Fashion</span>
            </h1>

            <p className="text-gray-600 text-lg max-w-lg">
              Discover elegant styles, trendy outfits, and premium fashion
              designed for confident women. Limited time offers available.
            </p>

            <div className="flex gap-4">

              <button className="bg-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-600 transition">
                Shop Women
              </button>

              <button className="border border-gray-400 px-6 py-3 rounded-lg hover:bg-gray-900 hover:text-white transition">
                View Collection
              </button>

            </div>

          </div>

        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 pb-12">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {womenProducts.slice(0, visible).map((p) => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}

        </div>

        {visible < womenProducts.length && (

          <div className="text-center mt-10">

            <button
              onClick={() => setVisible(visible + 4)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg  transition"
            >
              Show More
            </button>

          </div>

        )}

      </div>

    </div>
  );
}

export default Women;