'use client'

import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react'
import { itemById, MenuItem } from '@/data/menu'

const STORAGE_KEY = 'one-way-bag'

type Quantities = Record<string, number>

export interface BagLine {
  item: MenuItem
  quantity: number
}

interface BagValue {
  lines: BagLine[]
  count: number
  total: number
  quantityOf: (id: string) => number
  change: (id: string, by: number) => void
  isOpen: boolean
  setOpen: (open: boolean) => void
}

const BagContext = createContext<BagValue | null>(null)

function readSaved(): Quantities {
  try {
    const saved: Record<string, unknown> = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') ?? {}
    // Drop anything that has since left the menu.
    return Object.fromEntries(
      Object.entries(saved).filter(([id, n]) => itemById(id) && Number.isInteger(n) && Number(n) > 0),
    ) as Quantities
  } catch {
    return {}
  }
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Quantities>({})
  const [loaded, setLoaded] = useState(false)
  const [isOpen, setOpen] = useState(false)

  useEffect(() => {
    setQuantities(readSaved())
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities))
    } catch {
      // Private browsing can refuse storage; the bag still works for this visit.
    }
  }, [quantities, loaded])

  const value = useMemo<BagValue>(() => {
    const lines = Object.entries(quantities).map(([id, quantity]) => ({ item: itemById(id)!, quantity }))
    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.quantity * line.item.price, 0),
      quantityOf: id => quantities[id] ?? 0,
      change: (id, by) =>
        setQuantities(current => {
          const { [id]: previous = 0, ...rest } = current
          const next = previous + by
          return next > 0 ? { ...current, [id]: next } : rest
        }),
      isOpen,
      setOpen,
    }
  }, [quantities, isOpen])

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>
}

export function useBag() {
  const bag = useContext(BagContext)
  if (!bag) throw new Error('useBag must be used inside BagProvider')
  return bag
}
