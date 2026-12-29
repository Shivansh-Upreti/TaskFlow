# TaskFlow

A small task board built with **React 18 + TypeScript + Vite** for Assignment 1 (Session 1: Foundations) of the React 18 training.

You can add tasks, tick them off, delete them, and filter by status. Everything is saved in the browser, so your tasks are still there after a page refresh.

## Features

- Add a task (empty or whitespace-only titles are ignored)
- Toggle a task between active and done
- Delete a task
- Filter: **All / Active / Done**
- Live count of open tasks, also shown in the browser tab title
- Tasks and the selected filter persist in `localStorage` through a custom `useLocalStorage` hook
- Empty-state message when a filter has no tasks

## Tech stack

- React 18.3
- TypeScript
- Vite
- Plain CSS

## Getting started

```bash
git clone https://github.com/Shivansh-Upreti/TaskFlow.git
cd TaskFlow
npm install
npm run dev
```

Then open http://localhost:5173.

To make a production build:

```bash
npm run build
```

## Project structure

```text
src/
├─ components/
│  ├─ TaskBoard.tsx     # owns state (tasks, filter) and the task operations
│  ├─ Header.tsx        # title + open-task count
│  ├─ AddTaskForm.tsx   # controlled input for new tasks
│  ├─ FilterBar.tsx     # All / Active / Done buttons
│  ├─ TaskList.tsx      # renders the (already filtered) list or an empty state
│  └─ TaskCard.tsx      # one task: checkbox, title, delete button
├─ hooks/
│  └─ useLocalStorage.ts  # useState that is saved to localStorage
├─ types/
│  └─ task.ts           # Task and Filter types
├─ App.tsx
├─ main.tsx
└─ index.css
```

## How it works

- **State lives in `TaskBoard`** and flows down to child components as props. Children report user actions back up through callbacks (`onAdd`, `onToggle`, `onDelete`).
- **Updates are immutable.** Each change creates a new array (`[...prev, task]`, `map`, `filter`) instead of mutating the old one, so React can detect it and re-render.
- **Derived values are not stored.** The open-task count and the filtered list are calculated during render from `tasks` and `filter`, so they can never go out of sync.
- **`useLocalStorage`** reads the saved value once on first render (lazy initialiser) and writes it back in an effect whenever it changes.

## Screenshots

### Board
<img width="100%" alt="board" src="https://github.com/user-attachments/assets/32ff9abf-7359-4eb3-8625-51390d6812f6" />

### Local Storage
<img width="100%" alt="localstorage" src="https://github.com/user-attachments/assets/4ed2e498-7a9a-4020-8b75-e6551b0eb5c0" />

## Author

Shivansh Upreti
