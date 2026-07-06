"use client";

import TaskCard from "./TaskCard";

export default function TaskList({
  tasks,
  onToggle,
  onDelete,
}) {
  if (tasks.length === 0) {
    return (
      <div className="mt-6 rounded-xl border border-dashed border-slate-700 p-8 text-center text-slate-400">
        No tasks yet.
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          id={task.id}
          title={task.title}
          done={task.done}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}