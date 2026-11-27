import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { API_URL, createTodo, deleteTodo, getTodos, updateTodo } from '../../api/todos'
import TodoForm from './TodoForm'
import TodoItem from './TodoItem'

// three.js is a big download, so the 3D scene loads separately.
// The todo list shows first and the scene appears when ready.
const Scene = lazy(() => import('../Scene/Scene'))

const FILTERS = ['All', 'Active', 'Done']

const EMPTY_MESSAGES = {
  All: 'No todos yet. Add your first one above.',
  Active: 'Nothing left to do. Every todo is done.',
  Done: 'Nothing is done yet. Tick a todo to see it here.',
}

// A ring that fills up as todos get done
function ProgressRing({ done, total }) {
  const radius = 26
  const circumference = 2 * Math.PI * radius
  const share = total ? done / total : 0

  return (
    <div
      role="img"
      aria-label={`${done} of ${total} done`}
      className="relative grid size-16 shrink-0 place-items-center"
    >
      <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90">
        <circle cx="32" cy="32" r={radius} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="5" />
        <motion.circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="var(--color-done)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference * (1 - share) }}
          transition={{ type: 'spring', stiffness: 70, damping: 16 }}
        />
      </svg>
      <span className="font-display text-sm font-semibold">
        {done}/{total}
      </span>
    </div>
  )
}

const Todo = () => {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [offline, setOffline] = useState(false) // true when the first load fails
  const [error, setError] = useState('') // error message from the last action
  const [filter, setFilter] = useState('All')

  // READ: load the todos from the API once, when the page opens
  useEffect(() => {
    getTodos()
      .then((data) => setTodos(data))
      .catch(() => setOffline(true))
      .finally(() => setLoading(false))
  }, [])

  // Runs one API action. If it fails, show the server's message.
  // Returns true or false so the form knows whether to clear itself.
  const run = async (action) => {
    setError('')
    try {
      await action()
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }

  // CREATE
  const addTodo = (text) =>
    run(async () => {
      const todo = await createTodo(text)
      setTodos((prev) => [...prev, todo])
    })

  // UPDATE: flip done / not done
  const toggleTodo = (todo) =>
    run(async () => {
      const updated = await updateTodo(todo.id, { completed: !todo.completed })
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
    })

  // UPDATE: change the text
  const editTodo = (id, text) =>
    run(async () => {
      const updated = await updateTodo(id, { text })
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
    })

  // DELETE
  const removeTodo = (id) =>
    run(async () => {
      await deleteTodo(id)
      setTodos((prev) => prev.filter((t) => t.id !== id))
    })

  const doneCount = todos.filter((t) => t.completed).length
  const counts = { All: todos.length, Active: todos.length - doneCount, Done: doneCount }
  const visibleTodos = todos.filter((t) => {
    if (filter === 'Active') return !t.completed
    if (filter === 'Done') return t.completed
    return true
  })

  return (
    <>
      {/* 3D background, fixed behind everything */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <Suspense fallback={null}>
          <Scene progress={todos.length ? doneCount / todos.length : 0} />
        </Suspense>
      </div>

      <main className="relative z-10 mx-auto w-full max-w-xl px-4 py-14 sm:py-24">
        <header className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-starlight sm:text-6xl">
              Todo Galaxy
            </h1>
            <p className="mt-2 text-dust">Every change is saved by your Express API.</p>
          </div>
          {!loading && !offline && <ProgressRing done={doneCount} total={todos.length} />}
        </header>

        {loading && (
          <div className="space-y-3" aria-label="Loading todos">
            {[0, 1, 2].map((n) => (
              <div key={n} className="shimmer h-14 rounded-2xl border border-white/5" />
            ))}
          </div>
        )}

        {offline && (
          <div role="alert" className="rounded-2xl border border-ember/40 bg-ember/10 p-6 backdrop-blur-xl">
            <h2 className="font-display text-xl font-semibold text-starlight">Can't reach the API</h2>
            <p className="mt-2 text-dust">
              The app asked <code className="text-starlight">{API_URL}/todos</code> and got no answer.
              Start the backend with <code className="text-starlight">npm run dev</code> in the backend
              folder, then try again.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-xl bg-starlight px-4 py-2 font-medium text-void transition hover:brightness-90"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !offline && (
          <>
            <TodoForm onAdd={addTodo} />

            <AnimatePresence>
              {error && (
                <motion.p
                  role="alert"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 overflow-hidden rounded-xl border border-ember/40 bg-ember/10 px-4 py-2 text-sm text-ember"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Filter tabs: the white pill slides to the active tab */}
            <nav
              aria-label="Filter todos"
              className="my-6 flex w-fit gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-xl"
            >
              {FILTERS.map((name) => (
                <button
                  key={name}
                  onClick={() => setFilter(name)}
                  aria-pressed={filter === name}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    filter === name ? 'text-void' : 'text-dust hover:text-starlight'
                  }`}
                >
                  {filter === name && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-starlight"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative">
                    {name} <span className="opacity-60">{counts[name]}</span>
                  </span>
                </button>
              ))}
            </nav>

            <ul className="space-y-3">
              <AnimatePresence>
                {visibleTodos.map((todo, index) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    index={index}
                    onToggle={toggleTodo}
                    onEdit={editTodo}
                    onDelete={removeTodo}
                  />
                ))}
              </AnimatePresence>
            </ul>

            {visibleTodos.length === 0 && (
              <p className="py-10 text-center text-dust">{EMPTY_MESSAGES[filter]}</p>
            )}

            <p className="mt-10 text-center text-sm text-dust/70">
              Tip: double-click a todo to edit it. The server keeps todos in memory, so they reset
              when it restarts.
            </p>
          </>
        )}
      </main>
    </>
  )
}

export default Todo
