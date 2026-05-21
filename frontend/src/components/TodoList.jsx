import { motion, AnimatePresence } from 'framer-motion'
import TodoItem from './TodoItem'

export default function TodoList({ todos, onToggle, onEdit, onDelete }) {
  if (todos.length === 0) {
    return (
      <motion.div
        className="empty-state"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <motion.div
          className="empty-icon"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <rect x="10" y="8" width="60" height="64" rx="8" stroke="#f97316" strokeWidth="2" fill="none"/>
            <line x1="22" y1="28" x2="58" y2="28" stroke="#f97316" strokeWidth="2" strokeLinecap="round"/>
            <line x1="22" y1="40" x2="50" y2="40" stroke="#fed7aa" strokeWidth="2" strokeLinecap="round"/>
            <line x1="22" y1="52" x2="44" y2="52" stroke="#fed7aa" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </motion.div>
        <h3>No todos yet</h3>
        <p>Add your first todo above to get started!</p>
      </motion.div>
    )
  }

  const doneCount = todos.filter((t) => t.status === 'DONE').length
  const progress = todos.length > 0 ? (doneCount / todos.length) * 100 : 0

  return (
    <div className="todo-list-wrapper">
      <motion.div
        className="progress-bar-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="progress-info">
          <span className="progress-text">{doneCount} of {todos.length} done</span>
          <span className="progress-pct">{Math.round(progress)}%</span>
        </div>
        <div className="progress-track">
          <motion.div
            className="progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </div>
      </motion.div>

      <AnimatePresence mode="popLayout">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
