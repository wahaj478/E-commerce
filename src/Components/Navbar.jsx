import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.webp";
import cart_icon from "../assets/cart_icon.png";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../Pages/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Check login session
  useEffect(() => {
    fetch("http://localhost/api/checkUser.php", {
      credentials: "include",
    })
      .then((res) => res.text())
      .then((data) => {
        if (data !== "no user") setUser(data);
      });
  }, []);

  // Logout
  const logout = () => {
    fetch("http://localhost/api/logout.php", {
      credentials: "include",
    }).then(() => setUser(null));
  };

  const links = [
    { path: "/", label: "Home" },
    { path: "/men", label: "Mens" },
    { path: "/women", label: "Women" },
    { path: "/kids", label: "Kids" },
  ];

  return (
    <div className="w-full bg-white shadow-sm sticky top-0 z-50">
      {/* MAIN NAV */}
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-16">
        {/* LOGO */}
        <div className="flex items-center gap-2">
          <img className="h-10 object-contain" src={logo} alt="logo" />
          <p className="text-xl md:text-2xl font-semibold leading-none">Shopify</p>
        </div>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          {links.map((item, i) => (
            <li key={i} className="cursor-pointer group">
              <Link to={item.path}>
                {item.label}
                <span
                  className={`block h-[3px] mt-1 rounded-full transition-all duration-300
                  ${location.pathname === item.path
                      ? "bg-red-500 w-full"
                      : "bg-transparent w-0 group-hover:w-full group-hover:bg-gray-400"
                    }`}
                ></span>
              </Link>
            </li>
          ))}
        </ul>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-5">
          {/* USER */}
          {user ? (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 flex items-center justify-center bg-black text-white rounded-full">
                {user.charAt(0).toUpperCase()}
              </div>
              <button
                onClick={logout}
                className="hidden md:block border border-gray-400 px-4 py-1 rounded-full hover:bg-gray-100 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="hidden md:block">
              <button className="border border-gray-400 px-5 py-1.5 rounded-full hover:bg-gray-100 transition">
                Login
              </button>
            </Link>
          )}

          {/* CART */}
          <div className="relative">
            <Link to="/cart">
              <img className="h-7 md:h-8 cursor-pointer" src={cart_icon} alt="cart" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden text-3xl ml-1"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`fixed top-0 left-0 h-full w-72 max-w-[80%] bg-white shadow-xl transform transition-transform duration-300 z-50
        ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* CLOSE */}
        <div className="flex justify-end p-4">
          <button className="text-3xl" onClick={() => setMenuOpen(false)}>
            ×
          </button>
        </div>

        {/* LINKS */}
        <ul className="flex flex-col gap-6 px-6 mt-6 text-gray-700 font-medium">
          {links.map((item, i) => (
            <Link
              key={i}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className="w-full"
            >
              {item.label}
              {location.pathname === item.path && (
                <span className="block w-10 h-[3px] bg-red-500 mt-1 rounded-full"></span>
              )}
            </Link>
          ))}

          {/* LOGIN / LOGOUT */}
          {!user ? (
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              <button className="border border-gray-400 px-6 py-2 rounded-full hover:bg-gray-100 transition mt-4 w-full">
                Login
              </button>
            </Link>
          ) : (
            <button
              onClick={logout}
              className="border border-gray-400 px-6 py-2 rounded-full hover:bg-gray-100 transition mt-4 w-full"
            >
              Logout
            </button>
          )}
        </ul>
      </div>

      {/* OVERLAY */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </div>
  );
}

export default Navbar;