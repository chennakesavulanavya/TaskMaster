import React, { useEffect } from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import { useSelector } from "react-redux";
import io from "socket.io-client";

const socketUrl = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

export default function App() {
  const auth = useSelector(s => s.auth);
  useEffect(() => {
    const socket = io(socketUrl, { transports: ["websocket"] });
    socket.on("tasks:updated", (payload) => {
      // Could dispatch a refresh flag, but keeping simple for demo
      console.log("Realtime:", payload);
    });
    return () => socket.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-mesh bg-fixed text-white">
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={auth.token ? <Navigate to="/dashboard" /> : <Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/users" element={<Users />} />
          </Route>
        </Routes>
      </main>
      <Toaster position="top-right" />
    </div>
  );
}

function Landing() {
  return (
    <div className="max-w-3xl mx-auto mt-20 text-center animate-floaty">
      <h1 className="text-4xl md:text-6xl font-extrabold mb-4">TaskMaster Pro</h1>
      <p className="text-slate-300 mb-8">Organize tasks, collaborate, and stay on top with a delightful UI.</p>
      <div className="flex items-center justify-center gap-4">
        <Link className="btn btn-primary" to="/register">Get Started</Link>
        <Link className="btn btn-secondary" to="/login">I have an account</Link>
      </div>
    </div>
  );
}
