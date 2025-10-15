import React, { useEffect, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    // Current logged-in user
    axios
      .get("http://localhost:5000/api/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setCurrentUser(res.data.user))
      .catch(() => {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      });

    // All users + agents
    axios
      .get("http://localhost:5000/api/users", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, [navigate, token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const goToAddAgent = () => {
    navigate("/add-agent");
  };

  const exportToCSV = () => {
    const ws = XLSX.utils.json_to_sheet(users);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Users");
    XLSX.writeFile(wb, "users.csv");
  };

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(users);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Users");
    XLSX.writeFile(wb, "users.xlsx");
  };

  const exportToXLS = () => {
    const ws = XLSX.utils.json_to_sheet(users);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Users");
    const wbout = XLSX.write(wb, { bookType: "xls", type: "array" });
    saveAs(new Blob([wbout], { type: "application/octet-stream" }), "users.xls");
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-blue-900">Dashboard</h1>
        <div className="flex gap-3">
          <button
            onClick={goToAddAgent}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-500 transition"
          >
            Add Agent
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-500 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {currentUser && (
        <div className="mb-6 p-4 bg-blue-100 rounded-lg shadow">
          <h2 className="text-2xl font-bold text-blue-900 mb-2">
            Welcome, {currentUser.name}
          </h2>
          <p className="text-gray-700">Email: {currentUser.email}</p>
        </div>
      )}

      <div className="flex gap-3 mb-4">
        <button
          onClick={exportToCSV}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-500 transition"
        >
          Export CSV
        </button>
        <button
          onClick={exportToExcel}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-500 transition"
        >
          Export XLSX
        </button>
        <button
          onClick={exportToXLS}
          className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-500 transition"
        >
          Export XLS
        </button>
      </div>

      <table className="w-full border border-gray-300 rounded-lg bg-white">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Mobile</th>
            <th className="p-2 border">Country</th>
            <th className="p-2 border">Code</th>
            <th className="p-2 border">Type</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((u, i) => (
              <tr key={i} className="text-center hover:bg-gray-100">
                <td className="p-2 border">{u.name}</td>
                <td className="p-2 border">{u.email}</td>
                <td className="p-2 border">{u.mobile || "-"}</td>
                <td className="p-2 border">{u.country || "-"}</td>
                <td className="p-2 border">{u.code || "-"}</td>
                <td className="p-2 border">{u.isAgent ? "Agent" : "User"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-gray-500 p-3 text-center">
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}







