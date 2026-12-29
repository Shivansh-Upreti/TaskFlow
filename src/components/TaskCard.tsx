import type {Task} from "../types/task";

interface Props extends Task{
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskCard({ id, title, done, onToggle, onDelete }: Props){
  return (
    <li className={done ? "card done" : "card"}>
      <input type="checkbox" checked={done} onChange={() => onToggle(id)} />
      <span>{title}</span>
      <button
        type="button"
        className="remove-btn"
        onClick={() => onDelete(id)}
        aria-label={`Remove ${title}`}
      >
        Remove
      </button>
    </li>
  );
}