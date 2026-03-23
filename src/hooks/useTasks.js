import { useState } from 'react'
import { INITIAL_TASKS } from '../constants'
import { generateId } from '../utils'

export function useTasks() {
  const [tasks, setTasks] = useState(INITIAL_TASKS)

  const addTask = (text, category) => {
    if (!text.trim()) return
    setTasks((prev) => [
      { id: generateId(), text: text.trim(), completed: false, category, createdAt: Date.now() },
      ...prev,
    ])
  }

  const toggleTask = (id) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )

  const deleteTask = (id) =>
    setTasks((prev) => prev.filter((t) => t.id !== id))

  const updateTask = (id, text) => {
    if (!text.trim()) return
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: text.trim() } : t))
    )
  }

  const clearCompleted = () =>
    setTasks((prev) => prev.filter((t) => !t.completed))

  return { tasks, addTask, toggleTask, deleteTask, updateTask, clearCompleted }
}
