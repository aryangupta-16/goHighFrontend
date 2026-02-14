import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Trek Operators - Verified Adventure Companies | Gokredo',
  description:
    'Browse verified trek operators across India. Compare ratings, experience, and offerings. Find trusted adventure companies for your next trek on Gokredo.',
  openGraph: {
    title: 'Trek Operators - Verified Adventure Companies | Gokredo',
    description:
      'Browse verified trek operators. Compare ratings, experience, and offerings from trusted adventure companies.',
    type: 'website',
  },
}

export default function OperatorsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
