import React, { useState } from "react";

export default function Filters({ onChange }) {
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [q, setQ] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState("desc");

  const run = () => onChange({ status, priority, q, sortBy, order });

  return (
    <div className="card grid md:grid-cols-5 gap-3 items-end">
      <div>
        <label className="label">Search</label>
        <input className="input" placeholder="Title contains..." value={q} onChange={e=>setQ(e.target.value)} />
      </div>
      <div>
        <label className="label">Status</label>
        <select className="input" value={status} onChange={e=>setStatus(e.target.value)}>
          <option value="">All</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>
      <div>
        <label className="label">Priority</label>
        <select className="input" value={priority} onChange={e=>setPriority(e.target.value)}>
          <option value="">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <div>
        <label className="label">Sort By</label>
        <select className="input" value={sortBy} onChange={e=>setSortBy(e.target.value)}>
          <option value="createdAt">Created</option>
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority</option>
          <option value="status">Status</option>
        </select>
      </div>
      <div className="flex gap-2">
        <select className="input" value={order} onChange={e=>setOrder(e.target.value)}>
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>
        <button className="btn btn-primary w-full" onClick={run}>Apply</button>
      </div>
    </div>
  );
}
