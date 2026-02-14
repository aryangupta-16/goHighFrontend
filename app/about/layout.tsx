import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Gokredo - Connecting Trekkers with Verified Operators',
  description:
    "Learn about Gokredo's mission to make Himalayan trekking accessible and safe. We connect adventure seekers with verified trek operators across India. 500+ treks, 100+ verified operators.",
  keywords: [
    'about gokredo',
    'trek booking platform',
    'verified trek operators',
    'trekking company India',
    'adventure travel platform',
    'Himalayan treks',
    'trek safety',
  ],
  openGraph: {
    title: 'About Gokredo - Connecting Trekkers with Verified Operators',
    description:
      "Learn about Gokredo's mission to make Himalayan trekking accessible and safe. 500+ treks, 100+ verified operators.",
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'About Gokredo - Trek Booking Platform',
    description:
      'Connecting adventure seekers with verified trek operators across the Himalayas.',
  },
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
