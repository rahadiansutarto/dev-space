import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useCtl } from '../../system/hooks'
import { play, SFX } from '../../system/sound'
import {
  useSubscriptions,
  type Subscription,
  type SubscriptionDraft,
} from '../../system/subscriptions'

const emptyDraft = (): SubscriptionDraft => ({
  name: '',
  detail: '',
  cost: '',
  due: '',
  cycle: 'monthly',
})

function SubscriptionGroup({ title, items }: { title: string; items: Subscription[] }) {
  if (!items.length) return null
  return (
    <section className="subscription-group">
      <div className="subscription-heading">{title}</div>
      {items.map(sub => (
        <div className="feed-row subscription-row" key={sub.id}>
          <span>
            <strong>{sub.name}</strong>
            <span className="dim"> · {sub.detail}</span>
            <span className="subscription-due">Renews {sub.due}</span>
          </span>
          <span className="dim">{sub.cost}</span>
        </div>
      ))}
    </section>
  )
}

export function SubscriptionPanel() {
  const ctl = useCtl()
  const { items, add, remove } = useSubscriptions()
  const [mode, setMode] = useState<'add' | 'remove' | null>(null)
  const [draft, setDraft] = useState<SubscriptionDraft>(emptyDraft)
  const [selected, setSelected] = useState<string[]>([])

  const monthly = items.filter(sub => sub.cycle === 'monthly')
  const yearly = items.filter(sub => sub.cycle === 'yearly')

  const openAdd = () => {
    if (ctl.soundOn) play(SFX.page, { cooldown: false })
    setDraft(emptyDraft())
    setMode('add')
  }

  const openRemove = () => {
    if (ctl.soundOn) play(SFX.page, { cooldown: false })
    setSelected([])
    setMode('remove')
  }

  const close = () => {
    if (ctl.soundOn) play(SFX.release, { cooldown: false })
    setMode(null)
    setSelected([])
  }

  useEffect(() => {
    if (!mode) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode, ctl.soundOn])

  const submitAdd = (e: FormEvent) => {
    e.preventDefault()
    const name = draft.name.trim()
    if (!name) return
    add({
      name,
      detail: draft.detail.trim() || 'Subscription',
      cost: draft.cost.trim() || '—',
      due: draft.due.trim() || 'TBD',
      cycle: draft.cycle,
    })
    if (ctl.soundOn) play(SFX.release, { cooldown: false })
    setMode(null)
  }

  const submitRemove = () => {
    if (!selected.length) return
    remove(selected)
    if (ctl.soundOn) play(SFX.release, { cooldown: false })
    setMode(null)
    setSelected([])
  }

  const toggleSelected = (id: string) => {
    setSelected(list => (list.includes(id) ? list.filter(x => x !== id) : [...list, id]))
  }

  return (
    <div className="subscription-panel">
      <div className="subscription-panel-top">
        <div className="mono-sub subscription-panel-meta">
          {monthly.length} monthly · {yearly.length} yearly
        </div>
        <div className="subscription-actions">
          <button type="button" onClick={openAdd}>
            Add
          </button>
          <button type="button" onClick={openRemove} disabled={!items.length}>
            Remove
          </button>
        </div>
      </div>
      <div className="feed-rows subscription-panel-rows">
        <SubscriptionGroup title="Monthly" items={monthly} />
        <SubscriptionGroup title="Yearly" items={yearly} />
        {!items.length && <div className="mono-sub">No subscriptions yet</div>}
      </div>
      <div className="mono-sub subscription-panel-foot">Check renewal dates before billing</div>

      <AnimatePresence>
        {mode === 'add' && (
          <motion.div
            className="routine-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={close}
          >
            <motion.div
              className="routine-modal subscription-modal"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              onClick={e => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="sub-add-title"
            >
              <div className="routine-head">
                <div>
                  <span className="week-day-code">Subs</span>
                  <h2 id="sub-add-title">Add subscription</h2>
                  <p>Name, detail, cycle, due, cost</p>
                </div>
                <button type="button" onClick={close} aria-label="Close add subscription">
                  Close
                </button>
              </div>
              <form className="subscription-form" onSubmit={submitAdd}>
                <label>
                  <span>Name</span>
                  <input
                    value={draft.name}
                    onChange={e => setDraft(d => ({ ...d, name: e.target.value }))}
                    placeholder="Disney+"
                    autoFocus
                    required
                  />
                </label>
                <label>
                  <span>Description</span>
                  <input
                    value={draft.detail}
                    onChange={e => setDraft(d => ({ ...d, detail: e.target.value }))}
                    placeholder="Membership"
                  />
                </label>
                <fieldset className="subscription-cycle">
                  <legend>Billing</legend>
                  <div className="subscription-cycle-tabs">
                    <button
                      type="button"
                      className={draft.cycle === 'monthly' ? 'on' : ''}
                      onClick={() => setDraft(d => ({ ...d, cycle: 'monthly' }))}
                    >
                      Monthly
                    </button>
                    <button
                      type="button"
                      className={draft.cycle === 'yearly' ? 'on' : ''}
                      onClick={() => setDraft(d => ({ ...d, cycle: 'yearly' }))}
                    >
                      Yearly
                    </button>
                  </div>
                </fieldset>
                <label>
                  <span>Due date</span>
                  <input
                    value={draft.due}
                    onChange={e => setDraft(d => ({ ...d, due: e.target.value }))}
                    placeholder="6 Aug"
                  />
                </label>
                <label>
                  <span>Cost</span>
                  <input
                    value={draft.cost}
                    onChange={e => setDraft(d => ({ ...d, cost: e.target.value }))}
                    placeholder="Rp 119.000"
                  />
                </label>
                <div className="subscription-form-actions">
                  <button type="button" className="ghost" onClick={close}>
                    Cancel
                  </button>
                  <button type="submit">Add</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}

        {mode === 'remove' && (
          <motion.div
            className="routine-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={close}
          >
            <motion.div
              className="routine-modal subscription-modal"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              onClick={e => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="sub-remove-title"
            >
              <div className="routine-head">
                <div>
                  <span className="week-day-code">Subs</span>
                  <h2 id="sub-remove-title">Remove subscriptions</h2>
                  <p>Pick what to drop</p>
                </div>
                <button type="button" onClick={close} aria-label="Close remove subscription">
                  Close
                </button>
              </div>
              <div className="subscription-remove-list">
                {items.map(sub => {
                  const on = selected.includes(sub.id)
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      className={`subscription-remove-row ${on ? 'on' : ''}`}
                      onClick={() => toggleSelected(sub.id)}
                      aria-pressed={on}
                    >
                      <span className="subscription-check" aria-hidden="true">
                        {on ? 'x' : ''}
                      </span>
                      <span className="subscription-remove-copy">
                        <strong>{sub.name}</strong>
                        <span className="dim">
                          {sub.detail} · {sub.cycle} · {sub.cost}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
              <div className="subscription-form-actions subscription-remove-actions">
                <button type="button" className="ghost" onClick={close}>
                  Cancel
                </button>
                <button type="button" onClick={submitRemove} disabled={!selected.length}>
                  Remove {selected.length || ''}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
