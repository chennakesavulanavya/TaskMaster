import React, { useEffect, useState } from "react";
import api from "../utils/axios";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", role: "user" });
  const { user } = useSelector(s => s.auth);

  const load = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/users");
      setUsers(data.data);
    } catch (e) {
      toast.error(e.response?.data?.message || "Failed to load users");
    } finally { setLoading(false); }
  };
  useEffect(()=>{ load(); }, []);

  const createUser = async () => {
    if (!form.email || !form.password) return toast.error("Email & Password required");
    try {
      await api.post("/users", form);
      toast.success("User created");
      setForm({ email: "", password: "", role: "user" });
      load();
    } catch (e) {
      toast.error(e.response?.data?.message || "Create failed");
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this user?")) return;
    try { await api.delete(`/users/${id}`); toast.success("User deleted"); load(); }
    catch (e) { toast.error(e.response?.data?.message || "Delete failed"); }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Manage Users</h2>
        <span className="text-slate-300">You are: {user?.role}</span>
      </div>

      <div className="card grid md:grid-cols-4 gap-3">
        <div className="md:col-span-3 grid md:grid-cols-3 gap-3">
          <input className="input" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
          <input className="input" placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
          <select className="input" value={form.role} onChange={e=>setForm({...form, role:e.target.value})}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <button className="btn btn-primary" onClick={createUser}>Create User</button>
      </div>

      {loading ? <p>Loading...</p> : (
        <div className="grid gap-3">
          {users.map(u => (
            <div key={u._id} className="card flex items-center justify-between">
              <div>
                <p className="font-medium">{u.email}</p>
                <p className="text-sm text-slate-400">{u.role}</p>
              </div>
              <button className="btn btn-danger" onClick={()=>remove(u._id)}>Delete</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
