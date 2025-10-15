import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AddAgent() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    country: "",
    code: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAddAgent = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/add-agent",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.status === 201) {
        alert("✅ Agent added successfully!");
        navigate("/dashboard");
      } else {
        alert(response.data.error || "Failed to add agent");
      }

      setFormData({ name: "", email: "", mobile: "", country: "", code: "", password: "" });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "❌ Something went wrong!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-[500px] p-8 shadow-lg bg-white rounded-xl">
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
          Add New Agent
        </h2>
        <form className="flex flex-col gap-4" onSubmit={handleAddAgent}>
          {["name","email","mobile","country","code","password"].map(field => (
            <input
              key={field}
              type={field==="password"?"password":"text"}
              name={field}
              placeholder={field.charAt(0).toUpperCase()+field.slice(1)}
              className="w-full h-12 px-4 bg-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData[field]}
              onChange={handleChange}
              required
            />
          ))}
          <button
            type="submit"
            className="w-full h-12 bg-purple-700 text-white font-bold rounded-lg hover:bg-purple-600 transition"
          >
            Add Agent
          </button>
        </form>
        <div className="text-center mt-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-blue-800 border-b-2 border-blue-800 font-semibold hover:text-blue-600"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

