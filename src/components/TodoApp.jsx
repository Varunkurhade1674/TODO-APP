import { useState, useRef } from 'react'
import { FILTERS } from '../constants'
import { useTasks } from '../hooks/useTasks'
import ProgressRing from './ProgressRing'
import CategoryPicker from './CategoryPicker'
import TaskItem from './TaskItem'
import styles from './TodoApp.module.css'

export default function TodoApp() {
  const { tasks, addTask, toggleTask, deleteTask, updateTask, clearCompleted } = useTasks()
  const [input, setInput]     = useState('')
  const [filter, setFilter]   = useState('All')
  const [category, setCategory] = useState('Work')
  const inputRef = useRef(null)

  const handleAdd = () => {
    addTask(input, category)
    setInput('')
    inputRef.current?.focus()
  }

  const filtered = tasks.filter((t) => {
    if (filter === 'Active')    return !t.completed
    if (filter === 'Completed') return  t.completed
    return true
  })

  const activeCount    = tasks.filter((t) => !t.completed).length
  const completedCount = tasks.filter((t) =>  t.completed).length
  const progress       = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>My Tasks</h1>
          <p className={styles.subtitle}>{activeCount} remaining &middot; {completedCount} done</p>
        </div>
        <ProgressRing progress={progress} />
      </div>

      {/* Add task */}
      <div className={styles.addSection}>
        <CategoryPicker selected={category} onChange={setCategory} />
        <div className={styles.inputRow}>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="Add a new task…"
            className={styles.input}
          />
          <button
            onClick={handleAdd}
            disabled={!input.trim()}
            className={styles.addBtn}
            aria-label="Add task"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 3v12M3 9h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className={styles.filters}>
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={styles.filterBtn}
            style={{
              color:        filter === f ? '#7F77DD' : '#888780',
              borderBottom: filter === f ? '2px solid #7F77DD' : '2px solid transparent',
              fontWeight:   filter === f ? 600 : 400,
            }}
          >
            {f}
          </button>
        ))}
        {completedCount > 0 && (
          <button onClick={clearCompleted} className={styles.clearBtn}>
            Clear completed
          </button>
        )}
      </div>

      {/* Task list */}
      <ul className={styles.list}>
        {filtered.length === 0 && (
          <li className={styles.empty}>
            {filter === 'Completed' ? 'No completed tasks yet.' : 'Nothing here — add a task above!'}
          </li>
        )}
        {filtered.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onUpdate={updateTask}
          />
        ))}
      </ul>

      <p className={styles.hint}>Double-click any task to edit it</p>
    </div>
  )
}
