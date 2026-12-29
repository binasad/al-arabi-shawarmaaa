'use client'

import Image from 'next/image'
import { media } from '@/lib/media'
import { useState } from 'react'
import WhatsAppIcon from './WhatsAppIcon'
import { whatsappLink } from '@/lib/contact'

export default function PartyOrders() {
  const [date, setDate] = useState('')
  const [guests, setGuests] = useState('')
  const [area, setArea] = useState('')

  const message = [
    'Hi! I would like a live shawarma counter for a party.',
    date && `Date: ${date}`,
    guests && `Guests: ${guests}`,
    area && `Area: ${area}`,
  ]
    .filter(Boolean)
    .join('\n')

  return (
    <section id="party" className="overflow-hidden bg-turmeric pt-14 md:pt-20">
      <div className="wrap grid items-end gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="lg:pb-20">
          <h2 className="heading">We bring the shawarma counter to your party</h2>
          <p className="mt-4 max-w-[50ch] text-lg font-semibold leading-snug md:text-xl">
            A live counter at your place, with every wrap carved and rolled fresh for your guests.
          </p>

          <div className="mt-7 grid max-w-[560px] gap-4 sm:grid-cols-2">
            <label className="font-bold">
              Date
              <input type="date" value={date} onChange={e => setDate(e.target.value)} className="field mt-1" />
            </label>
            <label className="font-bold">
              Number of guests
              <input
                type="number"
                inputMode="numeric"
                min={1}
                value={guests}
                onChange={e => setGuests(e.target.value)}
                className="field mt-1"
              />
            </label>
            <label className="font-bold sm:col-span-2">
              Your area
              <input value={area} onChange={e => setArea(e.target.value)} className="field mt-1" />
            </label>
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-char text-white hover:bg-black sm:col-span-2"
            >
              <WhatsAppIcon /> Ask us on WhatsApp
            </a>
          </div>
        </div>

        <Image
          src={media('/media/party-carver.webp')}
          alt="Drawing of a chef carving shawarma from an upright spit"
          width={1054}
          height={906}
          sizes="(min-width: 1024px) 600px, 90vw"
          className="mx-auto w-full max-w-[600px]"
        />
      </div>
    </section>
  )
}
