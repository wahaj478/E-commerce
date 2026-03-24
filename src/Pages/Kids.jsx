import React, { useState } from "react";
import products from "../data/Products";
import ProductCard from "../Components/ProductCard";
import kids from '../assets/kids.jpg';

function Kids({ addToCart }) {

  const kidsProducts = products.filter(
    (item) => item.category === "Kids"
  );

  const [visible, setVisible] = useState(8);

  return (
    <div>

      <div className="bg-gradient-to-r from-blue-400 via-cyan-300 to-yellow-300 mb-4 py-20">

        <div className="max-w-7xl mx-auto px-6 lg:flex items-center justify-between">

          <div className="lg:w-1/2 space-y-6">

            <span className="bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold">
              🧸 Kids Special
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Fun & Cute <br />
              <span className="text-blue-500">Kids Collection</span>
            </h1>

            <p className="text-gray-600 text-lg max-w-lg">
              Bright, comfy and stylish outfits for kids.
              Discover the latest collection with amazing discounts.
            </p>

            <div className="flex gap-4">

              <button className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition">
                Shop Kids
              </button>

              <button className="bg-white border px-6 py-3 rounded-lg hover:bg-gray-900 hover:text-white transition">
                Explore
              </button>

            </div>

          </div>

          <div className="lg:w-1/2 mt-12 lg:mt-0 flex justify-center">

            <div className="relative group">

              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-pink-400 rounded-xl blur opacity-30 group-hover:opacity-60 transition"></div>

              <img
                src={kids}
                alt="Kids Fashion"
                className="relative w-[420px] rounded-xl shadow-2xl hover:scale-105 transition duration-300"
              />

            </div>

          </div>

        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 pb-12">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {kidsProducts.slice(0, visible).map((p) => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}

        </div>
        {visible < kidsProducts.length && (

          <div className="text-center mt-10">

            <button
              onClick={() => setVisible(visible + 4)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lgtransition"
            >
              Show More
            </button>

          </div>

        )}

      </div>

    </div>
  );
}

export default Kids;