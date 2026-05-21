import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast, { Toaster } from 'react-hot-toast'
import jsPDF from 'jspdf'
import 'jspdf-autotable'
import { HiDownload, HiOutlineRefresh } from 'react-icons/hi'
import Header from './Header'
import TodoForm from './TodoForm'
import TodoList from './TodoList'
import * as todoApi from '../api/todoApi'

export default function TodoApp() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingTodo, setEditingTodo] = useState(null)

  const fetchTodos = useCallback(async () => {
    try {
      const res = await todoApi.getTodos()
      setTodos(res.data)
    } catch {
      toast.error('Failed to fetch todos')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchTodos() }, [fetchTodos])

  const handleCreate = async ({ title, description, status }) => {
    try {
      const res = await todoApi.createTodo({ title, description, status })
      setTodos((prev) => [res.data, ...prev])
      toast.success('Todo added!')
    } catch {
      toast.error('Failed to add todo')
    }
  }

  const handleUpdate = async ({ title, description, status }) => {
    if (!editingTodo) return
    try {
      const res = await todoApi.updateTodo(editingTodo.id, {
        title,
        description,
        status,
      })
      setTodos((prev) =>
        prev.map((t) => (t.id === editingTodo.id ? res.data : t))
      )
      setEditingTodo(null)
      toast.success('Todo updated!')
    } catch {
      toast.error('Failed to update todo')
    }
  }

  const handleToggle = async (id) => {
    const original = todos.find((t) => t.id === id)
    const cycle = { NOT_DONE: 'IN_PROCESS', IN_PROCESS: 'DONE', DONE: 'NOT_DONE' }
    const nextStatus = cycle[original?.status] || 'NOT_DONE'
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: nextStatus } : t))
    )
    try {
      const res = await todoApi.toggleTodo(id)
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? res.data : t))
      )
    } catch {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, status: original.status } : t))
      )
      toast.error('Failed to toggle status')
    }
  }

  const handleDelete = async (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
    try {
      await todoApi.deleteTodo(id)
      toast.success('Todo deleted!')
    } catch {
      toast.error('Failed to delete')
      fetchTodos()
    }
  }

  const handleEdit = (todo) => setEditingTodo(todo)
  const handleCancelEdit = () => setEditingTodo(null)

  const handleSubmit = (data) => {
    if (editingTodo) {
      handleUpdate(data)
    } else {
      handleCreate(data)
    }
  }

  const handleExportPdf = async () => {
    const toastId = toast.loading('Generating PDF...')
    try {
      const res = await todoApi.exportPdf()
      const url = window.URL.createObjectURL(new Blob([res.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', 'todos.pdf')
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
      toast.success('PDF downloaded (server)', { id: toastId })
    } catch {
      generateClientPdf(toastId)
    }
  }

  const generateClientPdf = (toastId) => {
    try {
      const doc = new jsPDF()
      const pageWidth = doc.internal.pageSize.getWidth()

      doc.setFontSize(22)
      doc.setTextColor(75, 46, 43)
      doc.text('My Todo List', pageWidth / 2, 25, { align: 'center' })

      doc.setFontSize(10)
      doc.setTextColor(180, 180, 180)
      doc.text(
        `Generated on ${new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        })}`,
        pageWidth / 2,
        34,
        { align: 'center' }
      )

      const statusLabel = (s) =>
        s === 'DONE' ? 'Done' : s === 'IN_PROCESS' ? 'In Process' : 'Not Done'

      const rows = todos.map((t, i) => [
        i + 1,
        t.title,
        t.description || '-',
        statusLabel(t.status),
      ])

      doc.autoTable({
        head: [['#', 'Title', 'Description', 'Status']],
        body: rows,
        startY: 45,
        headStyles: {
          fillColor: [192, 133, 82],
          textColor: [255, 255, 255],
          fontStyle: 'bold',
          halign: 'center',
        },
        bodyStyles: { textColor: [80, 80, 80], fontSize: 10 },
        alternateRowStyles: { fillColor: [255, 248, 240] },
        columnStyles: {
          0: { halign: 'center', cellWidth: 12 },
          3: { halign: 'center', cellWidth: 25 },
        },
        didParseCell: (data) => {
          if (data.column.index === 3) {
            if (data.cell.raw === 'Done') {
              data.cell.styles.textColor = [75, 46, 43]
              data.cell.styles.fontStyle = 'bold'
            } else if (data.cell.raw === 'In Process') {
              data.cell.styles.textColor = [192, 133, 82]
              data.cell.styles.fontStyle = 'bold'
            } else {
              data.cell.styles.textColor = [140, 90, 60]
              data.cell.styles.fontStyle = 'bold'
            }
          }
        },
      })

      const doneCount = todos.filter((t) => t.status === 'DONE').length
      const inProcessCount = todos.filter((t) => t.status === 'IN_PROCESS').length
      const notDoneCount = todos.filter((t) => t.status === 'NOT_DONE').length
      const finalY = doc.lastAutoTable.finalY + 15

      doc.setFontSize(12)
      doc.setTextColor(192, 133, 82)
      doc.text('Summary:', 14, finalY)
      doc.setFontSize(11)
      doc.setTextColor(80, 80, 80)
      doc.text(
        `${todos.length} total  |  ${doneCount} done  |  ${inProcessCount} in process  |  ${notDoneCount} not done`,
        14,
        finalY + 8
      )

      doc.save('todos.pdf')
      toast.success('PDF downloaded (client)', { id: toastId })
    } catch {
      toast.error('Failed to generate PDF', { id: toastId })
    }
  }

  return (
    <div className="app-container">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2500,
          style: {
            borderRadius: '12px',
            background: '#431407',
            color: '#fff',
            fontSize: '14px',
          },
        }}
      />
      <Header />
      <main className="main-content">
        <div className="toolbar">
          <motion.button
            className="btn btn-ghost"
            onClick={fetchTodos}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <HiOutlineRefresh size={18} />
            Refresh
          </motion.button>
          <motion.button
            className="btn btn-primary"
            onClick={handleExportPdf}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            disabled={todos.length === 0}
          >
            <HiDownload size={18} />
            Export PDF
          </motion.button>
        </div>

        <TodoForm
          onSubmit={handleSubmit}
          editingTodo={editingTodo}
          onCancelEdit={handleCancelEdit}
        />

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loader"
              className="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="spinner"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <TodoList
                todos={todos}
                onToggle={handleToggle}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
