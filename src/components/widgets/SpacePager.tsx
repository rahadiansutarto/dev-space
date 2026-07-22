import { useEffect, useRef, useState } from 'react'
import { Card } from '../Card'
import { useCtl } from '../../system/hooks'
import { play, SFX } from '../../system/sound'
import { PriorityPanel } from './PriorityPanel'
import { SubscriptionPanel } from './SubscriptionPanel'

const PAGES = [
  { id: 'today', label: 'Today' },
  { id: 'subs', label: 'Subs' },
] as const

export function SpacePager({ index }: { index: number }) {
  const ctl = useCtl()
  const trackRef = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  const pageRef = useRef(0)
  pageRef.current = page

  const goTo = (next: number, withSound = true) => {
    const clamped = Math.max(0, Math.min(PAGES.length - 1, next))
    const el = trackRef.current
    if (!el) return
    const width = el.clientWidth
    el.scrollTo({ left: clamped * width, behavior: 'smooth' })
    if (clamped !== pageRef.current && withSound && ctl.soundOn) {
      play(clamped > pageRef.current ? SFX.page : SFX.release, { cooldown: false })
    }
    setPage(clamped)
  }

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const next = Math.round(el.scrollLeft / Math.max(1, el.clientWidth))
        if (next !== pageRef.current) setPage(next)
      })
    }

    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <Card
      index={index}
      label={
        <span className="pager-tabs" onClick={e => e.stopPropagation()}>
          {PAGES.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={`pager-tab ${page === i ? 'on' : ''}`}
              onClick={() => goTo(i)}
            >
              {p.label}
            </button>
          ))}
        </span>
      }
      right={
        <span className="pager-hint">
          {page === 0 ? 'Swipe for subs →' : '← Swipe for today'}
        </span>
      }
      className="space-pager"
      essential
    >
      <div className="pager-dots" aria-hidden="true">
        {PAGES.map((p, i) => (
          <button key={p.id} type="button" className={page === i ? 'on' : ''} onClick={() => goTo(i)} />
        ))}
      </div>
      <div className="pager-track" ref={trackRef}>
        <section className="pager-page" aria-label="Today priorities">
          <PriorityPanel />
        </section>
        <section className="pager-page" aria-label="Subscriptions">
          <SubscriptionPanel />
        </section>
      </div>
    </Card>
  )
}
