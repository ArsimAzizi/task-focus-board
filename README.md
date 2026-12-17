# Task & Focus Board

A small React board for planning tasks: add, edit, complete, filter by category, search, and clear finished work.

Built with React 19 and Vite.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.png" />
  <img src="docs/screenshot-light.png" alt="Task & Focus Board showing the add-task form, stats with a progress bar, search, category filters and a list of four tasks" width="720" />
</picture>

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build to dist/
npm run lint     # ESLint
```

## Features

- Add tasks with a category (Work, Study, Personal) and a priority (High, Medium, Low)
- Mark tasks done, rename them inline (Enter saves, Escape cancels), or delete them
- Filter by category and search by title, both at once
- Live stats: total, completed, high priority remaining, and a progress bar
- Clear all completed tasks in one click
- Tasks are saved in the browser (localStorage) and survive a reload
- Light and dark themes that follow the system setting

## Project structure

```
src/
├── App.jsx               # Composes the board; holds filter and search state
├── constants/tasks.js    # Categories, priorities and defaults (single source of truth)
├── data/initialTasks.js  # Seed tasks
├── hooks/useTasks.js     # Task list state, every operation on it, and localStorage persistence
├── utils/tasks.js        # Pure helpers: id creation, filtering, stats
└── components/
    ├── Header.jsx
    ├── AddTaskForm.jsx
    ├── StatsBar.jsx
    ├── Toolbar.jsx       # Search and "Clear completed"
    ├── FilterBar.jsx
    ├── TaskList.jsx      # List and empty states
    ├── TaskItem.jsx      # One task, with inline editing (memoized)
    └── ui/               # Reusable primitives: Button, Select, PriorityBadge
```

## Design notes

- **Derived, not stored.** Visible tasks and stats are computed from `tasks` during render, never kept in separate state.
- **Stable callbacks.** `useTasks` returns `useCallback` handlers that take a task id, so the memoized `TaskItem` only re-renders when its own task changes.
- **Theming** uses CSS custom properties in `index.css`. To add a category or priority, edit `constants/tasks.js`; a new priority also needs a `.badge--<name>` style in `App.css`.
