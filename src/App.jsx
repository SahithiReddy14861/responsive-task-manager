import React, { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import './App.css'

// Default template tasks to provide initial mock data if the user has no tasks stored yet.
const DEFAULT_TASKS = [
  {
    id: 'sample-1',
    title: 'Welcome to Task Manager! 📝',
    description: 'This is a sample task. You can mark it as complete using the checkbox on the left, edit its contents, or delete it using the action buttons on the right.',
    completed: false
  },
  {
    id: 'sample-2',
    title: 'Build a Responsive Layout 📱',
    description: 'Notice how the application layout stacks beautifully on mobile viewports and lines up side-by-side on larger desktop screens.',
    completed: true
  }
]

function App() {
  // Initialize tasks state: try to load from localStorage, fall back to DEFAULT_TASKS
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('tasks')
      return savedTasks ? JSON.parse(savedTasks) : DEFAULT_TASKS
    } catch (e) {
      console.error('Failed to parse tasks from localStorage', e)
      return DEFAULT_TASKS
    }
  })

  // State to track which task is currently being edited. If null, the form is in "Create" mode.
  const [editingTask, setEditingTask] = useState(null)

  // Sync tasks to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks))
    } catch (e) {
      console.error('Failed to persist tasks to localStorage', e)
    }
  }, [tasks])

  /**
   * CREATE or UPDATE task handler
   * Called by the TaskForm component on form submission.
   */
  const handleSaveTask = ({ title, description }) => {
    if (editingTask) {
      // UPDATE Mode
      setTasks(prevTasks =>
        prevTasks.map(task =>
          task.id === editingTask.id
            ? { ...task, title, description }
            : task
        )
      )
      setEditingTask(null) // Exit edit mode
    } else {
      // CREATE Mode
      const newTask = {
        id: Date.now().toString(),
        title,
        description,
        completed: false
      }
      setTasks(prevTasks => [...prevTasks, newTask])
    }
  }

  /**
   * DELETE task handler
   */
  const handleDeleteTask = (id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id))
    
    // If the task being deleted was currently loaded in the form for editing, cancel edit mode
    if (editingTask && editingTask.id === id) {
      setEditingTask(null)
    }
  }

  /**
   * Toggle completion checkbox handler
   */
  const handleToggleComplete = (id) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  /**
   * Activate edit mode for a task
   */
  const handleEditTask = (task) => {
    setEditingTask(task)
  }

  /**
   * Cancel edit mode
   */
  const handleCancelEdit = () => {
    setEditingTask(null)
  }

  // Calculate task statistics
  const totalTasks = tasks.length
  const completedTasks = tasks.filter(t => t.completed).length
  const remainingTasks = totalTasks - completedTasks

  return (
    <div className="app-container">
      {/* Header Banner & Stats */}
      <header className="app-header">
        <div className="app-title-group">
          <h1 className="app-title">Task Manager</h1>
          <p className="app-subtitle">Stay organized and get things done, one task at a time.</p>
        </div>
        
        {totalTasks > 0 && (
          <div className="task-stats">
            <span>Remaining Tasks:</span>
            <span className="stat-badge">{remainingTasks}</span>
            <span style={{ color: 'var(--border)' }}>|</span>
            <span>Total Tasks:</span>
            <span className="stat-badge" style={{ backgroundColor: 'var(--primary-light)' }}>
              {totalTasks}
            </span>
          </div>
        )}
      </header>

      {/* Main Grid Layout (Form & Tasks List) */}
      <main className="main-grid">
        {/* Sticky Form Section */}
        <section className="form-sticky-wrapper">
          <TaskForm
            onSaveTask={handleSaveTask}
            editingTask={editingTask}
            onCancelEdit={handleCancelEdit}
          />
        </section>

        {/* Task List Section */}
        <section>
          <h2 className="tasks-section-header">
            {editingTask ? 'Tasks List' : 'Your Tasks'}
          </h2>
          <TaskList
            tasks={tasks}
            onToggleComplete={handleToggleComplete}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
          />
        </section>
      </main>
    </div>
  )
}

export default App
