import { useState } from 'react'

export default function AddTodoForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [time, setTime] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('personal')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !time) return

    onAdd({
      title: title.trim(),
      time,
      description: description.trim(),
      category
    })

    setTitle('')
    setTime('')
    setDescription('')
    setCategory('personal')
  }

  const presetActivities = [
    { title: 'Morning Workout', time: '06:00', category: 'health' },
    { title: 'Breakfast', time: '08:00', category: 'personal' },
    { title: 'Team Meeting', time: '09:00', category: 'work' },
    { title: 'Lunch Break', time: '12:00', category: 'personal' },
    { title: 'Afternoon Walk', time: '15:00', category: 'health' },
    { title: 'Dinner', time: '19:00', category: 'personal' },
    { title: 'Reading Time', time: '21:00', category: 'personal' },
  ]

  const addPreset = (activity) => {
    setTitle(activity.title)
    setTime(activity.time)
    setCategory(activity.category)
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="todo-form">
        <h2>Add New Activity</h2>

        <div className="form-group">
          <label>Activity Name</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Morning Workout"
            required
          />
        </div>

        <div className="form-group">
          <label>Time</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Description (optional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add details about this activity"
            rows="2"
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="personal">Personal</option>
            <option value="work">Work</option>
            <option value="health">Health</option>
            <option value="study">Study</option>
            <option value="other">Other</option>
          </select>
        </div>

        <button type="submit" className="btn-primary">Add Activity</button>
      </form>

      <div className="presets">
        <h3>Quick Add Presets</h3>
        <div className="preset-grid">
          {presetActivities.map((activity, index) => (
            <button
              key={index}
              onClick={() => addPreset(activity)}
              className="preset-btn"
            >
              <span className="preset-time">{activity.time}</span>
              <span className="preset-title">{activity.title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
