// Project Nullframe
// Copyright (c) 2026 Mick Cesanek, MIT License
// https://github.com/m1ckc3s/nullframe

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { bus } from './system/telemetry'
import { CtlCtx, type Ctl } from './system/hooks'
import { ClockHero } from './components/widgets/ClockHero'
import { RenderCard } from './components/widgets/RenderCard'
import { GlyphCard } from './components/widgets/GlyphCard'
import { BatteryCard } from './components/widgets/BatteryCard'
import { NetworkCard } from './components/widgets/NetworkCard'
import { SeismoCard } from './components/widgets/SeismoCard'
import { GymWeekCard } from './components/widgets/GymWeekCard'
import { WeatherSunCard } from './components/widgets/WeatherSunCard'
import { SpacePager } from './components/widgets/SpacePager'
import { CommandPalette } from './components/CommandPalette'
import { OWNER } from './system/space'

export default function App() {
  const [focus, setFocus] = useState(false)
  const [motionOff, setMotionOff] = useState(false)
  const [autoSweep, setAutoSweepState] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen(o => !o)
      }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  const ctl: Ctl = useMemo(
    () => ({
      focus,
      setFocus,
      motionOff,
      setMotionOff,
      autoSweep,
      setAutoSweep: (v: boolean) => {
        setAutoSweepState(v)
        bus.setAutoSweep(v)
      },
      soundOn,
      setSoundOn,
      paletteOpen,
      setPaletteOpen,
    }),
    [focus, motionOff, autoSweep, soundOn, paletteOpen],
  )

  return (
    <CtlCtx.Provider value={ctl}>
      <div className="app-shell">
        <header className="space-header">
          <h1>{OWNER}'s Space</h1>
          <p>His very own individual space</p>
        </header>
        <main className={`bento ${focus ? 'focus' : ''} ${motionOff ? 'nofx' : ''}`}>
          <ClockHero index={0} />
          <SeismoCard index={1} />
          <GlyphCard index={2} />
          <BatteryCard index={3} />
          <NetworkCard index={4} />
          <GymWeekCard index={5} />
          <RenderCard index={6} />
          <WeatherSunCard index={7} />
          <SpacePager index={8} />
        </main>
      </div>
      <AnimatePresence>{paletteOpen && <CommandPalette />}</AnimatePresence>
    </CtlCtx.Provider>
  )
}
