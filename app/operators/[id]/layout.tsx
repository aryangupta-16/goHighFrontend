import { operatorService } from '@/app/lib/api/services'
import { Metadata } from 'next'

interface OperatorLayoutProps {
  children: React.ReactNode
  params: Promise<{ id: string }>
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params

  try {
    const operator = await operatorService.getOperatorById(id)

    const rating = operator.averageRating
      ? operator.averageRating.toFixed(1)
      : 'New'
    const reviewText =
      operator.totalReviews > 0
        ? `${operator.totalReviews} reviews`
        : 'Recently joined'

    return {
      title: `${operator.operatorName} - Trek Operator ${rating}⭐ | Gokredo`,
      description: `Book treks with ${operator.operatorName}, a verified trek operator on Gokredo. Rating: ${rating}/5 (${reviewText}). ${operator.totalOfferings} offerings available.`,
      keywords: [
        operator.operatorName,
        'trek operator',
        'verified operator',
        ...(operator.operatingRegion ? [operator.operatingRegion] : []),
        'trekking company',
        'Himalayan treks',
      ],
      openGraph: {
        title: `${operator.operatorName} - Trek Operator`,
        description: `${rating}⭐ rating | ${reviewText} | ${operator.totalOfferings} trek offerings`,
        type: 'profile',
        images: operator.operatorLogo
          ? [
              {
                url: operator.operatorLogo,
                alt: operator.operatorName,
              },
            ]
          : undefined,
      },
      twitter: {
        card: 'summary',
        title: `${operator.operatorName} - Trek Operator`,
        description: `${rating}⭐ rating | ${reviewText}`,
        images: operator.operatorLogo ? [operator.operatorLogo] : undefined,
      },
    }
  } catch (error) {
    return {
      title: 'Trek Operator | Gokredo',
      description: 'Discover verified trek operators across the Himalayas.',
    }
  }
}

export default async function OperatorLayout({
  children,
}: OperatorLayoutProps) {
  return children
}
