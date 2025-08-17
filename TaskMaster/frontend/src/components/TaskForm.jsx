import React, { useState } from "react";
import toast from "react-hot-toast";

export default function TaskForm({ onSubmit, initial, onClose }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [status, setStatus] = useState(initial?.status || "todo");
  const [priority, setPriority] = useState(initial?.priority || "medium");
  const [dueDate, setDueDate] = useState(initial?.dueDate ? initial.dueDate.substring(0,10) : "");
  const [files, setFiles] = useState([]);

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return toast.error("Title is required");
    const fd = new FormData();
    fd.append("title", title);
    fd.append("description", description);
    fd.append("status", status);
    fd.append("priority", priority);
    if (dueDate) fd.append("dueDate", dueDate);
    for (let f of files) fd.append("attachments", f);
    onSubmit(fd);
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4">
      <form onSubmit={submit} className="card w-full max-w-lg space-y-3">
        <h3 className="text-xl font-semibold">{initial ? "Edit Task" : "Create Task"}</h3>
        <div>
          <label className="label">Title</label>
          <input className="input" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Task title" />
        </div>
        <div>
          <label className="label">Description</label>
          <textarea className="input min-h-[90px]" value={description} onChange={e=>setDescription(e.target.value)} placeholder="Describe the task"/>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Status</label>
            <select className="input" value={status} onChange={e=>setStatus(e.target.value)}>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div>
            <label className="label">Priority</label>
            <select className="input" value={priority} onChange={e=>setPriority(e.target.value)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Due Date</label>
            <input className="input" type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
          </div>
          <div>
            <label className="label">Attach up to 3 PDFs</label>
            <input className="input" type="file" accept="application/pdf" multiple onChange={e=>setFiles(Array.from(e.target.files).slice(0,3))} />
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary">{initial ? "Update" : "Create"}</button>
        </div>
      </form>
    </div>
  );
}
