import type { Metadata } from 'next'
import { JournalCard } from '@/components/JournalCard'
import { PageHero } from '@/components/PageHero'
import { getPosts } from '@/lib/data'
import { pageMetadata } from '@/lib/page-metadata'

export const revalidate = 3600

const defaults: Metadata = {
  title: 'Nepal Travel Guide',
  description:
    'Practical advice for planning a trek or tour in Nepal: seasons, altitude, packing, culture and more.',
  alternates: { canonical: '/travel-guide' },
}
export const generateMetadata = () => pageMetadata('/travel-guide', defaults)

export default async function TravelGuidePage() {
  const posts = await getPosts()
  return (
    <>
      <PageHero
        title="Travel notes & guides"
        eyebrow="Plan with confidence"
        intro="Practical, plain-English advice for planning your trip to Nepal, from when to go to what to pack."
        image={posts[0]?.coverImage}
        crumbs={[{ label: 'Travel Guide', href: '/travel-guide' }]}
      />
      <section className="bg-sage">
        <div className="wrap section">
          {posts.length ? (
            <div className="journal-grid">
              {posts.map((p) => (
                <JournalCard key={p.id} post={p} />
              ))}
            </div>
          ) : (
            <p className="empty-state">New articles are on the way.</p>
          )}
        </div>
      </section>
    </>
  )
}
