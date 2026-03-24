import { Link } from "react-router-dom";
import { useState } from "react";
import ProductCard from "../Components/ProductCard";
import products from "../data/Products";
import home from '../assets/home.jpg'

function Home({ addToCart }) {
  const increment = 8;
  const [visibleCount, setVisibleCount] = useState(increment);

  const showMore = () => {
    setVisibleCount(prev => prev + increment);
  };

  return (
    <div className="bg-gray-100">

      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:flex items-center justify-between">
          <div className="lg:w-1/2 space-y-6">
            <span className="bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold">
              🔥 Mega Fashion Sale
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Discover Your <br />
              <span className="text-yellow-400">Perfect Style</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-lg">
              Shop the latest fashion for Men, Women & Kids. Premium quality outfits with exclusive discounts.
            </p>
            <div className="flex gap-4">
              <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
                Shop Now
              </button>
              <button className="border border-gray-400 px-6 py-3 rounded-lg hover:bg-white hover:text-black transition">
                Explore Collection
              </button>
            </div>
          </div>
          <div className="lg:w-1/2 mt-12 lg:mt-0 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-red-500 rounded-xl blur opacity-30 group-hover:opacity-60 transition"></div>
              <img
                src={home}
                alt="Fashion Collection"
                className="relative w-[450px] rounded-xl shadow-2xl hover:scale-105 transition duration-300"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Link to="/men" className="bg-white p-6 rounded shadow text-center hover:shadow-lg">
            <h3 className="font-semibold">Men</h3>
          </Link>
          <Link to="/women" className="bg-white p-6 rounded shadow text-center hover:shadow-lg">
            <h3 className="font-semibold">Women</h3>
          </Link>
          <Link to="/kids" className="bg-white p-6 rounded shadow text-center hover:shadow-lg">
            <h3 className="font-semibold">Kids</h3>
          </Link>
          <Link to="/electronics" className="bg-white p-6 rounded shadow text-center hover:shadow-lg">
            <h3 className="font-semibold">More..</h3>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-12">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.slice(0, visibleCount).map((product) => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
        <div className="flex justify-center mt-8">
          <button
            onClick={showMore}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded transition"
          >
            Show More
          </button>
        </div>
        {visibleCount >= products.length && (
          <p className="text-center text-gray-500 mt-2">No more products to show.</p>
        )}
      </div>
    </div>
  );
}

export default Home;