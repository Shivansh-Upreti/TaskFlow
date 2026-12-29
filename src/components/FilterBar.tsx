import type { Filter } from "../types/task";

interface Props {
  value: Filter;
  onChange: (f: Filter) => void;
}

const OPTIONS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "done", label: "Done" },
];

export function FilterBar({ value, onChange }: Props){
  return (
    <div className="filters">
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          className={o.value === value ? "active" : ""}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}