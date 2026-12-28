# FE20 - Task Management Application Using useReducer.

## Task

This is assignment FE20 from the Bloomrix Software Engineering / React JS track.

The goal is to build a task management application that demonstrates how to manage complex component state using the `useReducer` hook. The app covers all core concepts of `useReducer` including reducer functions, action types, action objects, the dispatch function, immutable state updates, initial state, and multiple state properties. It also documents the difference between `useState` and `useReducer`.

---

## Requirements Implemented

1. Task management dashboard with a sidebar layout
2. Initial task state defined in a separate file
3. Reducer function separated into its own file
4. Add tasks — form with title, description, and priority
5. Update tasks — inline edit with save and cancel
6. Delete tasks — inline delete confirmation before removing
7. Change task status — Todo, In Progress, Done
8. Change task priority — Low, Medium, High
9. Task filtering — filter by status with live counts
10. Task counts — stats cards and progress bar
11. Immutable state updates — spread operator, map, filter
12. Reducer logic in `src/reducer/taskReducer.js`
13. Meaningful action types in `src/reducer/actionTypes.js`
14. Empty states and error states on forms
15. useState vs useReducer documentation page built into the app

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React 18 | UI library |
| useReducer | Global state management for tasks |
| useState | Local form state inside components |
| Vite | Development server and build tool |
| Plain CSS (index.css) | Dark theme design system via CSS custom properties |
| JavaScript (JSX) | Component language |

No external UI libraries or state management packages are used. All state logic is written from scratch using React built-in hooks.

---

## File Structure

```
assessment-fe20/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx               Entry point, mounts App into #root
    ├── App.jsx                Root component — useReducer, sidebar, header, view toggle
    ├── index.css              Global dark theme design system (CSS variables)
    ├── reducer/
    │   ├── actionTypes.js     Named constants for all action types
    │   ├── initialState.js    Initial state shape with seed tasks
    │   └── taskReducer.js     Reducer function handling all 6 actions
    └── components/
        ├── TaskStats.jsx      Clickable stat cards + animated progress bar
        ├── TaskForm.jsx       Collapsible add-task form
        ├── TaskFilter.jsx     Filter buttons with live count badges
        ├── TaskItem.jsx       Task card — view, edit, and delete-confirm states
        ├── KanbanBoard.jsx    3-column board view (Todo / In Progress / Done)
        └── Docs.jsx           useState vs useReducer documentation page
```

---

## State Shape

```js
{
  tasks: [
    {
      id: 1,
      title: 'Task title',
      description: 'Task description',
      status: 'todo' | 'in-progress' | 'done',
      priority: 'low' | 'medium' | 'high',
    }
  ],
  filter: 'all' | 'todo' | 'in-progress' | 'done'
}
```

---

## Action Types

| Action Type | What it does |
|---|---|
| `ADD_TASK` | Adds a new task to the tasks array |
| `UPDATE_TASK` | Updates title and description of an existing task |
| `DELETE_TASK` | Removes a task by id |
| `CHANGE_STATUS` | Updates the status of a task |
| `CHANGE_PRIORITY` | Updates the priority of a task |
| `SET_FILTER` | Sets the active filter |

---

## How to Run

**Install dependencies**

```bash
npm install
```

**Start the development server**

```bash
npm run dev
```

Then open `http://localhost:5173` in your browser.

**Build for production**

```bash
npm run build
```

**Preview the production build**

```bash
npm run preview
```

---

## Features at a Glance

- Collapsible sidebar with live status counts
- Dashboard and documentation pages
- List view and Kanban board view (toggle in header)
- Clickable stat cards that act as filters
- Animated progress bar showing percentage of tasks done
- Collapsible add-task form (hidden until needed)
- Inline task editing with validation
- Delete confirmation step before a task is removed
- Priority color-coded left border on each task card
- Strikethrough styling on completed tasks
- Empty state message when no tasks match the filter
