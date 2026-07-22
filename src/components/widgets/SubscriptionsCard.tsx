import { Card } from '../Card'
import { subscriptions } from '../../system/space'

export function SubscriptionsCard({ index }: { index: number }) {
  const monthly = subscriptions.filter(sub => sub.cycle === 'monthly')
  const yearly = subscriptions.filter(sub => sub.cycle === 'yearly')

  return (
    <Card index={index} label="Subscriptions" right={`${monthly.length} monthly · ${yearly.length} yearly`} className="feed subscriptions-card">
      <div className="feed-rows">
        <SubscriptionGroup title="Monthly" items={monthly} />
        <SubscriptionGroup title="Yearly" items={yearly} />
      </div>
      <div className="mono-sub" style={{ marginTop: 12 }}>
        Check renewal dates before billing
      </div>
    </Card>
  )
}

type Subscription = (typeof subscriptions)[number]

function SubscriptionGroup({ title, items }: { title: string; items: Subscription[] }) {
  return (
    <section className="subscription-group">
      <div className="subscription-heading">{title}</div>
      {items.map(sub => (
        <div className="feed-row subscription-row" key={sub.name}>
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
