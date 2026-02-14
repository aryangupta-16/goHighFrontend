import { offeringService } from '@/app/lib/api/services'
import { Metadata } from 'next'

interface OfferingLayoutProps {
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
    const offering = await offeringService.getOfferingById(id)

    const price = offering.price
      ? `₹${offering.price.toLocaleString('en-IN')}`
      : 'View Pricing'

    return {
      title: `${offering.trekTitle} by ${offering.operatorName} - ${price} | Gokredo`,
      description:
        offering.inclusions?.slice(0, 3).join('. ') ||
        `Book ${offering.trekTitle} trek with ${offering.operatorName}. Group size: ${offering.groupSizeMin}-${offering.groupSizeMax} people. Experience quality trekking with verified operators.`,
      keywords: [
        offering.trekTitle,
        offering.operatorName,
        'trek booking',
        offering.stayType || 'camping',
        'Himalayan trek',
        offering.trekLocation,
      ],
      openGraph: {
        title: `${offering.trekTitle} by ${offering.operatorName}`,
        description: `Starting from ${price}. Group size: ${offering.groupSizeMin}-${offering.groupSizeMax} people.`,
        type: 'website',
        images: offering.trekMainImage
          ? [
              {
                url: offering.trekMainImage,
                alt: offering.trekTitle,
              },
            ]
          : undefined,
      },
      twitter: {
        card: 'summary_large_image',
        title: `${offering.trekTitle} by ${offering.operatorName}`,
        description: `Starting from ${price}`,
        images: offering.trekMainImage ? [offering.trekMainImage] : undefined,
      },
    }
  } catch (error) {
    return {
      title: 'Trek Offering | Gokredo',
      description: 'Book your next trekking adventure with verified operators.',
    }
  }
}

export default async function OfferingLayout({
  children,
}: OfferingLayoutProps) {
  return children
}
