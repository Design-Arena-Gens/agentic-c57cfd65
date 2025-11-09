import { useEffect } from 'react'

export default function AlarmNotification({ todo, onDismiss }) {
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Escape') {
        onDismiss()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [onDismiss])

  return (
    <div className="alarm-overlay" onClick={onDismiss}>
      <div className="alarm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="alarm-header">
          <span className="alarm-icon">⏰</span>
          <h2>Activity Reminder!</h2>
        </div>

        <div className="alarm-content">
          <div className="alarm-time">{todo.time}</div>
          <h3 className="alarm-title">{todo.title}</h3>
          {todo.description && (
            <p className="alarm-description">{todo.description}</p>
          )}
          <span className="alarm-category">{todo.category}</span>
        </div>

        <div className="alarm-actions">
          <button onClick={onDismiss} className="btn-dismiss">
            Got it!
          </button>
        </div>

        <p className="alarm-hint">Press ESC to dismiss</p>
      </div>
    </div>
  )
}
