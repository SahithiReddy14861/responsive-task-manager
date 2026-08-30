# Responsive Task Manager

A responsive task management web application built with React.js that allows users to create, update, and delete daily tasks through a clean, intuitive interface.

## Features
- Create new tasks with a title and description
- View all tasks in a clean card-based layout
- Edit existing tasks (form pre-fills with current data)
- Delete tasks
- Task statistics (total tasks, remaining tasks) shown dynamically
- Data persistence using localStorage — tasks stay saved even after refreshing the page
- Fully responsive design — works smoothly on both mobile and desktop screens

## Tech Stack
- **Frontend:** React.js (functional components + Hooks)
- **Build Tool:** Vite
- **Styling:** CSS (Flexbox, Grid, CSS variables, media queries)
- **Persistence:** Browser localStorage

## Project Structure
```
TaskManager/
├── src/
│   ├── App.jsx              # Main controller and state management
│   ├── App.css               # Styles, layout, responsiveness
│   ├── index.css              # Global styles and CSS variables
│   ├── main.jsx                # App entry point
│   └── components/
│       ├── TaskForm.jsx        # Add/Edit task form
│       ├── TaskList.jsx        # Task list container
│       └── TaskCard.jsx        # Individual task card
├── index.html
├── package.json
└── vite.config.js
```

## How It Works
- **Create:** Form validates input and adds a new task object to state
- **Read:** Tasks are rendered dynamically from the tasks array
- **Update:** Clicking edit loads the task into the form for editing
- **Delete:** Removes the task from the list instantly

State is managed using React's `useState` and `useEffect` hooks, with data synced to `localStorage` so tasks persist across page reloads.

## Getting Started
```bash
npm install
npm start
```
The app will run locally, typically at `http://localhost:5173/`.

## Author
Gunupati Sahithi Reddy
