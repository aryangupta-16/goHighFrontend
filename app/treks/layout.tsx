import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Explore Treks - Himalayan Adventures | Gokredo',
  description:
    'Discover curated trekking adventures across the Himalayas. Browse treks by difficulty, duration, and region. Book with verified operators on Gokredo.',
  openGraph: {
    title: 'Explore Treks - Himalayan Adventures | Gokredo',
    description:
      'Discover curated trekking adventures across the Himalayas. Browse by difficulty, duration, and region.',
    type: 'website',
  },
}

export default function TreksLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
