"use client";

export default function TaskCard({
  id,
  title,
  done,
  onToggle,
  onDelete,
}) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-slate-800 p-4">
      <span
        className={`font-medium ${
          done
            ? "line-through text-gray-400"
            : "text-white"
        }`}
      >
        {title}
      </span>

      <div className="flex gap-2">
        <button
          onClick={() => onToggle(id)}
          className="rounded-lg bg-green-500 px-3 py-1 text-white hover:bg-green-600"
        >
          {done ? "Undo" : "Done"}
        </button>

        <button
          onClick={() => onDelete(id)}
          className="rounded-lg bg-red-500 px-3 py-1 text-white hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}