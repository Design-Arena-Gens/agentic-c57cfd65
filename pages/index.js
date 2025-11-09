import { useState, useEffect } from 'react'
import Head from 'next/head'
import TodoList from '../components/TodoList'
import AddTodoForm from '../components/AddTodoForm'
import AlarmNotification from '../components/AlarmNotification'

export default function Home() {
  const [todos, setTodos] = useState([])
  const [currentAlarm, setCurrentAlarm] = useState(null)
  const [notificationPermission, setNotificationPermission] = useState('default')

  useEffect(() => {
    const saved = localStorage.getItem('dailyTodos')
    if (saved) {
      setTodos(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setNotificationPermission(Notification.permission)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('dailyTodos', JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    const checkAlarms = () => {
      const now = new Date()
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`

      todos.forEach(todo => {
        if (todo.time === currentTime && !todo.completed && !todo.alarmShown) {
          setCurrentAlarm(todo)

          if (notificationPermission === 'granted') {
            new Notification('Daily Activity Reminder', {
              body: `Time for: ${todo.title}`,
              icon: '/icon.png',
              badge: '/icon.png'
            })
          }

          const audio = new Audio('/notification.mp3')
          audio.play().catch(() => {})

          setTodos(prev => prev.map(t =>
            t.id === todo.id ? { ...t, alarmShown: true } : t
          ))
        }
      })
    }

    const interval = setInterval(checkAlarms, 30000)
    checkAlarms()

    return () => clearInterval(interval)
  }, [todos, notificationPermission])

  const requestNotificationPermission = async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      const permission = await Notification.requestPermission()
      setNotificationPermission(permission)
    }
  }

  const addTodo = (todo) => {
    setTodos([...todos, { ...todo, id: Date.now(), completed: false, alarmShown: false }])
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const editTodo = (id, updatedTodo) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, ...updatedTodo, alarmShown: false } : todo
    ))
  }

  const dismissAlarm = () => {
    setCurrentAlarm(null)
  }

  return (
    <>
      <Head>
        <title>Daily Activity Planner</title>
        <meta name="description" content="Plan your daily activities with alarm reminders" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="container">
        <header className="header">
          <h1>📋 Daily Activity Planner</h1>
          <p className="subtitle">Plan your day and get reminded at the right time</p>
        </header>

        {notificationPermission !== 'granted' && (
          <div className="notification-banner">
            <p>Enable notifications to get alerted even when the app is in the background</p>
            <button onClick={requestNotificationPermission} className="btn-notification">
              Enable Notifications
            </button>
          </div>
        )}

        <div className="content">
          <AddTodoForm onAdd={addTodo} />
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </div>

        {currentAlarm && (
          <AlarmNotification
            todo={currentAlarm}
            onDismiss={dismissAlarm}
          />
        )}
      </div>
    </>
  )
}
