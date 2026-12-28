import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { TripDetail } from '@/components/TripDetail'
import { getSlugs, getTripBySlug } from '@/lib/data'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600
export const dynamicParams = true

type Params = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getSlugs('treks')).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const trip = await getTripBySlug('treks', slug)
  if (!trip) return {}
  return buildMetadata({ title: trip.title, description: trip.summary, path: '/nepal-treks/' + trip.slug, seo: trip.seo, image: trip.heroImage })
}

export default async function Page({ params }: Params) {
  const { slug } = await params
  const trip = await getTripBySlug('treks', slug)
  if (!trip) notFound()
  return <TripDetail kind="treks" trip={trip} />
}
