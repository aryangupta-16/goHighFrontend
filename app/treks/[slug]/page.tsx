import { trekService } from '@/app/lib/api/services'
import TrekDetailClient from '@/app/treks/[slug]/TrekDetailClient'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'

interface TrekSlugPageProps {
  params: Promise<{
    slug: string
  }>
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: TrekSlugPageProps): Promise<Metadata> {
  const { slug } = await params

  try {
    const trek = await trekService.getTrekBySlug(slug)

    return {
      title: `${trek.title} - ${trek.location} | Gokredo`,
      description:
        trek.description ||
        trek.tagline ||
        `Discover ${trek.title} trek in ${trek.location}. ${trek.duration} journey with ${trek.difficulty} difficulty. Book with verified operators on Gokredo.`,
      openGraph: {
        title: `${trek.title} - ${trek.location}`,
        description:
          trek.description ||
          trek.tagline ||
          `${trek.duration} trek in ${trek.location}`,
        images: [
          {
            url: trek.mainImage,
            alt: trek.title,
          },
        ],
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: `${trek.title} - ${trek.location}`,
        description:
          trek.tagline || `${trek.duration} trek in ${trek.location}`,
        images: [trek.mainImage],
      },
    }
  } catch (error) {
    return {
      title: 'Trek Not Found | Gokredo',
      description: 'The requested trek could not be found.',
    }
  }
}

// Server component that fetches data and renders client component
export default async function TrekSlugPage({ params }: TrekSlugPageProps) {
  const { slug } = await params

  let trek
  try {
    trek = await trekService.getTrekBySlug(slug)
  } catch (error) {
    notFound()
  }

  if (!trek) {
    notFound()
  }

  // Pass initial trek data to client component
  return <TrekDetailClient initialTrek={trek} />
}
