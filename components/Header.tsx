'use client'

import { useBag } from '@/context/BagContext'
import { formatPrice } from '@/data/menu'
import { sections } from '@/lib/sections'

export default function Header() {
  const { count, total, setOpen } = useBag()

  return (
    <header className="sticky top-0 z-40 bg-turmeric">
      <div className="wrap flex h-[68px] items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 whitespace-nowrap text-base font-black min-[360px]:text-xl tracking-tight md:text-2xl">
          <span className="sign-arrow bg-char py-1.5 pl-3 pr-7 leading-none text-turmeric">
            <span className="relative top-0.5">Al Arabi</span>
          </span>
          <span className="relative top-0.5 leading-none">Shawarma</span>
        </a>

        <div className="flex items-center gap-8">
          <nav aria-label="Sections" className="hidden gap-7 text-lg font-bold md:flex">
            {sections.map(({ label, href }) => (
              <a key={href} href={href} className="py-3 underline-offset-4 hover:underline">
                {label}
              </a>
            ))}
          </nav>
          <button
            onClick={() => setOpen(true)}
            aria-label={`Open bag, ${count} ${count === 1 ? 'item' : 'items'}`}
            className="flex h-12 items-center gap-2 rounded-md bg-char px-4 pt-0.5 text-lg font-extrabold tabular-nums text-white hover:bg-black"
          >
            Bag
            {count > 0 && <span className="text-turmeric">{count}</span>}
            {count > 0 && <span className="hidden md:inline">{formatPrice(total)}</span>}
          </button>
        </div>
      </div>
    </header>
  )
}
