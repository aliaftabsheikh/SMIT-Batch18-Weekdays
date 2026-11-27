import { useState } from 'react'
import { Plus } from 'lucide-react'

const TodoForm = ({ onAdd }) => {
  const [text, setText] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const value = text.trim()
    if (!value) return // the API rejects empty text, so don't send it

    setSaving(true)
    const ok = await onAdd(value)
    setSaving(false)
    if (ok) setText('') // only clear the box if the server saved it
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-2 rounded-2xl border border-white/10 bg-white/[0.06] p-2 backdrop-blur-xl transition-colors focus-within:border-aurora/60"
    >
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs doing?"
        aria-label="New todo"
        className="min-w-0 flex-1 bg-transparent px-3 py-2 text-lg outline-none placeholder:text-dust/70 focus-visible:outline-none"
      />
      <button
        type="submit"
        disabled={saving || !text.trim()}
        className="flex items-center gap-1.5 rounded-xl bg-linear-to-r from-aurora to-comet px-4 font-medium text-void transition hover:brightness-110 active:scale-95 disabled:opacity-40 disabled:active:scale-100"
      >
        <Plus size={18} strokeWidth={2.5} />
        <span className="hidden sm:inline">{saving ? 'Adding…' : 'Add todo'}</span>
      </button>
    </form>
  )
}

export default TodoForm
