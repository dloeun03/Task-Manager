"use client";

export default function TaskStats({
  total,
  active,
  completed,
  onClearCompleted,
}) {
  return (
    <div className="mb-6 flex items-center justify-between rounded-xl bg-slate-800 p-4 text-white">
      <div className="flex gap-6">
        <p>Total: {total}</p>
        <p>Active: {active}</p>
        <p>Completed: {completed}</p>
      </div>

      <button
        onClick={onClearCompleted}
        className="rounded-lg bg-red-500 px-4 py-2 font-semibold hover:bg-red-600"
      >
        Clear Completed
      </button>
    </div>
  );
}