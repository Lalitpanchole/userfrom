import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Sign({ updateUsers }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSign = async (e) => {
    e.preventDefault();

    try {
      // ✅ Send POST request to signup
      const response = await axios.post("http://localhost:5000/api/sign", {
        name,
        email,
        password,
      });

      const data = response.data;

      if (response.status === 201) {
        // Save JWT token
        localStorage.setItem("token", data.token);

        // ✅ Update users in dashboard if function passed
        if (updateUsers) {
          updateUsers(data.user);
        }

        alert("✅ Signup successful!");

        // Redirect to dashboard
        navigate("/dashboard");
      } else {
        alert(data.error || "Signup failed!");
      }

      // Reset form
      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "❌ Something went wrong!");
    }
  };

  const goToLogin = () => {
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-[400px] p-8 shadow-lg bg-white rounded-xl">
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
          Sign Up
        </h2>

        <form className="flex flex-col gap-4" onSubmit={handleSign}>
          <input
            type="text"
            placeholder="Name"
            className="w-full h-12 px-4 bg-gray-200 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full h-12 px-4 bg-gray-200 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full h-12 px-4 bg-gray-200 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="w-full h-12 bg-blue-900 text-white font-bold rounded-lg hover:bg-blue-800 transition"
          >
            Sign Up
          </button>
        </form>

        <div className="text-center mt-6">
          <button
            onClick={goToLogin}
            className="text-blue-800 border-b-2 border-blue-800 font-semibold hover:text-blue-600"
          >
            Already have an account? Login
          </button>
        </div>
      </div>
    </div>
  );
}

