import { useContext, useEffect, useState } from "react";
import { CartContext } from "../Pages/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cart, removeItem, increaseQty, decreaseQty } = useContext(CartContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  const subtotal = (cart || []).reduce((total, item) => total + item.price * item.qty, 0);

  // ✅ Fetch Orders from backend
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("http://localhost/api/getOrders.php", { credentials: "include" });
        const data = await res.json();
        setOrders(data.orders || []);
      } catch (err) {
        console.log("Fetch orders error:", err);
      } finally {
        setLoadingOrders(false);
      }
    };
    fetchOrders();
  }, []);

  // ✅ Checkout with login & cart check
  const handleCheckout = async () => {
    try {
      const res = await fetch("http://localhost/api/checkAuth.php", { credentials: "include" });
      const data = await res.json();

      if (!data.loggedIn) {
        alert("⚠️ Please login first!");
        navigate("/login");
        return;
      }

      if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
      }

      navigate("/checkout", { state: cart });
    } catch (err) {
      console.log("Checkout error:", err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        {/* 🛒 CART SECTION */}
        <h1 className="text-3xl font-bold mb-6">🛒 Shopping Cart</h1>

        {cart.length === 0 && (
          <div className="bg-white p-6 rounded shadow text-center mb-6">
            <p>Your cart is empty</p>
          </div>
        )}

        {cart.map((item) => (
          <div key={item.id} className="flex items-center gap-6 bg-white p-4 rounded shadow mb-4">
            <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded" />

            <div className="flex-1">
              <h2 className="font-semibold">{item.name}</h2>
              <p>${item.price}</p>

              <div className="flex gap-3 mt-2">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.qty}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>
            </div>

            <div>
              <p>${(item.price * item.qty).toFixed(2)}</p>
              <button onClick={() => removeItem(item.id)} className="text-red-500">
                Remove
              </button>
            </div>
          </div>
        ))}

        {cart.length > 0 && (
          <div className="bg-white p-4 rounded shadow flex justify-between items-center mb-10">
            <div>
              <h2 className="font-bold">Subtotal</h2>
              <p className="text-green-600">${subtotal.toFixed(2)}</p>
            </div>

            <button
              onClick={handleCheckout}
              className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
            >
              Checkout
            </button>
          </div>
        )}

        {/* 📦 ORDERS SECTION */}
        <h1 className="text-3xl font-bold mb-6">📦 My Orders</h1>

        {loadingOrders ? (
          <p>Loading orders...</p>
        ) : orders.length === 0 ? (
          <div className="bg-white p-6 rounded shadow text-center">
            <p>No orders yet 😢</p>
          </div>
        ) : (
          orders.map((order, i) => (
            <div key={i} className="bg-white p-4 rounded shadow mb-3">
              <p><b>Product:</b> {order.product_name}</p>
              <p><b>Qty:</b> {order.qty}</p>
              <p><b>Price:</b> ${order.price}</p>
              <p><b>Total:</b> ${order.total}</p>
            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default Cart;