import {useState} from "react";
import type {FormEvent} from "react";

interface Props {
  onAdd: (title: string) => void;
}

export function AddTaskForm({ onAdd }: Props){
  const [title, setTitle] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const clean = title.trim();
    if (!clean) return;
    onAdd(clean);
    setTitle("");
  };

  return (
    <form className="add-form" onSubmit={submit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs doing?"
      />
      <button type="submit">Add</button>
    </form>
  );
}