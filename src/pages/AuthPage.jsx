import { useState } from "react";
import { Player } from "@lottiefiles/react-lottie-player";
import animationData from "../assets/signup-animation.json"; 

const AuthPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [user, setUser] = useState(localStorage.getItem("user"));

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("user", formData.name);
    setUser(formData.name);
    alert("Signed up successfully!");
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-md p-8 ">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Create an Account</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Sign Up
          </button>
        </form>
      </div>

      <div className="hidden md:flex w-full max-w-md justify-center mt-10 md:mt-0">
        <Player
          autoplay
          loop
          src={animationData}
          style={{ height: "500px", width: "500px" }}
        />
      </div>
    </div>
  );
};

export default AuthPage;