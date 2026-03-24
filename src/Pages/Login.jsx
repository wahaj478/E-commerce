import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost/api/login.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if(data.status === "success"){
      alert("Login Success");
      navigate("/");
    }else{
      alert("Invalid login");
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 bg-black text-white flex-col justify-center p-12">

        <h1 className="text-5xl font-bold mb-6">
          Welcome Back 👋
        </h1>

        <p className="text-gray-400 text-lg max-w-md">
          Login to continue shopping premium products,
          exclusive deals and your personalized cart.
        </p>

      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-100">

        <form
          onSubmit={handleLogin}
          className="bg-white p-10 rounded-2xl shadow-xl w-[380px]"
        >

          <h2 className="text-3xl font-bold mb-6 text-center">
            Login
          </h2>

          <input
            type="email"
            placeholder="Email Address"
            className="w-full border p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition">
            Login
          </button>

          <p className="text-sm text-center mt-5 text-gray-500">
            Don’t have an account?{" "}
            <Link to="/register" className="text-black font-semibold">
              Create Account
            </Link>
          </p>

        </form>

      </div>

    </div>
  );
}

export default Login;