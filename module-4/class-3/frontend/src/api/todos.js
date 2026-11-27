// Every call to our Express API lives in this one file.
// To point the app at another server, set VITE_API_URL in frontend/.env
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

// Shared helper: sends the request, reads the JSON, and throws the
// server's own error message (e.g. "Text is required") when status isn't 2xx.
async function request(path, options = {}) {
  let res
  try {
    res = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    // fetch only throws when there is no answer at all (server is off)
    throw new Error(`Can't reach the API at ${API_URL}. Is the backend running?`)
  }

  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Request failed')
  return data
}

// READ all todos            -> GET /todos
export const getTodos = () => request('/todos')

// CREATE a todo             -> POST /todos
export const createTodo = (text) =>
  request('/todos', { method: 'POST', body: JSON.stringify({ text }) })

// UPDATE text or completed  -> PUT /todos/:id
export const updateTodo = (id, changes) =>
  request(`/todos/${id}`, { method: 'PUT', body: JSON.stringify(changes) })

// DELETE a todo             -> DELETE /todos/:id
export const deleteTodo = (id) => request(`/todos/${id}`, { method: 'DELETE' })
