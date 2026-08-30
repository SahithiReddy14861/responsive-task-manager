import React from 'react'

/**
 * TaskCard Component
 * Renders an individual task card with edit, delete, and completion toggle capabilities.
 */
function TaskCard({ task, onToggleComplete, onEdit, onDelete }) {
  return (
    <div className={`card-panel task-card ${task.completed ? 'completed' : ''}`}>
      {/* Complete/Incomplete Checkbox */}
      <div className="task-checkbox-container">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
          aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
      </div>

      {/* Task Details */}
      <div className="task-details">
        <h3 className="task-card-title">{task.title}</h3>
        {task.description && (
          <p className="task-card-desc">{task.description}</p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="task-actions">
        {/* Edit Button */}
        <button
          onClick={() => onEdit(task)}
          className="btn-icon btn-icon-edit"
          title="Edit Task"
          aria-label={`Edit task: ${task.title}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
        </button>

        {/* Delete Button */}
        <button
          onClick={() => onDelete(task.id)}
          className="btn-icon btn-icon-delete"
          title="Delete Task"
          aria-label={`Delete task: ${task.title}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18" />
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
            <line x1="10" x2="10" y1="11" y2="17" />
            <line x1="14" x2="14" y1="11" y2="17" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default TaskCard
