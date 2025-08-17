import React from "react";

export default function TaskCard({ task, onEdit, onDelete }) {
  const getStatusBadge = (status) => {
    switch (status) {
      case "todo":
        return { label: "Todo", style: "bg-gray-700 text-gray-200", icon: "📝" };
      case "in-progress":
        return { label: "In-progress", style: "bg-yellow-600 text-white", icon: "⏳" };
      case "done":
        return { label: "Done", style: "bg-green-600 text-white", icon: "✅" };
      default:
        return { label: status, style: "bg-gray-600 text-white", icon: "" };
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "low":
        return { label: "Low", style: "bg-blue-600 text-white", icon: "⬇️" };
      case "medium":
        return { label: "Medium", style: "bg-purple-600 text-white", icon: "⚖️" };
      case "high":
        return { label: "High", style: "bg-red-600 text-white", icon: "⚡" };
      default:
        return { label: priority, style: "bg-gray-600 text-white", icon: "" };
    }
  };

  const status = getStatusBadge(task.status);
  const priority = getPriorityBadge(task.priority);

  return (
    <div className="card space-y-2">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="text-lg font-semibold">{task.title}</h4>
          <p className="text-slate-300 text-sm">{task.description}</p>
        </div>
        <div className="text-right flex gap-2">
          <span
            className={`text-xs px-2 py-1 rounded-full whitespace-nowrap flex items-center gap-1 ${status.style}`}
          >
            {status.icon} {status.label}
          </span>
          <span
            className={`text-xs px-2 py-1 rounded-full whitespace-nowrap flex items-center gap-1 ${priority.style}`}
          >
            {priority.icon} {priority.label}
          </span>
        </div>
      </div>

      <div className="text-sm text-slate-300">
        {task.dueDate && <p>Due: {new Date(task.dueDate).toLocaleDateString()}</p>}
        {task.assignedTo && <p>Assigned to: {task.assignedTo.email}</p>}
      </div>

      {task.attachments?.length > 0 && (
        <div className="text-sm">
          <p className="text-slate-400">Attachments:</p>
          <ul className="list-disc pl-6">
            {task.attachments.map((a) => (
              <li key={a.filename}>
                <a
                  className="underline"
                  href={`${import.meta.env.VITE_API_URL}/api/docs/${a.filename}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {a.originalName}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex justify-end gap-2 pt-2">
        <button className="btn btn-secondary" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(task)}>
          Delete
        </button>
      </div>
    </div>
  );
}
