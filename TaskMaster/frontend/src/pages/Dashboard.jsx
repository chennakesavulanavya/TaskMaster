import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks, createTask, updateTask, deleteTask } from "../features/tasksSlice";
import toast from "react-hot-toast";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import Filters from "../components/Filters";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { items, loading, total } = useSelector(s => s.tasks);
  const { user } = useSelector(s => s.auth);
  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState({});

  useEffect(()=>{ dispatch(fetchTasks(query)); }, [dispatch, query]);

  const createAction = async (fd) => {
    const res = await dispatch(createTask(fd));
    if (res.meta.requestStatus === "fulfilled") {
      toast.success("Task created 🎉");
      setOpenForm(false);
    } else toast.error(res.payload || "Create failed");
  };

  const updateAction = async (task, fd) => {
    const res = await dispatch(updateTask({ id: task._id, formData: fd }));
    if (res.meta.requestStatus === "fulfilled") {
      toast.success("Task updated ✨");
      setEditing(null);
    } else toast.error(res.payload || "Update failed");
  };

  const deleteAction = async (task) => {
    if (!confirm("Delete this task?")) return;
    const res = await dispatch(deleteTask(task._id));
    if (res.meta.requestStatus === "fulfilled") toast.success("Task deleted 🗑️");
    else toast.error(res.payload || "Delete failed");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Hello, {user?.email}</h2>
        <button className="btn btn-primary" onClick={()=>setOpenForm(true)}>Create Task</button>
      </div>

      <Filters onChange={setQuery} />

      {loading && <p className="text-slate-300">Loading tasks...</p>}
      {!loading && items.length === 0 && <p className="text-slate-300">No tasks found.</p>}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(t => (
          <TaskCard
            key={t._id}
            task={t}
            onEdit={(task)=>setEditing(task)}
            onDelete={deleteAction}
          />
        ))}
      </div>

      {openForm && <TaskForm onSubmit={createAction} onClose={()=>setOpenForm(false)} />}
      {editing && <TaskForm initial={editing} onSubmit={(fd)=>updateAction(editing, fd)} onClose={()=>setEditing(null)} />}
    </div>
  );
}
