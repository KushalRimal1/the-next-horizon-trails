import type { Metadata } from 'next'
import { PageHero } from '@/components/PageHero'
import { payloadClient } from '@/lib/data'
import { pageMetadata } from '@/lib/page-metadata'

export const revalidate = 3600

const defaults: Metadata = {
  title: 'Photo credits',
  description: 'Credits and licences for the photographs used on The Next Horizon website.',
  alternates: { canonical: '/photo-credits' },
}
export const generateMetadata = () => pageMetadata('/photo-credits', defaults)

export default async function PhotoCreditsPage() {
  const payload = await payloadClient()
  const res = await payload.find({
    collection: 'media',
    where: { credit: { exists: true } },
    limit: 1000,
    sort: 'alt',
    depth: 0,
  })
  const photos = res.docs.filter((m) => m.credit && m.usageRights !== 'placeholder')
  return (
    <>
      <PageHero
        title="Photo credits"
        eyebrow="Thank you"
        intro="Many photos on this site are shared by photographers under Creative Commons licences. Here is who took them and how they are licensed."
        crumbs={[{ label: 'Photo credits', href: '/photo-credits' }]}
      />
      <section className="wrap section">
        {photos.length ? (
          <div className="table-wrap">
            <table className="credits">
              <thead>
                <tr>
                  <th scope="col">Photo</th>
                  <th scope="col">Photographer</th>
                  <th scope="col">Licence</th>
                  <th scope="col">Source</th>
                </tr>
              </thead>
              <tbody>
                {photos.map((m) => (
                  <tr key={m.id}>
                    <td>{m.alt}</td>
                    <td>{m.credit}</td>
                    <td>
                      {m.licenseUrl ? (
                        <a href={m.licenseUrl} rel="noopener license" target="_blank">
                          {m.license}
                        </a>
                      ) : (
                        m.license
                      )}
                    </td>
                    <td>
                      {m.sourceUrl ? (
                        <a href={m.sourceUrl} rel="noopener" target="_blank">
                          View original
                        </a>
                      ) : (
                        '—'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="empty-state">
            Photo credits will appear here once photos have been downloaded. Run{' '}
            <code>npm run photos</code>.
          </p>
        )}
      </section>
    </>
  )
}
