import { motion } from 'framer-motion'
import { HiCheckCircle, HiPencil, HiTrash } from 'react-icons/hi'
import { MdRadioButtonUnchecked } from 'react-icons/md'
import { FiClock, FiCheck } from 'react-icons/fi'

const STATUS_CONFIG = {
  DONE: {
    icon: HiCheckCircle,
    iconClass: 'icon-done',
    badgeClass: 'done',
    label: 'Done',
    borderClass: 'status-done',
  },
  IN_PROCESS: {
    icon: FiClock,
    iconClass: 'icon-in-process',
    badgeClass: 'in-process',
    label: 'In Process',
    borderClass: 'status-in-process',
  },
  NOT_DONE: {
    icon: MdRadioButtonUnchecked,
    iconClass: 'icon-not-done',
    badgeClass: 'not-done',
    label: 'Not Done',
    borderClass: 'status-not-done',
  },
}

export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const config = STATUS_CONFIG[todo.status] || STATUS_CONFIG.NOT_DONE
  const StatusIcon = config.icon

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -50, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 50, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      whileHover={{ scale: 1.01, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
      className={`todo-item ${config.borderClass}`}
    >
      <motion.button
        className="todo-checkbox"
        onClick={() => onToggle(todo.id)}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.9 }}
        title={`Status: ${config.label}. Click to change`}
      >
        <StatusIcon size={28} className={config.iconClass} />
      </motion.button>

      <div className="todo-content">
        <span className={`todo-title ${todo.status === 'DONE' ? 'done-title' : ''}`}>
          {todo.title}
        </span>
        {todo.description && (
          <span className="todo-desc">{todo.description}</span>
        )}
        <div className="todo-meta">
          <span className={`status-badge ${config.badgeClass}`}>
            <FiCheck size={10} />
            {config.label}
          </span>
          <span className="todo-date">
            {new Date(todo.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
        </div>
      </div>

      <div className="todo-actions">
        <motion.button
          className="btn-icon edit"
          onClick={() => onEdit(todo)}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          title="Edit"
        >
          <HiPencil size={18} />
        </motion.button>
        <motion.button
          className="btn-icon delete"
          onClick={() => onDelete(todo.id)}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          title="Delete"
        >
          <HiTrash size={18} />
        </motion.button>
      </div>
    </motion.div>
  )
}
