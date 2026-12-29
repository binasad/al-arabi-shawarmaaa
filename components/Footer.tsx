import WhatsAppIcon from './WhatsAppIcon'
import { BRAND, OWNER, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '@/lib/contact'

export default function Footer() {
  return (
    <footer className="bg-char pb-28 pt-14 text-white md:pb-14">
      <div className="wrap flex flex-col justify-between gap-10 md:flex-row md:items-end">
        <div>
          <p className="text-lg font-semibold">Call or WhatsApp {OWNER}, owner</p>
          <a
            href={`tel:${PHONE_TEL}`}
            className="mt-1 block text-[clamp(2.5rem,7vw,5rem)] font-black leading-none tracking-[-0.03em] text-turmeric"
          >
            {PHONE_DISPLAY}
          </a>
          <a
            href={whatsappLink(`Hi ${BRAND}! I have a question.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-6 bg-white text-char hover:bg-turmeric"
          >
            <WhatsAppIcon /> Message us on WhatsApp
          </a>
        </div>
        <p className="text-white/80">
          100% halal. © {new Date().getFullYear()} {BRAND}
        </p>
      </div>
    </footer>
  )
}
