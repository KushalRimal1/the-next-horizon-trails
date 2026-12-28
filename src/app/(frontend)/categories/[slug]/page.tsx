import { permanentRedirect } from 'next/navigation'

const SLUG_MAP: Record<string, string> = {
  'cultural-and-historical-tours': 'cultural-historical-tours',
  'day-tours-and-short-hikes': 'day-tours-short-hikes',
  'family-and-group-tours': 'family-group-tours',
  'wildlife-and-nature-tours': 'wildlife-nature-tours',
}

export default async function CategoryRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const target = SLUG_MAP[slug] || slug
  permanentRedirect(`/journeys/${target}`)
}
