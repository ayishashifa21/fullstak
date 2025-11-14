import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/api/auth/signup", {
        name,
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userName", res.data.user?.name || "");

      nav("/");
    } catch (err) {
      setMsg(err.response?.data?.message || "Sign-up failed");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-6">Create Account</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="form-input"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="form-input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="form-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn-primary">Create Account</button>

          {msg && <p className="text-red-500 text-sm text-center">{msg}</p>}
        </form>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link className="text-black font-medium underline" to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
