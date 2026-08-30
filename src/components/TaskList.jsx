import React from 'react'
import TaskCard from './TaskCard'

/**
 * TaskList Component
 * Renders the list of tasks, or a friendly empty state if no tasks exist.
 */
function TaskList({ tasks, onToggleComplete, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon" aria-hidden="true">
          📋
        </div>
        <p className="empty-state-text">No tasks yet. Add one to get started!</p>
        <p className="empty-state-subtext">Organize your schedule, track progress, and boost productivity.</p>
      </div>
    )
  }

  return (
    <div className="tasks-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default TaskList
