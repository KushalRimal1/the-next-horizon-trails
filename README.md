# The Next Horizon website

The website and content admin panel for The Next Horizon, a Nepal-based trekking and tour company.

**Admin operations:** see [the owner and deployment guide](docs/ADMIN_GUIDE.md) for secure setup, permissions, departures, restoration, backups, verification, and external service configuration.

- **Website:** Next.js 16 (App Router, TypeScript, React Server Components)
- **CMS / admin panel:** [Payload CMS 3](https://payloadcms.com), built into the same app at `/admin`
- **Database:** SQLite for local use, or libSQL / Turso in production
- **Images:** stored on disk (`/media`) by default, or in S3 / Cloudflare R2

> **Before launch:** contact details and prices are samples, and the itineraries follow the standard published routes. Check them against your own operations. See [What the owner still needs to provide](#what-the-owner-still-needs-to-provide).

---

## 1. Run it on your computer

You need **Node.js 22.23.4+ (22.x) or 24.22.1+** (the versions supported by Payload).

```bash
npm install
cp .env.example .env          # then edit .env (see section 3)
npm run seed                  # creates the database, adds all content and downloads ~110 HD photos (needs internet, 2–5 min)
npm run dev                   # http://localhost:3000
```

Create the first **Owner** from a trusted terminal using the one-time setup command below, then sign in at **http://localhost:3000/admin**. Public account creation is disabled, including the first-user API.

To create the first admin from the command line instead (for example on a server):

```bash
OWNER_EMAIL=you@your-domain.com OWNER_PASSWORD='<unique-password-at-least-14-characters>' npm run setup:owner
```

To start again from the starter content (this deletes trips, articles, FAQs, policy pages and images):

```bash
SEED_RESET=1 npm run seed
```

### Useful commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs database migrations, then starts the development server |
| `npm run build` | Runs database migrations, then builds the production site |
| `npm start` | Starts the built production site |
| `npm run seed` | Adds starter content to an empty database |
| `npm run typecheck` | Checks the TypeScript code |
| `npm run generate:types` | Regenerates `src/payload-types.ts` after changing CMS fields |
| `npm run migrate:create <name>` | Creates a database migration after changing CMS fields |

---

## 2. Why Payload CMS

Payload fits this project because:

- **It lives inside the Next.js app.** One codebase, one deployment, no extra CMS subscription. The website reads content directly from the database without network calls, which keeps pages fast.
- **It has a full admin panel** with login, editor roles, drafts, scheduled publishing, version history, image uploads with focal points, and live preview.
- **Content is defined in TypeScript**, so fields are validated and the website code knows exactly what each trip contains.
- **It is open source and self-hosted.** The company owns its content and data.
- **It supports translations.** Text fields are already marked as translatable, so adding a language later does not mean restructuring content.

A hosted CMS such as Sanity or Contentful would also work, but would add a separate service, separate billing and a network hop for every page build.

---

## 3. Environment variables

Copy `.env.example` to `.env` and fill it in. **Never commit `.env`**; it is already in `.gitignore`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SERVER_URL` | Yes | The public address of the site, e.g. `https://www.thenexthorizon.com` (no trailing slash). Used in links, the sitemap, social sharing and preview. |
| `PAYLOAD_SECRET` | Yes | Long random string that signs admin logins. Generate: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `DATABASE_URI` | Yes | `file:./tnh.db` locally. In production, a persistent file path or a Turso URL (`libsql://…`). |
| `DATABASE_AUTH_TOKEN` | Turso only | Turso database token. |
| `REVALIDATE_SECRET` | Yes | Secret for the `/next/revalidate` webhook (see section 6). |
| `SMTP_*` + `EMAIL_FROM_ADDRESS` | For password recovery | Configure a real mail provider for password recovery. Recovery is refused when SMTP is unconfigured. |
| `INQUIRY_NOTIFY_EMAIL` | For email alerts | Receives new enquiry notifications through the configured SMTP provider. Inquiries are always saved to the inbox. |
| `MEDIA_DIR` | Persistent local storage | Absolute path to a mounted upload directory; defaults to `./media`. |
| `S3_*` | Optional | Store uploaded images in S3 or Cloudflare R2 instead of the local `media` folder. |

All secrets stay on the server. Only variables starting with `NEXT_PUBLIC_` are visible in the browser, and the only one is the public site address.

---

## 4. Editing content (for the owner)

Sign in at **/admin**. The left menu is grouped:

**Trips**
- **Treks**, **Tours**, **Helicopter tours**: one entry per trip. Each has tabs: *Overview*, *Trip facts*, *Itinerary*, *Price & inclusions*, *Preparation & safety* (treks) or *Practical information* (tours), *FAQs & photos*, *SEO*.
- To **add a new trip**, click *Create new*, fill in the fields and press *Publish*. It appears on the website, in the trip finder and in the sitemap automatically. No code changes needed.

**Content**
- **Travel guide & blog**: articles for the Travel Guide section.
- **General FAQs**: company-wide questions shown on the homepage and Contact page.
- **Traveler reviews**: real reviews only. A review appears on the site only when *Show on website* is ticked **and** you confirm it is genuine and the traveler agreed to publication. Until then, the homepage shows a friendly empty state.
- **Policy pages**: privacy policy, booking terms, and similar pages (shown at `/policies/…` and linked in the footer).
- **Images**: every upload needs *alternative text* (a short description for people who cannot see the image) and a *usage rights* choice. Images marked *Placeholder* show a small "Placeholder image" label on the website.

**Pages**
- **Homepage**: every section in your design, in order: top bar, hero (text, photo, three proof points), featured treks, tours and helicopter tours, destination tiles, "Why travel with us", the green story band, the promise quote, FAQ selection, travel guide and the closing call to action.
- **About Us page**: company story, values and team.

**Inquiries**
- Every message from the website form appears here, newest first. Update the *Status* (New → Replied → Booked / Closed) and add internal notes.

**Settings**
- **Site settings & contact details**: company name, logo, email, phone, WhatsApp, address, office hours, social links, licences/memberships shown in the footer, footer policy links, and default search description.
- **Staff accounts**: Owners can create staff accounts and manage settings. Editors can manage content and enquiries, but cannot manage staff, change settings, or permanently delete trashed trips/articles.

### Drafts, preview and publishing

- Trips, articles and pages save as **drafts** automatically while you type. Visitors see only the **published** version.
- Click the **eye icon** (Live Preview) to see your draft on the real page at phone, tablet or desktop size. The preview link only works for signed-in editors.
- Press **Publish changes** when ready. The live page updates within a few seconds.
- Use the arrow next to *Publish* to **schedule** a publish date.
- *Versions* lets you view and restore earlier versions.

### The "Content check" field

Every trip has a **Content check** setting in the right sidebar.
- **Sample** (default for the starter trips): the itinerary shows a short note that walking times and stops follow the standard route and the final plan is confirmed in the traveler's quote.
- **Final**: switch to this once you have checked the itinerary, inclusions and price against how you run the trip. The note disappears.

Each itinerary day can have its own photo (*Itinerary → Photo for this day*).

### Helicopter tours

Passenger limits, weight limits, weather and cancellation information live in the **Operator-verified details** tab. They stay **hidden** on the website until you tick **Verified with licensed operator**, which you should only do once your licensed flight operator has confirmed them in writing.

### Changing the placeholder contact details

Go to **Settings → Site settings & contact details**, replace the email, phone, WhatsApp number and address, add your social links, then **untick** "These contact details are placeholders". The footer, Contact page and structured data update automatically.

### Photos

The site comes with about 110 high-resolution photos from **Wikimedia Commons**, picked and checked for each trek, tour, destination and itinerary day. They are free to use under Creative Commons licences (CC BY, CC BY-SA or CC0), which **require a credit**. The site handles this automatically:

- Every photo's photographer, licence and source link are stored in **Images** in the admin panel.
- Credits appear in hero corners, itinerary captions and galleries, and on the **/photo-credits** page linked in the footer.
- Keep these credits if you keep the photos. CC BY-SA photos you edit must stay under the same licence.

`npm run seed` downloads the photos into the media library, so the live site serves its own optimised copies. If some downloads fail (for example, no internet), labelled placeholder images are used and you can fetch the rest later:

```bash
npm run photos
```

To use **your own photos**, upload them in **Images**, set *Usage rights* to *Owned* and leave the licence fields empty. Then choose them on the trek, tour, itinerary day or homepage section. Your own photos are always the best choice for a travel company.

### Adding new destinations (for example Japan)

Destinations live in **Trips → Destinations**, not in code. To start selling Japan trips:

1. Add a destination such as *Kyoto* with country *Japan*, a photo and a short tagline.
2. Create a tour (or trek) and choose that destination.
3. It appears in the trip finder (grouped by country), the destination tiles and the tours page automatically.

### Changing the logo

Upload your logo in **Site settings → Logo** (a transparent PNG or WebP works best). SVG uploads are disabled. Until then, the site uses a simple built-in sunrise mark.

---

## 5. Publishing the site

Any host that runs Node.js works. Two common setups:

### Option A: a single server (simplest)

For a VPS, Railway, Render or Fly.io with a **persistent disk**:

1. Set the environment variables, with `DATABASE_URI=file:/data/tnh.db` pointing to the persistent disk. Keep uploads on the persistent disk too, or configure `S3_*`.
2. `npm ci && npm run build && npm start` (the build runs migrations first).
3. Put the site behind HTTPS and your domain.
4. Run `npm run setup:owner` with temporary `OWNER_EMAIL` and `OWNER_PASSWORD` variables, then sign in at `/admin`.

### Option B: Vercel (serverless)

Serverless hosts do not keep files between requests, so you need:

1. A **Turso** (libSQL) database: set `DATABASE_URI=libsql://…` and `DATABASE_AUTH_TOKEN`.
2. **S3 or Cloudflare R2** for images: set the `S3_*` variables.
3. All other environment variables in the Vercel project settings.
4. The build command `npm run build` runs migrations against the production database before building.

Enquiry rate limits use atomic, unique database records shared across instances. At your reverse proxy, overwrite incoming `x-forwarded-for` / `x-real-ip` headers with the actual client address. Email-based limits work even when the host supplies no client-IP header.

### After launch

- Submit `https://your-domain/sitemap.xml` in Google Search Console.
- Send a test inquiry and check it appears under **Inquiries** (and by email, if configured).

---

## 6. How pages are rendered and refreshed

| Page type | Rendering | Why |
| --- | --- | --- |
| Home, listings, trip pages, articles, About, Contact, policies | **Static, pre-rendered at build time** with Incremental Static Regeneration (`revalidate = 3600`) | Visitors and search engines get complete HTML instantly from cache. |
| New trips/articles added after the build | Rendered on first visit, then cached (`dynamicParams = true`) | No rebuild needed to add content. |
| `/admin`, `/api/*` | Dynamic | Signed-in, per-request. |
| `/next/preview`, `/next/exit-preview`, `/next/revalidate` | Dynamic route handlers | Preview mode and the webhook. |

**When content changes:** each collection has an `afterChange` hook (`src/hooks/revalidate.ts`) that calls Next.js `revalidatePath` for the affected pages (the trip page, its listing, the homepage, the trip finder and the sitemap). Because Payload runs inside the same app, this happens immediately, with no external webhook needed. The hourly `revalidate` is a safety net.

**External webhook:** if another system needs to refresh pages, send:

```bash
curl -X POST https://your-domain/next/revalidate \
  -H "x-revalidate-secret: $REVALIDATE_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"paths": ["/nepal-treks/everest-base-camp-trek", "/"]}'
```

The secret is compared in constant time. Requests without it get `401`.

**Preview mode:** the admin's Preview and Live Preview buttons open `/next/preview?path=…`. That route checks the editor's existing admin session (no secret in the URL) and turns on Next.js Draft Mode. Draft pages are then rendered on request and refresh automatically when the editor saves. "Exit preview" in the yellow bar turns it off.

### Client-side JavaScript is kept small

Only these parts run in the browser: the mobile menu and active nav link, the homepage trip finder, the filters on `/find-a-trip`, the inquiry form, and (for editors only) the preview bar. Everything else is server-rendered HTML.

### Performance notes and trade-offs

- **Images** use `next/image`: responsive sizes, modern formats (AVIF/WebP), lazy loading below the fold, and `priority` only for the hero. Editors can set a focal point so crops look right on phones.
- **Fonts** (Inter, Open Font License) are **self-hosted** with `next/font/local`, so there is no request to Google, no layout shift, and builds never depend on an external font service.
- **Trip finder:** `/find-a-trip` sends the full trip list in the initial HTML and filters in the browser. That is instant and good for SEO at this catalogue size (dozens of trips). If the catalogue grows into the hundreds, switch to server-side filtering.
- **Hourly ISR fallback** means a page can, at worst, be up to an hour old if a refresh hook ever fails. Lower `revalidate` if you prefer, at the cost of more database reads.
- **SQLite** is very fast for a site of this size. For several servers or serverless hosting, use Turso (same SQL, hosted).

---

## 7. SEO and accessibility

- Unique titles and descriptions per page, editable in each entry's **SEO** tab (with character limits). Canonical URLs, Open Graph and Twitter cards.
- Clean URLs: `/nepal-treks/everest-base-camp-trek`, `/tours/pokhara-tour`, `/travel-guide/…`.
- `sitemap.xml` (all published pages, excluding any marked "Hide from search engines") and `robots.txt` (blocks `/admin`, `/api`, `/next`).
- Structured data: `TravelAgency` (site-wide, contact details only once they are real), `TouristTrip` (trip pages; price only when set and verified), `BreadcrumbList`, `FAQPage`, `Article`. **No ratings or review markup** is generated.
- Semantic HTML landmarks, a skip link, labelled form fields with linked error messages, visible keyboard focus, `prefers-reduced-motion` support, and colour contrast of at least 4.5:1 for text and buttons.

---

## 8. Adding another language later

Localization is already switched on with English only (`src/payload.config.ts`). To add, for example, German:

1. Add `{ label: 'Deutsch', code: 'de' }` to `localization.locales` and run `npm run migrate:create add-german`.
2. Translate content using the **Locale** switch at the top of the admin panel.
3. Add a `[lang]` segment to the website routes (`src/app/(frontend)/[lang]/…`), pass `locale` to the queries in `src/lib/data.ts`, and add `hreflang` alternates in `src/lib/seo.ts`.

---

## 9. Project structure

```
src/
  app/(frontend)/        Public website pages, sitemap, preview + webhook routes
  app/(payload)/         Admin panel and CMS API (generated by Payload)
  collections/           CMS content types (treks, tours, helicopter tours, posts…)
  globals/               Homepage, About page, Site settings
  fields/                Shared field definitions (slug, SEO, itinerary, FAQs…)
  hooks/revalidate.ts    Refreshes pages when content changes
  components/            UI components (server by default; client ones say 'use client')
  actions/inquiry.ts     Server-side inquiry form handler (validation, spam checks, saving, email)
  lib/                   Data queries, constants, SEO and formatting helpers
  migrations/            Database migrations
  seed/                  Starter content and placeholder image generator
  fonts/                 Self-hosted font files and their licences
```

---

## What the owner still needs to provide

**Company information**
- [ ] Logo file (upload in Site settings; a text logo is used until then)
- [ ] Real email, phone, WhatsApp number, office address and office hours (currently samples)
- [ ] Social media links
- [ ] Company registration number, tourism licence and memberships you can show proof of
- [ ] Team members and photos for the About page

**Trips**
- [ ] Prices (all trips show "Price on request" until a price is entered)
- [ ] Check each itinerary, the inclusions list and group sizes against how you run the trip, then set *Content check* to *Final*
- [ ] Helicopter tours: operator name, passenger and weight limits, weather and cancellation rules, confirmed in writing by your licensed operator. Then tick *Verified with licensed operator*.
- [ ] Over time, replace Wikimedia photos with your own trip photos

**Policies and reviews**
- [ ] Privacy policy and booking terms (the starter text is a draft; have it reviewed by a qualified adviser)
- [ ] Genuine traveler reviews, with permission, when you have them. They replace the promise quote on the homepage automatically.

**Technical setup**
- [ ] Domain name and hosting (section 5)
- [ ] Production values for `NEXT_PUBLIC_SERVER_URL`, `PAYLOAD_SECRET`, `REVALIDATE_SECRET` and the database
- [ ] Optional: SMTP details and `INQUIRY_NOTIFY_EMAIL` for email alerts on new inquiries

SMTP is required to use password recovery; `INQUIRY_NOTIFY_EMAIL` enables staff notifications. Delivery and hosted storage must be checked with your own provider credentials before launch.
