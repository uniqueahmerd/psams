import React, { useState } from "react";
import axios from "axios";
import { backendUrl } from "../contex/AppContex";

const AdminLogin = ({ setToken }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        backendUrl + "/api/admin/login",
        {
          email,
          password,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
          },
        }
      );

      if (response.data.success) {
        const token = response.data.token;
        setToken(token); // Pass the token to the parent component
        localStorage.setItem("adminToken", token); // Store the token in localStorage
        console.log("Token stored in localStorage:", token);
        setLoading(false);
        // Navigate to the admin dashboard or another page
      } else {
        setError(response.data.message);
        setLoading(false);
      }
    } catch (error) {
      console.error("Login error:", error);
      setError(error.response?.data?.message || "An error occurred.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center text-black">
      <div className="bg-gray-300 min-w-80 rounded-xl px-5 pt-4 pb-10">
        <h1 className="text-center text-black font-bold text-2xl my-5">
          Admin Panel
        </h1>
        <form onSubmit={onSubmitHandler} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Email address"
            required
            onChange={(event) => setEmail(event.target.value)}
            value={email}
            className="outline-none border border-blue-900 rounded-full px-3 py-2"
          />
          <input
            type="password"
            placeholder="Password"
            required
            onChange={(event) => setPassword(event.target.value)}
            value={password}
            className="outline-none border border-blue-900 rounded-full px-3 py-2"
          />
          <p className="text-red-500">{error}</p>

          <div className="flex flex-col gap-3">
            <button
              type="submit"
              className="w-full bg-blue-900 text-white py-2 rounded-full"
              disabled={loading}
            >
              {loading ? "Loading..." : "Login"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
