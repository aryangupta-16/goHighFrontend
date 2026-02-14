import { operatorService } from '@/app/lib/api/services'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import OperatorDetailClient from './OperatorDetailClient'

interface OperatorSlugPageProps {
  params: Promise<{
    slug: string
  }>
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: OperatorSlugPageProps): Promise<Metadata> {
  const { slug } = await params

  try {
    const operator = await operatorService.getOperatorBySlug(slug)

    const rating = operator.averageRating
      ? operator.averageRating.toFixed(1)
      : 'New'
    const reviewText =
      operator.totalReviews > 0
        ? `${operator.totalReviews} reviews`
        : 'Recently joined'

    return {
      title: `${operator.operatorName} - Trek Operator ${rating}⭐ | Gokredo`,
      description: `Book treks with ${operator.operatorName}, a verified trek operator on Gokredo. Rating: ${rating}/5 (${reviewText}). ${operator.totalOfferings} trek offerings available.`,
      keywords: [
        operator.operatorName,
        'trek operator',
        'verified operator',
        ...(operator.operatingRegion ? [operator.operatingRegion] : []),
        'trekking company',
        'Himalayan treks',
        'adventure travel',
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
      title: 'Trek Operator Not Found | Gokredo',
      description: 'The requested trek operator could not be found.',
    }
  }
}

// Server component that fetches data and renders client component
export default async function OperatorSlugPage({
  params,
}: OperatorSlugPageProps) {
  const { slug } = await params

  let operator
  try {
    operator = await operatorService.getOperatorBySlug(slug)
  } catch (error) {
    notFound()
  }

  if (!operator) {
    notFound()
  }

  // Pass initial operator data to client component
  return <OperatorDetailClient initialOperator={operator} />
}
