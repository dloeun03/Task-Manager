"use client";

export default function FilterBar({ filter, setFilter }) {
  const filters = ["all", "active", "done"];

  return (
    <div className="mb-6 flex justify-center gap-3">
      {filters.map((item) => (
        <button
          key={item}
          onClick={() => setFilter(item)}
          className={`rounded-xl px-4 py-2 font-medium transition ${
            filter === item
              ? "bg-cyan-500 text-black"
              : "bg-slate-700 text-white hover:bg-slate-600"
          }`}
        >
          {item.charAt(0).toUpperCase() + item.slice(1)}
        </button>
      ))}
    </div>
  );
}