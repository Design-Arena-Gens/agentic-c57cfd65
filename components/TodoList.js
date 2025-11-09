import { useState } from 'react'

export default function TodoList({ todos, onToggle, onDelete, onEdit }) {
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({ title: '', time: '', description: '', category: '' })

  const sortedTodos = [...todos].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1
    return a.time.localeCompare(b.time)
  })

  const startEdit = (todo) => {
    setEditingId(todo.id)
    setEditForm({
      title: todo.title,
      time: todo.time,
      description: todo.description || '',
      category: todo.category
    })
  }

  const saveEdit = (id) => {
    onEdit(id, editForm)
    setEditingId(null)
  }

  const cancelEdit = () => {
    setEditingId(null)
  }

  const getCategoryColor = (category) => {
    const colors = {
      personal: '#667eea',
      work: '#f59e0b',
      health: '#10b981',
      study: '#8b5cf6',
      other: '#6b7280'
    }
    return colors[category] || colors.other
  }

  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>📝 No activities yet. Add your first activity above!</p>
      </div>
    )
  }

  return (
    <div className="todo-list">
      <h2>Today's Activities ({todos.filter(t => !t.completed).length} remaining)</h2>

      {sortedTodos.map(todo => (
        <div
          key={todo.id}
          className={`todo-item ${todo.completed ? 'completed' : ''}`}
        >
          {editingId === todo.id ? (
            <div className="edit-form">
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                className="edit-input"
              />
              <input
                type="time"
                value={editForm.time}
                onChange={(e) => setEditForm({ ...editForm, time: e.target.value })}
                className="edit-input"
              />
              <textarea
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                className="edit-input"
                placeholder="Description"
                rows="2"
              />
              <select
                value={editForm.category}
                onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                className="edit-input"
              >
                <option value="personal">Personal</option>
                <option value="work">Work</option>
                <option value="health">Health</option>
                <option value="study">Study</option>
                <option value="other">Other</option>
              </select>
              <div className="edit-actions">
                <button onClick={() => saveEdit(todo.id)} className="btn-save">Save</button>
                <button onClick={cancelEdit} className="btn-cancel">Cancel</button>
              </div>
            </div>
          ) : (
            <>
              <div className="todo-left">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => onToggle(todo.id)}
                  className="todo-checkbox"
                />
                <div className="todo-content">
                  <div className="todo-header">
                    <span className="todo-time">⏰ {todo.time}</span>
                    <span
                      className="todo-category"
                      style={{ backgroundColor: getCategoryColor(todo.category) }}
                    >
                      {todo.category}
                    </span>
                  </div>
                  <h3 className="todo-title">{todo.title}</h3>
                  {todo.description && (
                    <p className="todo-description">{todo.description}</p>
                  )}
                </div>
              </div>
              <div className="todo-actions">
                <button
                  onClick={() => startEdit(todo)}
                  className="btn-edit"
                  title="Edit"
                >
                  ✏️
                </button>
                <button
                  onClick={() => onDelete(todo.id)}
                  className="btn-delete"
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  )
}
