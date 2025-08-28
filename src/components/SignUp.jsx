import { useState } from "react";
import Footer from "./Footer.jsx";

function SignUp() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Sign Up Data:", formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">
     
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-900 to-black animate-pulse opacity-60"></div>
      <div className="absolute inset-0 bg-black bg-cover opacity-30"></div>

      <div className="relative z-10 w-full max-w-md p-8 rounded-xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-lg text-white">
        <h2 className="text-3xl font-extrabold mb-4 text-center bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 text-white bg-clip-text">
          Sign In
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="flex flex-col">
            <label className="mb-1">Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="p-2 rounded border border-white/30 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>
          <div className="flex flex-col">
            <label className="mb-1">Password:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              
              className="p-2 rounded border border-white/30 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg w-full bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 hover:from-red-700 hover:via-pink-700 hover:to-purple-700 text-white font-bold py-2 px-4 rounded transition-all duration-300"
          >
            Sign In
          </button>
        </form>
         
      </div>
     <Footer />
    </div>
     
  );
}

export default SignUp;
