/**
 * Seeds the CMS with The Next Horizon's starter content and photos.
 *
 *   npm run seed                 # only runs on an empty database
 *   SEED_RESET=1 npm run seed    # replaces trips, destinations, articles, FAQs, pages and images
 *
 * Photos are downloaded from Wikimedia Commons into the media library. If a
 * download fails (for example without internet), a labelled placeholder is
 * used instead; run `npm run photos` later to fetch the real photos.
 *
 * Optional: SEED_ADMIN_EMAIL + SEED_ADMIN_PASSWORD create the first admin account.
 */
import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { placeholderArt, type Scene } from './artwork'
import { destinations, generalFaqs, heliTours, pages, posts, tours, treks } from './content'
import { downloadPhoto, mapLimit } from './download'
import { rt } from './lexical'
import { PHOTOS, type Photo } from './photos'

const ctx = { disableRevalidate: true }

const sceneFor = (key: string): Scene => {
  if (/^(ktm|d_kathmandu)/.test(key)) return 'stupa'
  if (/^(pok|d_pokhara)/.test(key)) return 'lake'
  if (/^(chi|d_chitwan)/.test(key)) return 'jungle'
  if (/^(lum|d_lumbini)/.test(key)) return 'temple'
  if (/^(mus|d_mustang)/.test(key)) return 'canyon'
  if (/^heli/.test(key)) return 'heli'
  if (/^(abc|lt|guides)/.test(key)) return 'trek'
  if (/^(band|about)/.test(key)) return 'flags'
  return 'peaks'
}

async function wipe(payload: Payload) {
  for (const collection of ['treks', 'tours', 'helicopter-tours', 'posts', 'faqs', 'pages', 'destinations', 'media'] as const) {
    await payload.delete({ collection, where: { id: { exists: true } }, context: ctx, overrideAccess: true })
  }
}

async function createPhoto(payload: Payload, p: Photo, i: number) {
  const real = await downloadPhoto(p)
  const data = real ?? (await placeholderArt({ label: p.alt, scene: sceneFor(p.key), palette: ['#102e28', '#3f6b5c', '#e6a650'], seed: 101 + i * 37, sun: i % 3 === 0 }))
  const doc = await payload.create({
    collection: 'media',
    data: {
      alt: p.alt,
      credit: p.artist,
      license: p.license,
      licenseUrl: p.licenseUrl,
      sourceUrl: p.source,
      remoteUrl: p.url,
      usageRights: real ? 'licensed' : 'placeholder',
    },
    file: { data, mimetype: 'image/jpeg', name: `${p.key}.jpg`, size: data.length },
    overrideAccess: true,
    context: ctx,
  })
  return { key: p.key, id: doc.id as number, real: Boolean(real) }
}

