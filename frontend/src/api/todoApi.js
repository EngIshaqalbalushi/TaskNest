import axios from 'axios'

const api = axios.create({
  baseURL: '/api/todos',
  headers: { 'Content-Type': 'application/json' },
})

export const getTodos = () => api.get('/')
export const createTodo = (todo) => api.post('/', todo)
export const updateTodo = (id, todo) => api.put(`/${id}`, todo)
export const toggleTodo = (id) => api.patch(`/${id}/toggle`)
export const deleteTodo = (id) => api.delete(`/${id}`)
export const exportPdf = () =>
  api.get('/export/pdf', { responseType: 'blob' })
