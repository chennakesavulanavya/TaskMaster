import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/authSlice";

export default function Navbar() {
  const { user } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const nav = useNavigate();
  return (
    <header className="sticky top-0 z-50 bg-slate-900/70 backdrop-blur border-b border-white/10">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">TaskMaster</Link>
        <nav className="flex items-center gap-4">
          {user && <Link to="/dashboard" className="hover:underline">Dashboard</Link>}
          {user?.role === "admin" && <Link to="/users" className="hover:underline">Users</Link>}
          {!user ? (
            <>
              <Link to="/login" className="btn btn-secondary">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </>
          ) : (
            <button className="btn btn-danger" onClick={()=>{ dispatch(logout()); nav("/"); }}>Logout</button>
          )}
        </nav>
      </div>
    </header>
  );
}
