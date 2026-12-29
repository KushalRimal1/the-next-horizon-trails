import Link from 'next/link'
import { createLocalReq, type Payload } from 'payload'
import type { User } from '@/payload-types'

const STATUS_LABEL: Record<string, string> = {
  new: 'Pending',
  replied: 'Contacted',
  booked: 'Confirmed',
  closed: 'Closed',
}

export async function Overview({ payload, user }: { payload: Payload; user?: User }) {
  if (!user) return null
  const req = await createLocalReq({ user: { ...user, collection: 'users' } }, payload)

  const [counts, totalEnquiries, pendingEnquiries, recentEnquiries, mediaCount, recent, treksAudit, toursAudit, helisAudit, siteSettings] =
    await Promise.all([
      Promise.all(
        ['treks', 'tours', 'helicopter-tours', 'posts'].map(async (collection) => {
          const [published, draft] = await Promise.all(
            ['published', 'draft'].map((_status) =>
              payload.count({
                collection: collection as 'treks' | 'tours' | 'helicopter-tours' | 'posts',
                where: { _status: { equals: _status } },
                overrideAccess: false,
                req,
              }),
            ),
          )
          return { published: published.totalDocs, draft: draft.totalDocs }
        }),
      ),
      payload.count({ collection: 'inquiries', overrideAccess: false, req }),
      payload.count({
        collection: 'inquiries',
        where: { status: { equals: 'new' } },
        overrideAccess: false,
        req,
      }),
      payload.find({
        collection: 'inquiries',
        limit: 6,
        sort: '-createdAt',
        depth: 0,
        overrideAccess: false,
        req,
      }),
      payload.count({ collection: 'media', overrideAccess: false, req }),
      payload.find({
        collection: 'activity',
        limit: 8,
        sort: '-createdAt',
        overrideAccess: false,
        req,
      }),
      payload.find({ collection: 'treks', limit: 100, depth: 1, overrideAccess: false, req }),
      payload.find({ collection: 'tours', limit: 100, depth: 1, overrideAccess: false, req }),
      payload.find({ collection: 'helicopter-tours', limit: 100, depth: 1, overrideAccess: false, req }),
      payload.findGlobal({ slug: 'site-settings', overrideAccess: false, req }),
    ])

  const activeTemplate = siteSettings.designTemplate?.themePreset || 'classic-himalayan'
  const activeTripLayout = siteSettings.designTemplate?.tripLayout || 'classic-sidebar'
  const activeItineraryFmt = siteSettings.designTemplate?.itineraryFormat || 'detailed-accordion'

  const imageWarnings = [
    ...treksAudit.docs.map((d) => ({ col: 'treks' as const, label: 'Trek', doc: d })),
    ...toursAudit.docs.map((d) => ({ col: 'tours' as const, label: 'Tour', doc: d })),
    ...helisAudit.docs.map((d) => ({ col: 'helicopter-tours' as const, label: 'Heli', doc: d })),
  ]
    .map(({ col, label, doc }) => {
      const hero = typeof doc.heroImage === 'object' && doc.heroImage ? doc.heroImage : null
      const issues: string[] = []
      if (!hero) issues.push('Missing featured image')
      else if (hero.usageRights === 'placeholder') issues.push('Placeholder featured image')
      if (!doc.gallery?.length) issues.push('Empty gallery')
      return issues.length ? { id: doc.id, col, label, title: doc.title, issues } : null
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)

  const [treks, tours, helis, posts] = counts

  const regionCounts = new Map<string, { id: number; name: string; count: number }>()
  for (const doc of treksAudit.docs) {
    const dest = typeof doc.destination === 'object' && doc.destination ? doc.destination : null
    if (!dest) continue
    const existing = regionCounts.get(dest.slug)
    if (existing) {
      existing.count += 1
    } else {
      regionCounts.set(dest.slug, { id: dest.id, name: dest.name, count: 1 })
    }
  }
  const regionCards = [...regionCounts.values()].sort((a, b) => b.count - a.count)

  return (
    <section className="tnh-overview" aria-labelledby="tnh-dashboard-title">
      <div className="tnh-welcome">
        <div>
          <span className="tnh-eyebrow">THE NEXT HORIZON · ADMIN DASHBOARD</span>
          <h1 id="tnh-dashboard-title">Welcome back, {user.name || 'explorer'}.</h1>
          <p>
            Manage trekking packages, blog articles, customer enquiries, navigation, media, and SEO
            from one workspace.
          </p>
        </div>
        <div className="tnh-welcome-actions">
          <Link className="tnh-template-pill" href="/admin/globals/site-settings">
            Template: {activeTemplate} · {activeTripLayout} · {activeItineraryFmt}
          </Link>
          <Link className="tnh-site-link" href="/" target="_blank">
            Visit website ↗
          </Link>
        </div>
      </div>

      <div className="tnh-stats tnh-stats--5">
        <Link href="/admin/collections/treks">
          <span>Trekking packages</span>
          <strong>{treks.published}</strong>
          <small>published · {treks.draft} drafts</small>
        </Link>
        <Link href="/admin/collections/tours">
          <span>Tours &amp; helicopters</span>
          <strong>{tours.published + helis.published}</strong>
          <small>published · {tours.draft + helis.draft} drafts</small>
        </Link>
        <Link href="/admin/collections/posts">
          <span>Blog posts</span>
          <strong>{posts.published}</strong>
          <small>published · {posts.draft} drafts</small>
        </Link>
        <Link href="/admin/collections/inquiries">
          <span>Total enquiries</span>
          <strong>{totalEnquiries.totalDocs}</strong>
          <small>{pendingEnquiries.totalDocs} pending reply</small>
        </Link>
        <Link href="/admin/collections/media">
          <span>Media library</span>
          <strong>{mediaCount.totalDocs}</strong>
          <small>optimised images</small>
        </Link>
      </div>

      <div className="tnh-panel tnh-regions-panel" role="region" aria-label="Manage packages by region">
        <div className="tnh-panel-head">
          <h2>Manage Packages by Region</h2>
          <Link href="/admin/collections/treks">View all treks →</Link>
        </div>
        <div className="tnh-region-grid">
          {regionCards.map((region) => (
            <Link
              key={region.id}
              href={`/admin/collections/treks?where[destination][equals]=${region.id}`}
              className="tnh-region-card"
            >
              <strong>{region.name} Region</strong>
              <span>{region.count} {region.count === 1 ? 'package' : 'packages'} →</span>
            </Link>
          ))}
          <Link href="/admin/collections/tours" className="tnh-region-card">
            <strong>Cultural &amp; Day Tours</strong>
            <span>{tours.published + tours.draft} packages →</span>
          </Link>
          <Link href="/admin/collections/helicopter-tours" className="tnh-region-card">
            <strong>Helicopter Flights</strong>
            <span>{helis.published + helis.draft} packages →</span>
          </Link>
        </div>
      </div>

      <div className="tnh-workspace-grid">
        <div className="tnh-stack">
          {imageWarnings.length > 0 && (
            <div className="tnh-panel tnh-panel--warn" role="region" aria-label="Image audit warnings">
              <div className="tnh-panel-head">
                <h2>⚠ Trips needing images ({imageWarnings.length})</h2>
                <Link href="/admin/collections/media">Open media library →</Link>
              </div>
              <ul className="tnh-warn-list">
                {imageWarnings.map((w) => (
                  <li key={`${w.col}-${w.id}`}>
                    <Link href={`/admin/collections/${w.col}/${w.id}`}>
                      <strong>{w.title}</strong>
                      <span>{w.label} · {w.issues.join(', ')}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="tnh-panel">
            <div className="tnh-panel-head">
              <h2>Recent enquiries</h2>
              <Link href="/admin/collections/inquiries">View all →</Link>
            </div>
            {recentEnquiries.docs.length ? (
              <div className="tnh-table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Traveler</th>
                      <th>Trip</th>
                      <th>Status</th>
                      <th>Received</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentEnquiries.docs.map((item) => {
                      const status = item.status || 'new'
                      return (
                        <tr key={item.id}>
                          <td>
                            <Link
                              href={`/admin/collections/inquiries/${item.id}`}
                              className="tnh-row-link"
                            >
                              {item.name}
                            </Link>
                            <small>{item.email}</small>
                          </td>
                          <td>{item.tripInterest || 'General enquiry'}</td>
                          <td>
                            <span className={`tnh-status tnh-status--${status}`}>
                              {STATUS_LABEL[status] || status}
                            </span>
                          </td>
                          <td>
                            <small>
                              {new Date(item.createdAt).toLocaleDateString('en-GB', {
                                timeZone: 'UTC',
                              })}
                            </small>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>Customer enquiries submitted on the website will appear here.</p>
            )}
          </div>

          <div className="tnh-panel">
            <div className="tnh-panel-head">
              <h2>Recent website updates</h2>
              <Link href="/admin/collections/activity">Full log →</Link>
            </div>
            {recent.docs.length ? (
              <div className="tnh-table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Content</th>
                      <th>Change</th>
                      <th>By / when</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recent.docs.map((item) => (
                      <tr key={item.id}>
                        <td>{item.title}</td>
                        <td>{item.operation}</td>
                        <td>
                          <span>{item.actor}</span>
                          <small>
                            {new Date(item.createdAt).toLocaleString('en-GB', {
                              timeZone: 'UTC',
                            })}{' '}
                            UTC
                          </small>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>Your first saved change will appear here.</p>
            )}
          </div>
        </div>

        <div className="tnh-panel">
          <h2>Manage by Website Navigation</h2>
          <nav className="tnh-quick" aria-label="Quick actions">
            <Link href="/admin/collections/trip-categories">
              Nepal - Journey Categories <span>Trekking, Cultural Tours, Peak Climbing, Luxury →</span>
            </Link>
            <Link href="/admin/collections/destinations">
              Nepal - Regions &amp; Destinations <span>Everest, Annapurna, Langtang, Manaslu →</span>
            </Link>
            <Link href="/admin/collections/treks">
              Trekking <span>Everest Base Camp, Annapurna, Manaslu, Peak Climbing →</span>
            </Link>
            <Link href="/admin/collections/tours">
              Tours <span>Kathmandu, Pokhara, Chitwan, Mustang, Day Tours →</span>
            </Link>
            <Link href="/admin/collections/helicopter-tours">
              Helicopters <span>Everest &amp; Annapurna Helicopter Flights →</span>
            </Link>
            <Link href="/admin/collections/posts">
              Travel Guide - Blog &amp; Articles <span>Guides, packing lists, altitude &amp; SEO →</span>
            </Link>
            <Link href="/admin/collections/media">
              Travel Guide - Media Library <span>Upload, organise folders &amp; alt text →</span>
            </Link>
            <Link href="/admin/collections/reviews">
              Travel Guide - Reviews &amp; FAQs <span>Approve testimonials &amp; trip FAQs →</span>
            </Link>
            <Link href="/admin/globals/about-page">
              About Us <span>Team, story, why travel with us &amp; values →</span>
            </Link>
            <Link href="/admin/globals/homepage">
              Homepage Content <span>Hero, notice bar, sections &amp; order →</span>
            </Link>
            <Link href="/admin/collections/pages">
              Policies &amp; Info Pages <span>Risk-Free Booking, Alerts, Terms &amp; Privacy →</span>
            </Link>
            <Link href="/admin/collections/inquiries">
              Contact - Enquiries &amp; Leads <span>Reply status, notes &amp; CSV export →</span>
            </Link>
            <Link href="/admin/globals/site-settings">
              Navigation Menus &amp; Templates{' '}
              <span>Edit {activeTemplate} theme, dropdowns &amp; footer →</span>
            </Link>
          </nav>
        </div>
      </div>
    </section>
  )
}
