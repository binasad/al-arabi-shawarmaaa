import { getImageProps } from 'next/image'
import { media } from '@/lib/media'
import { sections } from '@/lib/sections'
import { formatPrice, lowestPrice } from '@/data/menu'
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/contact'

export default function Hero() {
  const shared = { alt: '', sizes: '100vw', loading: 'eager', fetchPriority: 'high' } as const
  const { props: phone } = getImageProps({ ...shared, src: media('/media/durum-kebab.jpeg'), width: 896, height: 1200 })
  const { props: wide } = getImageProps({ ...shared, src: media('/media/hero.jpeg'), width: 1376, height: 768 })

  return (
    <section id="top" className="overflow-hidden bg-turmeric pb-8 md:pb-14">
      <div className="wrap">
        <div className="grid gap-6 pt-6 lg:grid-cols-[2fr_1fr] lg:items-end lg:gap-12 lg:pt-10">
          <h1 className="text-balance text-[clamp(3rem,5.8vw,5.25rem)] font-black leading-[0.94] tracking-[-0.045em]">
            Straight off the grill, into your hands
          </h1>
          <div className="lg:pb-1">
            <p className="max-w-[46ch] text-lg font-semibold leading-snug md:text-xl">
              Chicken shawarma, loaded wraps and sharing platters. 100% halal, made fresh, from{' '}
              {formatPrice(lowestPrice)}.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href="#menu" className="btn bg-chilli text-white hover:bg-chilli-dark">
                Start your order
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="py-3 text-lg font-extrabold underline decoration-2 underline-offset-4 hover:decoration-4"
              >
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </div>

      <picture className="mt-6 block md:mt-4">
        <source media="(min-width: 768px)" srcSet={wide.srcSet ?? wide.src} sizes="100vw" />
        <img
          {...phone}
          alt="Chicken shawarma, hot off the grill"
          className="hero-arrow mx-auto h-[440px] w-[calc(100%-2.5rem)] object-cover object-[50%_45%] md:mx-0 md:h-[clamp(340px,37vw,620px)] md:w-[97%] md:object-[50%_52%]"
        />
      </picture>

      <nav aria-label="Menu sections" className="wrap mt-6 flex justify-between text-lg font-extrabold md:hidden">
        {sections.map(({ label, href }) => (
          <a key={href} href={href} className="py-2 underline decoration-2 underline-offset-4">
            {label}
          </a>
        ))}
      </nav>
    </section>
  )
}
