import React, { useState, useEffect } from 'react'

/**
 * TaskForm Component
 * Form for adding and updating tasks with validation, input control, and edit cancel.
 */
function TaskForm({ onSaveTask, editingTask, onCancelEdit }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  // Sync component state with the editingTask prop (pre-fills form for edits)
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title)
      setDescription(editingTask.description || '')
      setError('') // Clear any stale error messages when switching to edit
    } else {
      // Clear form when not in edit mode
      setTitle('')
      setDescription('')
      setError('')
    }
  }, [editingTask])

  const handleSubmit = (e) => {
    e.preventDefault()

    // Form Validation: Title is required
    if (!title.trim()) {
      setError('Task title is required.')
      return
    }

    // Call parent handler to create/update
    onSaveTask({
      title: title.trim(),
      description: description.trim()
    })

    // Reset local state if adding new task (parent handles edit cleanup)
    if (!editingTask) {
      setTitle('')
      setDescription('')
    }
    setError('')
  }

  const handleCancel = () => {
    onCancelEdit()
    setTitle('')
    setDescription('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="card-panel" noValidate>
      <h2 className="form-title">
        {editingTask ? (
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ color: 'var(--primary)' }}
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
            Edit Task
          </>
        ) : (
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ color: 'var(--primary)' }}
            >
              <path d="M5 12h14" />
              <path d="M12 5v14" />
            </svg>
            Create New Task
          </>
        )}
      </h2>

      {/* Title Field */}
      <div className="form-group">
        <label htmlFor="task-title" className="form-label">
          Task Title <span style={{ color: 'var(--danger)' }}>*</span>
        </label>
        <input
          id="task-title"
          type="text"
          className="form-input"
          placeholder="e.g. Plan Weekly Sprint"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            if (e.target.value.trim()) setError('') // clear error once user starts typing
          }}
          maxLength={80}
        />
        {error && (
          <div className="error-message">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" x2="12" y1="8" y2="12" />
              <line x1="12" x2="12.01" y1="16" y2="16" />
            </svg>
            {error}
          </div>
        )}
      </div>

      {/* Description Field */}
      <div className="form-group">
        <label htmlFor="task-desc" className="form-label">
          Description (Optional)
        </label>
        <textarea
          id="task-desc"
          className="form-textarea"
          placeholder="Describe your goals, checklist items, or notes..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={500}
        />
      </div>

      {/* Action Buttons */}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingTask ? 'Update Task' : 'Add Task'}
        </button>
        {editingTask && (
          <button type="button" className="btn btn-secondary" onClick={handleCancel}>
            Cancel Edit
          </button>
        )}
      </div>
    </form>
  )
}

export default TaskForm
