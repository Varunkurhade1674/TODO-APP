import { useState, useRef, useEffect } from 'react'
import { getCategoryColor, formatDate } from '../utils'
import styles from './TaskItem.module.css'

export default function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing]   = useState(false)
  const [editText, setEditText] = useState(task.text)
  const inputRef = useRef(null)

  useEffect(() => {
    if (editing) inputRef.current?.focus()
  }, [editing])

  const saveEdit = () => {
    onUpdate(task.id, editText)
    setEditing(false)
  }

  const catColor = getCategoryColor(task.category)

  return (
    <li className={styles.item} style={{ opacity: task.completed ? 0.6 : 1 }}>
      {/* Checkbox */}
      <button
        className={styles.checkbox}
        onClick={() => onToggle(task.id)}
        style={{
          borderColor: task.completed ? catColor : '#B4B2A9',
          background:  task.completed ? catColor : 'transparent',
        }}
        aria-label="Toggle complete"
      >
        {task.completed && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {/* Body */}
      <div className={styles.body}>
        {editing ? (
          <input
            ref={inputRef}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') saveEdit()
              if (e.key === 'Escape') setEditing(false)
            }}
            className={styles.editInput}
          />
        ) : (
          <span
            onDoubleClick={() => setEditing(true)}
            className={styles.text}
            style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
          >
            {task.text}
          </span>
        )}

        <div className={styles.meta}>
          <span
            className={styles.catTag}
            style={{
              background: catColor + '22',
              color: catColor,
            }}
          >
            {task.category}
          </span>
          <span className={styles.time}>{formatDate(task.createdAt)}</span>
        </div>
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        <button
          className={styles.iconBtn}
          onClick={() => setEditing(true)}
          aria-label="Edit task"
          title="Edit (or double-click)"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9.5 2.5l2 2-7 7H2.5v-2l7-7z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          className={`${styles.iconBtn} ${styles.deleteBtn}`}
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 4h10M5 4V2.5h4V4M5.5 6.5v4M8.5 6.5v4M3.5 4l.5 7.5h6L11 4"
              stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </li>
  )
}
