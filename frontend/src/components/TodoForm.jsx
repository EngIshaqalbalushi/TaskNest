import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiPlus, HiX } from 'react-icons/hi'

const STATUS_OPTIONS = [
  { value: 'NOT_DONE', label: 'Not Done' },
  { value: 'IN_PROCESS', label: 'In Process' },
  { value: 'DONE', label: 'Done' },
]

export default function TodoForm({ onSubmit, editingTodo, onCancelEdit }) {
  const [title, setTitle] = useState(editingTodo?.title || '')
  const [description, setDescription] = useState(editingTodo?.description || '')
  const [status, setStatus] = useState(editingTodo?.status || 'NOT_DONE')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit({ title: title.trim(), description: description.trim(), status })
    setTitle('')
    setDescription('')
    setStatus('NOT_DONE')
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="todo-form"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      layout
    >
      <div className="form-inputs">
        <div className="input-group">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input title-input"
            autoFocus
          />
          <input
            type="text"
            placeholder="Add a description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input desc-input"
          />
        </div>
        <div className="form-row">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="status-select"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <div className="form-actions">
            <motion.button
              type="submit"
              className="btn btn-primary"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <HiPlus size={20} />
              {editingTodo ? 'Update' : 'Add'}
            </motion.button>
            <AnimatePresence>
              {editingTodo && (
                <motion.button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onCancelEdit}
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <HiX size={20} />
                  Cancel
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.form>
  )
}
