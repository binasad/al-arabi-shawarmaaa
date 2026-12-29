import Image from 'next/image'
import { media } from '@/lib/media'
import Quantity from './Quantity'
import { Badge, formatPrice, wraps } from '@/data/menu'

const badges: Record<Badge, string> = { popular: 'Popular', spicy: 'Spicy' }

export default function Menu() {
  return (
    <section id="menu" className="bg-white">
      <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="relative hidden md:block md:h-[380px] lg:h-auto">
          <Image
            src={media('/media/durums-wraps.jpeg')}
            alt="A grilled wrap filled with meat, salad and sauce"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover object-[45%_60%]"
          />
        </div>

        <div className="px-5 py-12 md:px-8 lg:py-20 lg:pl-14 lg:pr-[max(2rem,calc((100vw-1280px)/2+2rem))]">
          <h2 className="heading">Shawarma and wraps</h2>
          <ul className="mt-6 divide-y-2 divide-char/15 md:mt-8">
            {wraps.map(item => (
              <li key={item.id} className="flex items-center justify-between gap-4 py-5">
                <div>
                  <h3 className="text-2xl font-extrabold leading-tight tracking-tight">
                    {item.name}
                    {item.badge && (
                      <span className="ml-2.5 inline-block whitespace-nowrap rounded bg-turmeric px-2 pt-1 align-middle text-sm font-bold leading-snug tracking-normal">
                        {badges[item.badge]}
                      </span>
                    )}
                  </h3>
                  <p className="mt-1 max-w-[44ch] leading-snug text-char/80">{item.description}</p>
                  <p className="mt-2 text-xl font-extrabold tabular-nums text-chilli">{formatPrice(item.price)}</p>
                </div>
                <Quantity item={item} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
