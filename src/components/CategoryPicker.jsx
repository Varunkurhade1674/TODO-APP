import { CATEGORIES } from '../constants'
import styles from './CategoryPicker.module.css'

export default function CategoryPicker({ selected, onChange }) {
  return (
    <div className={styles.row}>
      {CATEGORIES.map((c) => (
        <button
          key={c.label}
          onClick={() => onChange(c.label)}
          className={styles.btn}
          style={{
            background:   selected === c.label ? c.color : 'transparent',
            color:        selected === c.label ? '#fff'  : '#888780',
            borderColor:  selected === c.label ? c.color : '#D3D1C7',
          }}
        >
          {c.label}
        </button>
      ))}
    </div>
  )
}
