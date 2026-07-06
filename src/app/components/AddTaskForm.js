"use client";

import { useState } from "react";

export default function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) return;

    onAdd(title.trim());

    setTitle("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 flex gap-3"
    >
      <input
        type="text"
        placeholder="Enter a task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-500"
      />

      <button
        type="submit"
        className="rounded-xl bg-cyan-500 px-6 font-semibold text-black hover:bg-cyan-400"
      >
        Add
      </button>
    </form>
  );
}