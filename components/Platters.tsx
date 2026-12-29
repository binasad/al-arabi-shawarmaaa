import Image from 'next/image'
import { media } from '@/lib/media'
import Quantity from './Quantity'
import { formatPrice, platters } from '@/data/menu'

export default function Platters() {
  return (
    <section id="platters" className="bg-char py-14 text-white md:py-24">
      <div className="wrap">
        <h2 className="heading max-w-[16ch]">Platters for one, two or the family</h2>

        {/* Columns widen with the size of the platter. */}
        <ul className="mt-9 grid gap-12 lg:mt-12 lg:grid-cols-[1fr_1.2fr_1.45fr] lg:gap-8">
          {platters.map(item => (
            <li key={item.id} className="grid gap-5 md:grid-cols-2 md:gap-8 lg:flex lg:flex-col lg:gap-5">
              <div
                className={`relative h-[250px] overflow-hidden rounded-lg md:h-full md:min-h-[300px] lg:h-[340px] lg:min-h-0 ${item.cutout ? 'bg-turmeric' : ''}`}
              >
                <Image
                  src={media(item.image)}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                  className={item.cutout ? 'object-contain p-4' : 'object-cover'}
                />
              </div>
              <div className="flex flex-1 flex-col">
                <h3 className="text-3xl font-black leading-tight tracking-tight">{item.name}</h3>
                <p className="text-lg font-semibold text-turmeric">{item.description}</p>
                <ul className="mt-3 flex-1 leading-relaxed text-white/90">
                  {item.includes?.map(line => <li key={line}>{line}</li>)}
                </ul>
                <div className="mt-5 flex items-center justify-between gap-4">
                  <p className="pt-1 text-3xl font-black tabular-nums tracking-tight">{formatPrice(item.price)}</p>
                  <Quantity item={item} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
