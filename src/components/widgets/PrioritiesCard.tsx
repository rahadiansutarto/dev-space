import { useEffect, useMemo, useState, type KeyboardEvent } from 'react'
import { Card } from '../Card'
import { priorities } from '../../system/space'

type Priority = {
  id: string
  text: string
  done: boolean
}

const STORAGE_KEY = 'raha-space.priorities'

const initialPriorities = (): Priority[] =>
  priorities.map((text, i) => ({
    id: `seed-${i}`,
    text,
    done: false,
  }))

export function PrioritiesCard({ index }: { index: number }) {
  const [items, setItems] = useState<Priority[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : initialPriorities()
    } catch {
      return initialPriorities()
    }
  })
  const [draft, setDraft] = useState('')
  const [editing, setEditing] = useState<string | null>(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const doneCount = items.filter(item => item.done).length
  const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0
  const next = useMemo(() => items.find(item => !item.done)?.text ?? 'Stack clear', [items])

  const addItem = () => {
    const text = draft.trim()
    if (!text) return
    setItems(list => [{ id: crypto.randomUUID(), text, done: false }, ...list])
    setDraft('')
  }

  const onDraftKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') addItem()
  }

  const updateItem = (id: string, text: string) => {
    setItems(list => list.map(item => (item.id === id ? { ...item, text } : item)))
  }

  return (
    <Card index={index} label="Today" right={`${doneCount}/${items.length} done`} className="priority-card">
      <div className="priority-head">
        <div className="priority-score">{pct}<small>%</small></div>
        <div>
          <div className="mono-sub">Next</div>
          <div className="priority-next">{next}</div>
        </div>
      </div>
      <div className="priority-meter">
        <span style={{ width: `${pct}%` }} />
      </div>
      <div className="priority-add">
        <input
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={onDraftKey}
          placeholder="ADD PRIORITY..."
          aria-label="Add priority"
        />
        <button type="button" onClick={addItem}>+</button>
      </div>
      <ol className="priority-list">
        {items.map((item, i) => (
          <li key={item.id} className={item.done ? 'done' : ''}>
            <button
              type="button"
              className="priority-check"
              onClick={() => setItems(list => list.map(row => (row.id === item.id ? { ...row, done: !row.done } : row)))}
              aria-label={item.done ? 'Mark priority incomplete' : 'Mark priority complete'}
            >
              {String(i + 1).padStart(2, '0')}
            </button>
            {editing === item.id ? (
              <input
                className="priority-edit"
                value={item.text}
                autoFocus
                onChange={e => updateItem(item.id, e.target.value)}
                onBlur={() => setEditing(null)}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === 'Escape') setEditing(null)
                }}
              />
            ) : (
              <button type="button" className="priority-text" onDoubleClick={() => setEditing(item.id)} onClick={() => setEditing(item.id)}>
                {item.text}
              </button>
            )}
            <button
              type="button"
              className="priority-delete"
              onClick={() => setItems(list => list.filter(row => row.id !== item.id))}
              aria-label="Delete priority"
            >
              x
            </button>
          </li>
        ))}
      </ol>
      <button type="button" className="priority-reset" onClick={() => setItems(initialPriorities())}>
        Reset stack
      </button>
    </Card>
  )
}
