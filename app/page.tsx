import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Menu from '@/components/Menu'
import Platters from '@/components/Platters'
import HowToOrder from '@/components/HowToOrder'
import PartyOrders from '@/components/PartyOrders'
import Footer from '@/components/Footer'
import Bag from '@/components/Bag'
import { BagProvider } from '@/context/BagContext'
import { BRAND, PHONE_TEL } from '@/lib/contact'
import { menuItems } from '@/data/menu'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: BRAND,
  telephone: PHONE_TEL,
  servesCuisine: ['Shawarma', 'Middle Eastern'],
  hasMenu: {
    '@type': 'Menu',
    hasMenuItem: menuItems.map(item => ({
      '@type': 'MenuItem',
      name: item.name,
      description: item.description,
      offers: { '@type': 'Offer', price: item.price, priceCurrency: 'PKR' },
    })),
  },
}

export default function Home() {
  return (
    <BagProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Header />
      <main>
        <Hero />
        <Menu />
        <Platters />
        <HowToOrder />
        <PartyOrders />
      </main>
      <Footer />
      <Bag />
    </BagProvider>
  )
}
