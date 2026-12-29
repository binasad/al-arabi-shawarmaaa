'use client'

import { useBag } from '@/context/BagContext'
import { MenuItem } from '@/data/menu'

/** "Add" until the item is in the bag, then a minus / count / plus control. */
export default function Quantity({ item }: { item: MenuItem }) {
  const { quantityOf, change } = useBag()
  const quantity = quantityOf(item.id)

  if (quantity === 0) {
    return (
      <button
        onClick={() => change(item.id, 1)}
        aria-label={`Add ${item.name}`}
        className="h-12 w-[132px] shrink-0 rounded-md bg-chilli pt-0.5 text-lg font-extrabold text-white transition-colors hover:bg-chilli-dark"
      >
        Add
      </button>
    )
  }

  const step = 'grid h-12 w-11 place-items-center text-2xl font-bold hover:bg-char/10'
  return (
    <div className="flex h-12 w-[132px] shrink-0 items-center justify-between overflow-hidden rounded-md bg-turmeric text-char">
      <button onClick={() => change(item.id, -1)} aria-label={`Remove one ${item.name}`} className={step}>
        −
      </button>
      <span className="pt-0.5 text-lg font-extrabold tabular-nums" aria-live="polite">
        {quantity}
      </span>
      <button onClick={() => change(item.id, 1)} aria-label={`Add one more ${item.name}`} className={step}>
        +
      </button>
    </div>
  )
}
