import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Card } from '../Card'
import { useCtl } from '../../system/hooks'
import { play, SFX } from '../../system/sound'
import { gymWeek } from '../../system/space'

const today = new Date().getDay()
const dayIndex = today === 0 ? 6 : today - 1
type GymSession = (typeof gymWeek)[number]

function sectionSummary(session: GymSession) {
  return session.sections.map(section => section.title).join(' · ')
}

const executionRules = [
  {
    title: 'Order of Operations',
    body: 'Warm up (5 mins) -> Lift weights -> Treadmill walking for steps -> Spa recovery. Never walk for steps before lifting.',
  },
  {
    title: 'The Step Target',
    body: '8,000–10,000 steps every single day (Mon–Sat). If you hit a busy day and get 4k–6k, do not punish yourself. Just get back to baseline the next day.',
  },
  {
    title: 'Progression',
    body: 'Write down your weights. When a weight becomes easy to do for the maximum rep target (e.g., 10 reps on bench press), increase the weight slightly the following week.',
  },
  {
    title: 'Nutrition Anchor',
    body: '"One plate per meal" rule. Stick to nasi putih/merah on weekdays. Minimize the heavy gravies/soups from GoFood. Prioritize protein.',
  },
]

export function GymWeekCard({ index }: { index: number }) {
  const ctl = useCtl()
  const [open, setOpen] = useState<GymSession | null>(null)
  const [rulesOpen, setRulesOpen] = useState(false)

  const openRoutine = (session: GymSession) => {
    if (ctl.soundOn) play(SFX.page, { cooldown: false })
    setOpen(session)
  }

  const openRules = () => {
    if (ctl.soundOn) play(SFX.page, { cooldown: false })
    setRulesOpen(true)
  }

  const closeRoutine = () => {
    if (ctl.soundOn) play(SFX.release, { cooldown: false })
    setOpen(null)
  }

  const closeRules = () => {
    if (ctl.soundOn) play(SFX.release, { cooldown: false })
    setRulesOpen(false)
  }

  useEffect(() => {
    if (!open && !rulesOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (open) closeRoutine()
        if (rulesOpen) closeRules()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, rulesOpen, ctl.soundOn])

  return (
    <Card index={index} label="Gym routine" right="7-day plan" className="contrib gym-card">
      <div className="week-plan">
        {gymWeek.map((session, i) => (
          <button className={`week-day ${i === dayIndex ? 'today' : ''}`} key={session.day} type="button" onClick={() => openRoutine(session)}>
            <div className="week-day-top">
              <span className="week-day-code">{session.day}</span>
              <span className="week-day-count">{session.duration}</span>
            </div>
            <strong>{session.focus}</strong>
            <span className="week-day-detail">{session.detail}</span>
            <span className="week-day-preview">{sectionSummary(session)}</span>
          </button>
        ))}
        <button className="week-day week-summary rules-snap" type="button" onClick={openRules}>
          <div className="week-day-top">
            <span className="week-day-code">Rules</span>
            <span className="week-day-count">Mandatory</span>
          </div>
          <strong>Execution rules</strong>
          <div className="rules-list">
            {executionRules.map((rule, i) => (
              <div className="rules-item" key={rule.title}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <b>{rule.title}</b>
                  <p>{rule.body}</p>
                </div>
              </div>
            ))}
          </div>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            className="routine-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={closeRoutine}
          >
            <motion.div
              className="routine-modal"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              onClick={e => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="routine-title"
            >
              <div className="routine-head">
                <div>
                  <span className="week-day-code">{open.day}</span>
                  <h2 id="routine-title">{open.focus}</h2>
                  <p>{open.detail}</p>
                </div>
                <button type="button" onClick={closeRoutine} aria-label="Close routine details">
                  Close
                </button>
              </div>
              <div className="routine-sections">
                {open.sections.map(section => (
                  <section className="routine-section" key={section.title}>
                    <h3>{section.title}</h3>
                    <ul>
                      {section.items.map(item => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
        {rulesOpen && (
          <motion.div
            className="routine-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={closeRules}
          >
            <motion.div
              className="routine-modal rules-modal"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              onClick={e => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="rules-title"
            >
              <div className="routine-head">
                <div>
                  <span className="week-day-code">Rules</span>
                  <h2 id="rules-title">Mandatory Rules for Execution</h2>
                  <p>Non-negotiables for training days</p>
                </div>
                <button type="button" onClick={closeRules} aria-label="Close execution rules">
                  Close
                </button>
              </div>
              <div className="routine-sections">
                {executionRules.map((rule, i) => (
                  <section className="routine-section rule-section" key={rule.title}>
                    <h3>{i + 1}. {rule.title}</h3>
                    <p>{rule.body}</p>
                  </section>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}
