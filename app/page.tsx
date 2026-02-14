import { Metadata } from 'next'
import BrowseAll from './components/home/BrowseAll'
import FeaturedOperators from './components/home/FeaturedOperators'
import FeaturedTreks from './components/home/FeaturedTreks'
import HeroSection from './components/home/HeroSection'

export const metadata: Metadata = {
  title: 'Gokredo - Discover & Book Himalayan Treks with Verified Operators',
  description:
    'Book curated trekking adventures across the Himalayas with verified operators. Compare prices, read reviews, and find the perfect trek. Kedarkantha, Har Ki Dun, Hampta Pass & more.',
  keywords: [
    'trek booking India',
    'Himalayan treks',
    'trekking operators',
    'Kedarkantha trek',
    'adventure travel India',
    'verified trek operators',
    'Uttarakhand treks',
    'Himachal Pradesh treks',
    'trek comparison',
    'mountain adventures',
  ],
  openGraph: {
    title: 'Gokredo - Discover & Book Himalayan Treks',
    description:
      'Book curated trekking adventures across the Himalayas with verified operators. Compare prices, read reviews, and find your perfect trek.',
    type: 'website',
    siteName: 'Gokredo',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gokredo - Discover & Book Himalayan Treks',
    description:
      'Book curated trekking adventures across the Himalayas with verified operators.',
  },
  alternates: {
    canonical: 'https://gokredo.com',
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F8F5]">
      <HeroSection />
      <FeaturedTreks />
      <FeaturedOperators />
      <BrowseAll />
    </main>
  )
}
