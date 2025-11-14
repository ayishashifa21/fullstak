import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Customize from "./pages/Customize";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Bag from "./pages/Bag";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// ✅ Protected Route Component
function Protected({ children }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-gray-100 to-white text-gray-900">

      {/* ✅ Floating background effect */}
      <div className="fixed top-20 right-20 w-56 h-56 bg-white/40 blur-3xl rounded-full pointer-events-none" />
      <div className="fixed bottom-20 left-16 w-40 h-40 bg-gray-200/40 blur-2xl rounded-full pointer-events-none" />

      {/* ✅ Navbar with glass design */}
      <Navbar />

      {/* ✅ Main Content Wrapper with Smooth Animation */}
      <main className="flex-1 px-4 md:px-0 animate-fadeIn pt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />

          <Route
            path="/customize"
            element={
              <Protected>
                <Customize />
              </Protected>
            }
          />

          <Route path="/bag" element={<Bag />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </main>

      {/* ✅ Footer (glass) */}
      <Footer />

      {/* ✅ Toast notifications */}
      <ToastContainer position="top-right" theme="light" />
    </div>
  );
}
