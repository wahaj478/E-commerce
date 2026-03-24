import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function SignUp() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost/api/signup.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name,email,password })
    });

    const data = await res.json();

    if(data.status === "success"){
      alert("Account Created");
      navigate("/login");
    }else{
      alert("Error");
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* LEFT IMAGE / PROMO */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-black via-gray-800 to-gray-900 text-white flex-col justify-center p-12">

        <h1 className="text-5xl font-bold mb-6">
          Join Us 🚀
        </h1>

        <p className="text-gray-400 text-lg max-w-md">
          Create your account and explore amazing products,
          exclusive offers and fast checkout experience.
        </p>

      </div>

      {/* RIGHT FORM */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-100">

        <form
          onSubmit={handleSignup}
          className="bg-white p-10 rounded-2xl shadow-xl w-[380px]"
        >

          <h2 className="text-3xl font-bold mb-6 text-center">
            Create Account
          </h2>

          <input
            placeholder="Full Name"
            className="w-full border p-3 mb-4 rounded-lg focus:ring-2 focus:ring-black"
            onChange={(e)=>setName(e.target.value)}
          />

          <input
            placeholder="Email Address"
            className="w-full border p-3 mb-4 rounded-lg focus:ring-2 focus:ring-black"
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-3 mb-4 rounded-lg focus:ring-2 focus:ring-black"
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition">
            Signup
          </button>

          <p className="text-sm text-center mt-5 text-gray-500">
            Already have an account?{" "}
            <Link to="/login" className="text-black font-semibold">
              Login
            </Link>
          </p>

        </form>

      </div>

    </div>
  );
}

export default SignUp;