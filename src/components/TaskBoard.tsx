import {useEffect} from "react";
import type {Filter,Task} from "../types/task";
import {useLocalStorage} from "../hooks/useLocalStorage";
import {Header} from "./Header";
import {AddTaskForm} from "./AddTaskForm";
import {FilterBar} from "./FilterBar";
import {TaskList} from "./TaskList";

export function TaskBoard(){
  //State: the only two things we store. Both persist across refreshes.
  const [tasks, setTasks]=useLocalStorage<Task[]>("tasks", []);
  const [filter, setFilter]=useLocalStorage<Filter>("filter", "all");

  //Task operations: always copy, never mutate. Updater form throughout.
  const add = (title: string) =>
    setTasks((prev) => [...prev, { id: crypto.randomUUID(), title, done: false }]);

  const toggle = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const remove = (id: string) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  //Derived values: computed during render, NOT stored in state (slide 14).
  const openCount = tasks.filter((t) => !t.done).length;
  const visible =
    filter === "all" ? tasks : tasks.filter((t) => (filter === "done" ? t.done : !t.done));

  //A real outside system (the browser tab), so an effect is correct here.
  useEffect(() => {
    document.title = `TaskFlow (${openCount} open)`;
  }, [openCount]);

  return (
    <>
      <Header openCount={openCount} />
      <AddTaskForm onAdd={add} />
      <FilterBar value={filter} onChange={setFilter} />
      <TaskList tasks={visible} onToggle={toggle} onDelete={remove} />
    </>
  );
}