import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginThunk } from "../features/authSlice";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const dispatch = useDispatch();
  const { loading } = useSelector(s => s.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (!email || !password) return toast.error("Email & Password required");
    const res = await dispatch(loginThunk({ email, password }));
    if (res.meta.requestStatus === "fulfilled") {
      toast.success("Logged in");
      nav("/dashboard");
    } else {
      toast.error(res.payload || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-14 card">
      <h2 className="text-2xl font-bold mb-4">Welcome back</h2>
      <form onSubmit={submit} className="space-y-3">
        <div>
          <label className="label">Email</label>
          <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div>
          <label className="label">Password</label>
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" />
        </div>
        <button className="btn btn-primary w-full" disabled={loading}>{loading ? "Loading..." : "Login"}</button>
        <p className="text-sm text-slate-300">No account? <Link className="underline" to="/register">Register</Link></p>
      </form>
    </div>
  );
}
