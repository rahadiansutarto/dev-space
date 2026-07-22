import { Card } from '../Card'
import { Segbar } from '../Segbar'
import { habits } from '../../system/space'

export function HabitsCard({ index }: { index: number }) {
  const totalDone = habits.reduce((sum, habit) => sum + habit.done, 0)
  const totalTarget = habits.reduce((sum, habit) => sum + habit.total, 0)
  const pct = Math.round((totalDone / totalTarget) * 100)

  return (
    <Card index={index} label="Habits" right={`${pct}% week`} className="habits-card">
      <div className="doto-val">
        {pct}
        <small>%</small>
      </div>
      <div className="habit-stack">
        {habits.map((habit, i) => (
          <div className="habit-row" key={habit.label}>
            <div className="meta-row">
              <span>{habit.label}</span>
              <span>{habit.done}/{habit.total}</span>
            </div>
            <Segbar total={habit.total} on={habit.done} color={i === 0 ? 'orange' : 'white'} baseDelay={0.4 + i * 0.12} />
          </div>
        ))}
      </div>
    </Card>
  )
}
