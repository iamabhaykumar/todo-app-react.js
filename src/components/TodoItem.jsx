import React from "react";

export default function TodoItem({ task, onEdit, onDelete, onToggle }) {
  const overdue =
    task.due && !task.completed && new Date(task.due + "T23:59:59") < new Date();

  return (
    <li
      className={`flex items-start gap-3 p-3 rounded border bg-white dark:bg-gray-800 shadow ${
        task.completed ? "opacity-60 line-through" : ""
      }`}
    >
      <input type="checkbox" checked={task.completed} onChange={onToggle} />
      <div className="flex-1">
        <div className="flex items-center gap-3">
          <span className="font-medium">{task.text}</span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full text-white ${
              task.priority === "High"
                ? "bg-red-500"
                : task.priority === "Medium"
                ? "bg-yellow-500"
                : "bg-green-500"
            }`}
          >
            {task.priority}
          </span>
          {task.due && (
            <span
              className={`text-sm ${
                overdue ? "text-red-500 font-semibold" : "text-gray-400"
              }`}
            >
              Due: {new Date(task.due).toLocaleDateString()}
            </span>
          )}
        </div>

        {overdue && <div className="text-sm text-red-500 mt-1">Overdue</div>}

        <div className="mt-2 flex gap-2">
          <button onClick={onEdit} className="text-sm px-2 py-1 border rounded">
            Edit
          </button>
          <button
            onClick={onDelete}
            className="text-sm px-2 py-1 border rounded"
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}
