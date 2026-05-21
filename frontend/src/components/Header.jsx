import { motion } from 'framer-motion'
import { HiClipboardList } from 'react-icons/hi'

export default function Header() {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 12 }}
      className="header"
    >
      <div className="header-content">
        <motion.div
          className="header-icon"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}
        >
          <HiClipboardList size={36} />
        </motion.div>
        <div>
          <h1>Todo List</h1>
          <p>Stay organized, get things done</p>
        </div>
      </div>
    </motion.header>
  )
}