export async function seed(payload: Payload) {
  const existing = await payload.count({ collection: 'treks', overrideAccess: true })
  if (existing.totalDocs > 0 && !process.env.SEED_RESET) {
    payload.logger.info('Content already exists. Run with SEED_RESET=1 to replace it.')
    return
  }
  if (process.env.SEED_RESET) await wipe(payload)

  if (process.env.SEED_ADMIN_EMAIL && process.env.SEED_ADMIN_PASSWORD) {
    const users = await payload.count({ collection: 'users', overrideAccess: true })
    if (users.totalDocs === 0) {
      await payload.create({ collection: 'users', data: { email: process.env.SEED_ADMIN_EMAIL, password: process.env.SEED_ADMIN_PASSWORD, name: 'Site admin', role: 'admin' }, overrideAccess: true, context: { bootstrapOwner: true } })
      payload.logger.info(`Created admin ${process.env.SEED_ADMIN_EMAIL}`)
    }
  }

  payload.logger.info(`Downloading ${PHOTOS.length} photos from Wikimedia Commons…`)
  const results = await mapLimit(PHOTOS.map((p, i) => [p, i] as const), 4, ([p, i]) => createPhoto(payload, p, i))
  const media = Object.fromEntries(results.map((r) => [r.key, r.id])) as Record<string, number>
  const realCount = results.filter((r) => r.real).length
  payload.logger.info(`Photos ready: ${realCount} downloaded, ${results.length - realCount} placeholders.`)
  const m = (key?: string) => (key ? media[key] : undefined)

  payload.logger.info('Creating destinations…')
  const dest: Record<string, number> = {}
  for (const d of destinations) {
    const doc = await payload.create({
      collection: 'destinations',
      data: { name: d.name, slug: d.key, country: d.country, tagline: d.tagline, image: m(d.img)!, sortOrder: d.sortOrder, showOnHomepage: true },
      overrideAccess: true,
      context: ctx,
    })
    dest[d.key] = doc.id as number
  }

  const itin = (days: { img?: string }[]) => days.map(({ img, ...day }) => ({ ...day, image: m(img) }))
  const list = (items: string[]) => items.map((text) => ({ text }))
  const gal = (keys: string[]) => keys.filter((k) => media[k]).map((k) => ({ image: media[k] }))

  payload.logger.info('Creating treks…')
  const trekIds: number[] = []
  for (const t of treks) {
    const { hero, gallery, ...rest } = t
    const doc = await payload.create({
      collection: 'treks',
      data: { ...rest, destination: dest[t.destination], heroImage: m(hero), gallery: gal(gallery), highlights: list(t.highlights), included: list(t.included), excluded: list(t.excluded), packingList: list(t.packingList), itinerary: itin(t.itinerary), contentStatus: 'placeholder', pricing: {}, _status: 'published' } as never,
      overrideAccess: true,
      context: ctx,
    })
    trekIds.push(doc.id as number)
  }

  payload.logger.info('Creating tours…')
  const tourIds: number[] = []
  for (const t of tours) {
    const { hero, gallery, ...rest } = t
    const doc = await payload.create({
      collection: 'tours',
      data: { ...rest, destination: dest[t.destination], heroImage: m(hero), gallery: gal(gallery), highlights: list(t.highlights), included: list(t.included), excluded: list(t.excluded), itinerary: itin(t.itinerary), contentStatus: 'placeholder', pricing: {}, _status: 'published' } as never,
      overrideAccess: true,
      context: ctx,
    })
    tourIds.push(doc.id as number)
  }

  payload.logger.info('Creating helicopter tours…')
  const heliIds: number[] = []
  for (const t of heliTours) {
    const { hero, gallery, ...rest } = t
    const doc = await payload.create({
      collection: 'helicopter-tours',
      data: { ...rest, destination: dest[t.destination], heroImage: m(hero), gallery: gal(gallery), highlights: list(t.highlights), included: list(t.included), excluded: list(t.excluded), routeStops: list(t.routeStops), contentStatus: 'placeholder', pricing: {}, _status: 'published' } as never,
      overrideAccess: true,
      context: ctx,
    })
    heliIds.push(doc.id as number)
  }

  payload.logger.info('Creating travel guide articles…')
  const day = 24 * 60 * 60 * 1000
  for (const [i, p] of posts.entries()) {
    const { img, ...rest } = p
    await payload.create({ collection: 'posts', data: { ...rest, coverImage: m(img), publishedAt: new Date(Date.now() - (i + 1) * 4 * day).toISOString(), authorName: 'The Next Horizon team', _status: 'published' } as never, overrideAccess: true, context: ctx })
  }

  const faqIds: number[] = []
  for (const f of generalFaqs) {
    const doc = await payload.create({ collection: 'faqs', data: f as never, overrideAccess: true, context: ctx })
    faqIds.push(doc.id as number)
  }
  const pageIds: number[] = []
  for (const p of pages) {
    const doc = await payload.create({ collection: 'pages', data: { ...p, _status: 'published' } as never, overrideAccess: true, context: ctx })
    pageIds.push(doc.id as number)
  }

  payload.logger.info('Updating site settings, homepage and About page…')
  await payload.updateGlobal({
    slug: 'site-settings',
    overrideAccess: true,
    context: ctx,
    data: {
      companyName: 'The Next Horizon',
      logoSubline: 'Travel · Tours · Trekking',
      tagline: 'Thoughtful treks, tours and helicopter journeys in Nepal and beyond.',
      contact: { isPlaceholder: true, email: 'hello@example.com', phone: '+977 1-000000 (sample)', whatsapp: '', address: 'Kathmandu, Nepal', officeHours: 'Sunday to Friday, 9:00–18:00 Nepal time (sample)' },
      social: [],
      registration: [],
      policyLinks: pageIds,
      defaultSeo: { description: 'The Next Horizon plans Himalayan treks, cultural tours and helicopter journeys across Nepal, with local knowledge and a personal touch.', image: m('home_hero') },
    } as never,
  })

  await payload.updateGlobal({
    slug: 'homepage',
    overrideAccess: true,
    context: ctx,
    data: {
      _status: 'published',
      topline: { text: 'Locally planned journeys across Nepal', linkLabel: 'Talk to a trip planner' },
      hero: {
        eyebrow: 'Nepal · Himalaya · Beyond',
        heading: 'Go beyond the familiar.',
        intro: 'Himalayan treks, cultural journeys and helicopter flights, thoughtfully planned with local knowledge and a personal touch.',
        image: m('home_hero'),
        primaryLabel: 'Explore Journeys',
        secondaryLabel: 'Build a Custom Trip',
        proof: [
          { title: 'Local insight', text: 'People who know the place' },
          { title: 'Your own pace', text: 'Private and small-group trips' },
          { title: 'Clear planning', text: 'Practical trip details' },
        ],
      },
      treks: { kicker: 'Find your kind of journey', heading: 'Popular Himalayan treks', intro: 'Start with a well-loved route, or ask us to shape a private trek around your dates and pace.', items: trekIds },
      tours: { kicker: 'Culture, cities & wildlife', heading: 'Nepal tours', intro: 'Heritage squares, lakeside towns, jungle safaris and the high desert of Mustang.', items: tourIds },
      heli: { kicker: 'Helicopter tours', heading: 'See the Himalaya from the air.', intro: 'Fly to Everest or into the Annapurna Sanctuary and be back the same morning. Ideal if you’re short on time, or simply want the view of a lifetime.', image: m('heli_ev_hero'), items: heliIds },
      destinations: { kicker: 'Choose where to begin', heading: 'Explore by destination', intro: 'From high mountain trails to Kathmandu’s living heritage, discover Nepal through local perspectives.' },
      trust: {
        kicker: 'Why travel with us',
        heading: 'Local knowledge makes the journey.',
        intro: 'The Next Horizon brings together practical planning and the human side of travel. We want you to feel prepared, welcome and connected to the places you visit.',
        image: m('trust'),
        noteTitle: 'Travel with care.',
        noteText: 'Thoughtful routes and support from planning through your journey.',
        reasons: [
          { title: 'People who know the place', text: 'Guides who can bring context to the route, the culture and the mountains.' },
          { title: 'Useful trip information', text: 'Clear day plans, inclusions and preparation notes help you decide with confidence.' },
          { title: 'Flexible planning', text: 'Ask about pace, dates and interests so the trip suits the people taking it.' },
        ],
      },
      story: { eyebrow: 'Your next story starts here', heading: 'Tell us what you want your journey to feel like.', text: 'We’ll help you explore the options and plan a trip that fits.', buttonLabel: 'Talk to a Trip Planner' },
      promise: { kicker: 'Our promise', quote: 'The best journeys begin with honest details, thoughtful preparation and people who care about the experience.', cite: 'The Next Horizon' },
      faq: { kicker: 'Before you go', heading: 'Common questions', items: faqIds.slice(0, 5) },
      journal: { kicker: 'Plan with confidence', heading: 'Travel notes & guides' },
      contact: { eyebrow: 'Start planning', heading: 'Have a place in mind?', text: 'Share a few details and we’ll help you shape the next step.', buttonLabel: 'Send an Inquiry' },
      seo: { metaTitle: 'The Next Horizon | Nepal Treks, Tours & Helicopter Journeys', metaDescription: 'Himalayan treks, cultural tours and helicopter flights in Nepal: Everest, Annapurna, Manaslu, Langtang, Kathmandu, Pokhara, Chitwan, Lumbini and Mustang.' },
    } as never,
  })

  await payload.updateGlobal({
    slug: 'about-page',
    overrideAccess: true,
    context: ctx,
    data: {
      _status: 'published',
      heading: 'About The Next Horizon',
      intro: 'A Nepal-based travel company for Himalayan treks, cultural tours and helicopter journeys.',
      image: m('about'),
      story: rt(
        'The Next Horizon plans treks, tours and helicopter journeys across Nepal. We bring together practical planning and the human side of travel, so you feel prepared, welcome and connected to the places you visit.',
        'Every trip starts with a conversation about your dates, interests, fitness and pace. From there we suggest routes, explain what each day involves, and adjust the plan until it fits.',
        'Today we focus on Nepal’s great treks, its heritage cities and wildlife parks, and scenic helicopter flights. In the future we plan to bring the same care to journeys beyond Nepal.',
      ),
      values: [
        { title: 'Clear, honest information', text: 'We explain what each trip involves, from daily walking times to altitude, so you can choose with confidence.' },
        { title: 'Your pace, your trip', text: 'Private and small-group trips that adapt to your fitness, interests and dates.' },
        { title: 'Respect for people and places', text: 'Travel that values the communities, cultures and landscapes we visit.' },
      ],
      team: [],
      seo: { metaDescription: 'Meet The Next Horizon, a Nepal-based travel company for Himalayan treks, cultural tours and helicopter journeys.' },
    } as never,
  })

  payload.logger.info('Seed complete.')
}

const payload = await getPayload({ config })
await seed(payload)
process.exit(0)
