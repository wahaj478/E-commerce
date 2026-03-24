import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white text-xl font-semibold mb-4">About Us</h3>
          <p className="text-gray-400 text-sm">
            We provide the best quality products at the best prices. Your satisfaction is our priority.
          </p>
        </div>
        <div>
          <h3 className="text-white text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Shop</a></li>
            <li><a href="#" className="hover:text-white">About</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
            <li><a href="#" className="hover:text-white">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white text-xl font-semibold mb-4">Customer Service</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-white">Track Order</a></li>
          </ul>
        </div>
        
      </div>
      <div className="mt-10 border-t border-gray-700 pt-6 text-center">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="#" className="hover:text-white">FB</a>
          <a href="#" className="hover:text-white">TW</a>
          <a href="#" className="hover:text-white">IG</a>
          <a href="#" className="hover:text-white">LI</a>
        </div>
        <p className="text-gray-500 text-sm">&copy; 2026 YourStore. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;