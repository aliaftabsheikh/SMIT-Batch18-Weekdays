import { useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { Check, Pencil, Trash2, X } from 'lucide-react'

const TodoItem = ({ todo, index, onToggle, onEdit, onDelete }) => {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)
  const reduceMotion = useReducedMotion()

  // 3D tilt: x and y hold where the mouse is over the card (-0.5 to 0.5).
  // useTransform turns that into degrees, useSpring makes it smooth.
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const spring = { stiffness: 220, damping: 18 }
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), spring)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), spring)

  const handleMouseMove = (e) => {
    if (reduceMotion) return
    const box = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - box.left) / box.width - 0.5)
    y.set((e.clientY - box.top) / box.height - 0.5)
  }

  const resetTilt = () => {
    x.set(0)
    y.set(0)
  }

  const startEditing = () => {
    setDraft(todo.text)
    setEditing(true)
  }

  const saveEdit = async () => {
    const text = draft.trim()
    if (!text || text === todo.text) return setEditing(false) // nothing to save
    const ok = await onEdit(todo.id, text)
    if (ok) setEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') saveEdit()
    if (e.key === 'Escape') setEditing(false)
  }

  const iconButton =
    'grid size-9 place-items-center rounded-lg text-dust transition hover:bg-white/10 hover:text-starlight'

  return (
    // Outer <li>: flips in when added, flies out when deleted, slides when the list changes
    <motion.li
      layout
      initial={{ opacity: 0, rotateX: -75, y: 24 }}
      animate={{ opacity: 1, rotateX: 0, y: 0 }}
      exit={{ opacity: 0, x: 140, rotateY: 35, scale: 0.9, transition: { duration: 0.3 } }}
      transition={{ type: 'spring', stiffness: 260, damping: 24, delay: index * 0.06 }}
      style={{ transformPerspective: 900 }}
    >
      {/* Inner card: tilts toward the mouse */}
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        className={`flex items-center gap-3 rounded-2xl border px-4 py-3 backdrop-blur-xl transition-colors ${
          todo.completed
            ? 'border-done/30 bg-done/[0.08]'
            : 'border-white/10 bg-white/[0.06] hover:border-white/20'
        }`}
      >
        {/* Toggle done -> PUT { completed } */}
        <button
          onClick={() => onToggle(todo)}
          aria-label={todo.completed ? `Mark "${todo.text}" as not done` : `Mark "${todo.text}" as done`}
          className={`grid size-7 shrink-0 place-items-center rounded-full border-2 transition ${
            todo.completed ? 'border-done bg-done text-void' : 'border-white/25 hover:border-aurora'
          }`}
        >
          {todo.completed && <Check size={16} strokeWidth={3} />}
        </button>

        {editing ? (
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Edit todo"
            className="min-w-0 flex-1 rounded-lg bg-white/10 px-2 py-1 outline-none ring-1 ring-aurora/60 focus-visible:outline-none"
          />
        ) : (
          <span
            onDoubleClick={startEditing}
            className={`min-w-0 flex-1 break-words transition-colors ${
              todo.completed ? 'text-dust line-through decoration-done/70' : ''
            }`}
          >
            {todo.text}
          </span>
        )}

        <div className="flex shrink-0 gap-0.5">
          {editing ? (
            <>
              <button onClick={saveEdit} aria-label="Save changes" className={iconButton}>
                <Check size={17} />
              </button>
              <button onClick={() => setEditing(false)} aria-label="Cancel editing" className={iconButton}>
                <X size={17} />
              </button>
            </>
          ) : (
            <button onClick={startEditing} aria-label={`Edit "${todo.text}"`} className={iconButton}>
              <Pencil size={16} />
            </button>
          )}
          {/* Delete -> DELETE /todos/:id */}
          <button
            onClick={() => onDelete(todo.id)}
            aria-label={`Delete "${todo.text}"`}
            className={`${iconButton} hover:bg-ember/15 hover:text-ember`}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </motion.div>
    </motion.li>
  )
}

export default TodoItem
