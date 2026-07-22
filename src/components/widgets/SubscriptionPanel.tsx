import { subscriptions } from '../../system/space'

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

export function SubscriptionPanel() {
  const monthly = subscriptions.filter(sub => sub.cycle === 'monthly')
  const yearly = subscriptions.filter(sub => sub.cycle === 'yearly')

  return (
    <div className="subscription-panel">
      <div className="mono-sub subscription-panel-meta">
        {monthly.length} monthly · {yearly.length} yearly
      </div>
      <div className="feed-rows subscription-panel-rows">
        <SubscriptionGroup title="Monthly" items={monthly} />
        <SubscriptionGroup title="Yearly" items={yearly} />
      </div>
      <div className="mono-sub subscription-panel-foot">Check renewal dates before billing</div>
    </div>
  )
}
