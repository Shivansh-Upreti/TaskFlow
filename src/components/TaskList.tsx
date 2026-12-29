import type { Task } from "../types/task";
import { TaskCard } from "./TaskCard";

interface Props {
  tasks: Task[]; // already filtered by the parent
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskList({ tasks, onToggle, onDelete }: Props) {
  if (tasks.length === 0) {
    return <p className="empty">No tasks to display. Add a new task above.</p>;
  }
  return (
    <ul className="list">
      {tasks.map((task) => (
        <TaskCard key={task.id} {...task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}