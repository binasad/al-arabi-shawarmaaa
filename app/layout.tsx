import type { Metadata, Viewport } from 'next'
import { Overpass } from 'next/font/google'
import './globals.css'

// Overpass descends from the lettering used on road signs.
const overpass = Overpass({
  subsets: ['latin'],
  variable: '--font-overpass',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Al Arabi Shawarma: shawarma, wraps and platters on WhatsApp',
  description:
    'Fresh chicken shawarma, loaded wraps and sharing platters. 100% halal. Order on WhatsApp: 0300 2189122. Live shawarma counter for parties.',
  keywords: ['shawarma', 'wraps', 'platters', 'halal', 'party catering', 'al arabi shawarma'],
  openGraph: {
    title: 'Al Arabi Shawarma',
    description: 'Fresh chicken shawarma, loaded wraps and sharing platters. Order on WhatsApp.',
    type: 'website',
  },
}

export const viewport: Viewport = { themeColor: '#FFC21A' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={overpass.variable}>
      <body className="bg-white font-sign text-char antialiased">{children}</body>
    </html>
  )
}
