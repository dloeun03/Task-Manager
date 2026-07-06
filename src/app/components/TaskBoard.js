"use client";

import { useState, useEffect } from "react";

import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";
import TaskStats from "./TaskStats";
import FilterBar from "./FilterBar";

export default function TaskBoard() {
  const [tasks, setTasks] = useState(() => {
    if (typeof window === "undefined") return [];

    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleAdd(title) {
    const newTask = {
      id: Date.now(),
      title,
      done: false,
    };

    setTasks([...tasks, newTask]);
  }

  function handleToggle(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  }

  function handleDelete(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function handleClearCompleted() {
    setTasks(tasks.filter((task) => !task.done));
  }

  const total = tasks.length;
  const completed = tasks.filter((task) => task.done).length;
  const active = total - completed;

  const visibleTasks =
    filter === "active"
      ? tasks.filter((task) => !task.done)
      : filter === "done"
      ? tasks.filter((task) => task.done)
      : tasks;

  return (
    <div className="w-full max-w-3xl rounded-3xl bg-slate-900 p-8 shadow-2xl">

      <h1 className="mb-8 text-center text-4xl font-bold text-cyan-400">
        My Task Manager
      </h1>

      <TaskStats
        total={total}
        active={active}
        completed={completed}
        onClearCompleted={handleClearCompleted}
      />

      <AddTaskForm onAdd={handleAdd} />

      <FilterBar
        filter={filter}
        setFilter={setFilter}
      />

      <TaskList
        tasks={visibleTasks}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />

    </div>
  );
}