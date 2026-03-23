# Todo App

A clean, minimal React + Vite todo application with category tagging, filtering, and progress tracking.

## Features

- ✅ Add, edit, delete, and complete tasks
- 🏷️ Category tags: Work, Personal, Urgent
- 🔍 Filter by All / Active / Completed
- 📊 Circular progress ring
- 🕒 Relative timestamps (just now, 5m ago, etc.)
- 🧹 Clear all completed tasks at once
- ✏️ Double-click any task to edit inline

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
todo-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CategoryPicker.jsx       # Category selector buttons
│   │   ├── CategoryPicker.module.css
│   │   ├── ProgressRing.jsx         # Animated SVG ring
│   │   ├── TaskItem.jsx             # Individual task row
│   │   ├── TaskItem.module.css
│   │   ├── TodoApp.jsx              # Main app component
│   │   └── TodoApp.module.css
│   ├── hooks/
│   │   └── useTasks.js              # Task state & operations
│   ├── App.jsx                      # Root layout + footer
│   ├── App.css
│   ├── constants.js                 # Filters, categories, seed data
│   ├── index.css                    # Global reset & base styles
│   ├── main.jsx                     # React entry point
│   └── utils.js                     # Color lookup, date formatting
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Adding a Database Later

All task state lives in `src/hooks/useTasks.js`. To connect a backend:

1. Replace `useState(INITIAL_TASKS)` with a `useEffect` that fetches from your API
2. Update `addTask`, `toggleTask`, `deleteTask`, `updateTask` to call your API endpoints
3. The UI components require zero changes

Example swap:

```js
// Before (in-memory)
const [tasks, setTasks] = useState(INITIAL_TASKS)

// After (with API)
const [tasks, setTasks] = useState([])

useEffect(() => {
  fetch('/api/tasks').then(r => r.json()).then(setTasks)
}, [])
```
