import { useContext, useState, useEffect } from "react";
import { CartContext } from "../Pages/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    payment: "COD",
  });

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  // ✅ handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ validate form
  const validateForm = () => {
    if (!form.name || !form.email || !form.address || !form.city) {
      alert("⚠️ Please fill all fields!");
      return false;
    }
    return true;
  };

  // ✅ check login
  useEffect(() => {
    const checkLogin = async () => {
      try {
        const res = await fetch("http://localhost/api/checkAuth.php", {
          credentials: "include",
        });
        const data = await res.json();
        if (!data.loggedIn) {
          alert("⚠️ Please login first!");
          navigate("/login");
        }
      } catch (err) {
        console.error(err);
        alert("Server error!");
      }
    };
    checkLogin();
  }, [navigate]);

  // ✅ handle order
  const handleOrder = async () => {
    if (cart.length === 0) {
      alert("Cart is empty 😢");
      return;
    }
    if (!validateForm()) return;

    try {
      setLoading(true);

      console.log({ cart, form, total: subtotal }); // debug

      const res = await fetch("http://localhost/api/saveOrder.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          cart,
          form,
          total: subtotal,
        }),
      });

      const data = await res.json();
      console.log("Server response:", data); // debug

      if (data.status === "success") {
        alert("🎉 Order Saved Successfully!");
        clearCart();
        navigate("/orders");
      } else {
        alert("❌ Error saving order: " + (data.message || ""));
      }
    } catch (error) {
      console.error(error);
      alert("⚠️ Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">

        {/* FORM */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-4">Shipping Details</h2>
          <input
            name="name"
            placeholder="Full Name"
            className="w-full border p-2 mb-3"
            value={form.name}
            onChange={handleChange}
          />
          <input
            name="email"
            placeholder="Email"
            className="w-full border p-2 mb-3"
            value={form.email}
            onChange={handleChange}
          />
          <input
            name="address"
            placeholder="Address"
            className="w-full border p-2 mb-3"
            value={form.address}
            onChange={handleChange}
          />
          <input
            name="city"
            placeholder="City / State"
            className="w-full border p-2 mb-3"
            value={form.city}
            onChange={handleChange}
          />
          <select
            name="payment"
            className="w-full border p-2 mb-3"
            value={form.payment}
            onChange={handleChange}
          >
            <option value="COD">Cash on Delivery</option>
            <option value="Card">Credit Card</option>
          </select>
        </div>

        {/* SUMMARY */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>

          {cart.length === 0 ? (
            <p>Cart empty 😢</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex justify-between mb-2">
                <span>{item.name} x {item.qty}</span>
                <span>${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))
          )}

          <hr className="my-3" />

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <button
            onClick={handleOrder}
            disabled={loading}
            className="w-full bg-black text-white py-2 mt-4 rounded disabled:opacity-50 hover:bg-gray-800 transition"
          >
            {loading ? "Placing Order..." : "Confirm Order"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default Checkout;