import TodoApp from './components/TodoApp'
import './App.css'

export default function App() {
  return (
    <div className="app-layout">
      <main className="app-main">
        <TodoApp />
      </main>
      <footer className="app-footer">
        <span>Todo App &mdash; built with React + Vite</span>
      </footer>
    </div>
  )
}
