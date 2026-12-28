import Link from 'next/link'
import { Img } from './Img'
import type { Post } from '@/payload-types'

const CATEGORY: Record<string, string> = {
  planning: 'Trip planning',
  'trekking-tips': 'Trekking in Nepal',
  culture: 'Culture & heritage',
  destinations: 'Destinations',
  news: 'News',
}

export function JournalCard({ post }: { post: Post }) {
  return (
    <article className="journal-card">
      <div className="journal-img">
        <Img media={post.coverImage} sizes="(max-width: 600px) 100vw, 400px" />
      </div>
      <div className="journal-body">
        <small>{CATEGORY[post.category] ?? post.category}</small>
        <h3>
          <Link href={`/travel-guide/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
      </div>
    </article>
  )
}
