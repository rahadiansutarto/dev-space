import { useEffect, useState } from 'react'
import { subscriptions as seed } from './space'

export type Subscription = {
  id: string
  name: string
  detail: string
  cost: string
  due: string
  cycle: 'monthly' | 'yearly'
}

export type SubscriptionDraft = Omit<Subscription, 'id'>

const STORAGE_KEY = 'raha-space.subscriptions'

export function seedSubscriptions(): Subscription[] {
  return seed.map((sub, i) => ({
    id: `seed-${i}-${sub.name}`,
    name: sub.name,
    detail: sub.detail,
    cost: sub.cost,
    due: sub.due,
    cycle: sub.cycle as Subscription['cycle'],
  }))
}

function loadSubscriptions(): Subscription[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return seedSubscriptions()
    const parsed = JSON.parse(saved) as Subscription[]
    if (!Array.isArray(parsed)) return seedSubscriptions()
    return parsed.filter(
      item =>
        item &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        (item.cycle === 'monthly' || item.cycle === 'yearly'),
    )
  } catch {
    return seedSubscriptions()
  }
}

export function useSubscriptions() {
  const [items, setItems] = useState<Subscription[]>(loadSubscriptions)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const add = (draft: SubscriptionDraft) => {
    setItems(list => [...list, { ...draft, id: crypto.randomUUID() }])
  }

  const remove = (ids: string[]) => {
    if (!ids.length) return
    const drop = new Set(ids)
    setItems(list => list.filter(sub => !drop.has(sub.id)))
  }

  return { items, add, remove }
}
