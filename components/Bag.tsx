'use client'

import { useEffect, useRef, useState } from 'react'
import Quantity from './Quantity'
import WhatsAppIcon from './WhatsAppIcon'
import { BagLine, useBag } from '@/context/BagContext'
import { formatPrice, itemById } from '@/data/menu'
import { BRAND, whatsappLink } from '@/lib/contact'

const signature = itemById('signature-shawarma')!
const platter = itemById('al-arab-platter')!

function orderMessage(lines: BagLine[], total: number, name: string, address: string, note: string) {
  return [
    `Hi ${BRAND}! I would like to order:`,
    '',
    ...lines.map(({ item, quantity }) => `${quantity} x ${item.name}: ${formatPrice(item.price * quantity)}`),
    '',
    `Total: ${formatPrice(total)}`,
    ...(name ? [`Name: ${name}`] : []),
    ...(address ? [`Address: ${address}`] : []),
    ...(note ? [`Note: ${note}`] : []),
  ].join('\n')
}

export default function Bag() {
  const { lines, count, total, quantityOf, change, isOpen, setOpen } = useBag()
  const dialog = useRef<HTMLDialogElement>(null)
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [note, setNote] = useState('')

  useEffect(() => {
    if (isOpen) dialog.current?.showModal()
    else dialog.current?.close()
  }, [isOpen])

  const offerPlatter = quantityOf(signature.id) > 0 && !lines.some(line => line.item.category === 'platters')

  return (
    <>
      {count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 bg-char p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
          <button
            onClick={() => setOpen(true)}
            className="flex h-14 w-full items-center justify-between rounded-md bg-turmeric px-5 pt-0.5 text-lg font-extrabold tabular-nums"
          >
            <span>
              View bag, {count} {count === 1 ? 'item' : 'items'}
            </span>
            <span>{formatPrice(total)}</span>
          </button>
        </div>
      )}

      <dialog
        ref={dialog}
        className="bag bg-white text-char"
        aria-labelledby="bag-title"
        onClose={() => setOpen(false)}
        onClick={event => event.target === dialog.current && setOpen(false)}
      >
        <div className="flex items-center justify-between bg-turmeric py-3 pl-5 pr-3">
          <h2 id="bag-title" className="pt-1 text-2xl font-black tracking-tight">
            Your bag
          </h2>
          <button onClick={() => setOpen(false)} className="h-11 rounded-md px-3 pt-0.5 text-lg font-bold hover:bg-char/10">
            Close
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex-1 px-5 py-10">
            <p className="text-xl font-semibold">Nothing in here yet.</p>
            <a href="#menu" onClick={() => setOpen(false)} className="btn mt-5 bg-chilli text-white hover:bg-chilli-dark">
              See the menu
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6">
              <ul className="divide-y-2 divide-char/15">
                {lines.map(({ item, quantity }) => (
                  <li key={item.id} className="flex items-center justify-between gap-4 py-4">
                    <div>
                      <p className="text-lg font-extrabold leading-tight">{item.name}</p>
                      <p className="mt-1 tabular-nums text-char/80">{formatPrice(item.price * quantity)}</p>
                    </div>
                    <Quantity item={item} />
                  </li>
                ))}
              </ul>

              {offerPlatter && (
                <div className="mb-5 rounded-md bg-turmeric/30 p-4">
                  <p className="font-semibold leading-snug">
                    Turn a {signature.name} into an {platter.name} for {formatPrice(platter.price - signature.price)}{' '}
                    more. You get a wrap, 6 bites, pickles salad and two sauces.
                  </p>
                  <button
                    onClick={() => {
                      change(signature.id, -1)
                      change(platter.id, 1)
                    }}
                    className="mt-2 min-h-[44px] font-extrabold text-chilli-dark underline decoration-2 underline-offset-4"
                  >
                    Swap to the platter
                  </button>
                </div>
              )}

              <div className="grid gap-4 border-t-2 border-char/15 pt-5">
                <label className="font-bold">
                  Your name
                  <input autoComplete="name" value={name} onChange={e => setName(e.target.value)} className="field mt-1" />
                </label>
                <label className="font-bold">
                  Address
                  <input
                    autoComplete="street-address"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    className="field mt-1"
                  />
                </label>
                <label className="font-bold">
                  Anything we should know?
                  <input
                    value={note}
                    onChange={e => setNote(e.target.value)}
                    placeholder="Less spicy, no onions"
                    className="field mt-1"
                  />
                </label>
                <p className="text-char/80">All three are optional. You can also sort them out in the chat.</p>
              </div>
            </div>

            <div className="border-t-2 border-char/15 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <p className="flex justify-between text-2xl font-black tabular-nums tracking-tight">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </p>
              <a
                href={whatsappLink(orderMessage(lines, total, name, address, note))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mt-3 w-full bg-chilli text-white hover:bg-chilli-dark"
              >
                <WhatsAppIcon /> Send order on WhatsApp
              </a>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
