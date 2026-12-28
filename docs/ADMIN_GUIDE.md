# Owner, deployment and recovery guide

## What is connected

The existing Next.js public website and its URLs use the same Payload database as `/admin`. The admin's sidebar, responsive tables, filters, pagination, upload interface, tabbed forms, draft autosave, unsaved-change prompts, destructive-action confirmations, bulk selection and revision comparison are Payload's native tools. The custom overview adds real content counts, recent changes and quick actions.

The reference **Cost and Date** section is on every trip page. It uses actual departure records, group/private controls, year/month filters, availability and date-specific prices. Buttons submit **booking requests** through the existing contact form; no payment, inventory hold or automatic reservation is implied. The reference's unsupported payment, instant-booking and review-count claims are not displayed.

## 1. Set up or upgrade

### Automatic local setup

For a new local installation with no `.env` or existing owner credentials, run `npm run configure:local`. It generates unique secrets and a 43-character random owner password, creates `.env` and `.admin-credentials.local.json`, applies migrations, creates the owner, and verifies the password. On Windows, both private files are restricted to the current user, SYSTEM and local administrators. Existing settings are never overwritten.

The default local login identifier is `owner@thenexthorizon.local`; set `LOCAL_OWNER_EMAIL` before setup to use a real address instead. Open `.admin-credentials.local.json` locally for the generated password, copy it into your password manager, and then remove that credentials file if desired. It is excluded from version control. SMTP/hosting credentials are not invented by the setup command.

After setup, `npm run seed` loads the existing starter content only when the database is empty, and `npm run build` builds the actual configured site. Use `npm run dev` for local editing or `npm start` after a build.

1. Use Node **22.23.4+ (22.x)** or **24.22.1+**, and `npm ci`.
2. Copy `.env.example` to `.env` using your editor. Generate a secret using `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. Use separate random values for `PAYLOAD_SECRET` and `REVALIDATE_SECRET`.
3. Configure `NEXT_PUBLIC_SERVER_URL` as the exact public origin (HTTPS in production). Keep the same value during build and runtime.
4. Back up an existing database and images first. Run `npm run migrate`. Migrations add fields/tables and retain existing document IDs, slugs, content and accounts. Existing `admin` role values now display as **Owner**; `replied` and `booked` enquiry values remain compatible and display as **Contacted** and **Confirmed**.
5. On a **new, empty site only**, `npm run seed` installs starter content. Existing content is not reseeded. Do not use `SEED_RESET` on a live database.
6. Create the initial owner from the trusted terminal. Setup refuses to run if any account already exists. Do this once, before opening the site to staff.

PowerShell:

```powershell
$env:OWNER_EMAIL = 'your-real-address@example.com'
$env:OWNER_PASSWORD = '<unique-password-of-14-to-128-characters>'
npm.cmd run setup:owner
Remove-Item Env:OWNER_PASSWORD
Remove-Item Env:OWNER_EMAIL
```

POSIX shell:

```sh
OWNER_EMAIL='your-real-address@example.com' OWNER_PASSWORD='<unique-password-of-14-to-128-characters>' npm run setup:owner
```

Use your own password; no account or password is shipped with the app. The legacy seed environment variables also use the protected CLI-only bootstrap and password policy. First-user registration over HTTP is refused.

7. Run `npm run build` then `npm start`, or `npm run dev` locally. Both dev and build apply pending migrations. Visit `/admin` to sign in.

### Required environment and services

| Setting / service | Configuration |
| --- | --- |
| Database | `DATABASE_URI`. A SQLite file must reside on persistent storage. Turso/libSQL additionally needs `DATABASE_AUTH_TOKEN`. |
| Sessions | Unique `PAYLOAD_SECRET`, at least 32 random characters. Production cookies are Secure, HttpOnly and SameSite=Lax; use HTTPS. Payload stores revocable sessions and password hashes. |
| Public URL | `NEXT_PUBLIC_SERVER_URL`; the same origin is allowed for CMS CORS/CSRF. |
| Revalidation webhook | `REVALIDATE_SECRET`. CMS edits refresh pages directly; the secret is for optional external refresh requests. |
| Recovery mail | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM_ADDRESS`. Port 465 uses TLS; other ports require STARTTLS. Set up a verified sender/domain with your provider. Recovery is unavailable until SMTP is configured. |
| Enquiry alerts | Set `INQUIRY_NOTIFY_EMAIL` as well as SMTP. Submissions are saved even if notification delivery fails; failures are logged server-side. |
| Persistent images | Either `MEDIA_DIR` on a mounted disk, or `S3_BUCKET`, `S3_REGION`, optional `S3_ENDPOINT`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` for S3/R2. The default local directory is `./media`. |

**Vercel/serverless:** configure libSQL/Turso plus S3/R2. Local database/upload files are not durable there; the config refuses this unsupported Vercel arrangement. **VPS/container:** mount the database and `MEDIA_DIR` on persistent storage, or use the same hosted services. S3 uploads are served through Payload's storage adapter, so the bucket need not be publicly writable. Set proxy request-size limits to at least the 12 MB application upload limit plus multipart overhead.

No external credentials were supplied for this implementation. SMTP delivery, hosted Turso connectivity and S3/R2 delivery must be verified with the chosen host/provider configuration.

## 2. Permissions and accounts

| Capability | Owner | Editor |
| --- | --- | --- |
| Trips, articles, destinations, images, pages and homepage | Yes | Yes |
| Preview, publish, archive, move to trash and restore | Yes | Yes |
| Enquiry inbox, statuses, private notes and selected CSV export | Yes | Yes |
| Delete enquiries | Yes | No |
| Permanently delete trashed trips/articles | Yes | No |
| Staff accounts and site settings | Yes | No |
| Own profile/password | Yes | Yes |

Create staff under **Settings → Staff accounts**. Owners assign their initial password and share it privately; the staff member changes it in their account screen or uses the password recovery email. There is no public registration or automated invitation email. The last owner cannot be deleted or downgraded. Five failed logins lock an account for 15 minutes. Passwords must contain 14–128 characters. Sessions last up to eight hours, and logout revokes the session. Password recovery tokens expire after 30 minutes, are single-use and have a one-minute per-user sending interval. A successful recovery invalidates prior sessions.

## 3. Manage trips

1. Select **Trips → Treks / Tours / Helicopter tours → Create new**.
2. Fill the **Overview** tab: title, introduction, destination, region, activity, cover photo, detailed rich-text description and repeatable highlights. Slugs generate from the title when empty and must be unique. Existing URLs stay unchanged unless you edit the slug.
3. Enter facts, transport, starting/ending points, optional route-map image, group size, accommodation and meals. Add itinerary days, FAQs and gallery photos using **Add**, remove controls and drag handles to reorder. Each media item has alternative text; gallery rows can override captions.
4. Under **Price & inclusions**, enter currency, per-person/per-group basis, starting price, optional percentage discount, group-size prices and departures. A departure's price is a final price and overrides the discounted starting price. Set available places to zero or status **Full** when sold out. Cancelled departures are hidden. Requests do not automatically decrement availability.
5. Use **Save draft** and **Preview / Live Preview**. Preview requires a current authenticated staff session on every request, including after logout. Draft pages are excluded from indexing.
6. **Publish** makes it available on public listings, the finder and sitemap. Save published changes to update the site. **Unpublish** removes direct public access as well as listings. **Archived** hides a trip while keeping its data.
7. Use the record menu to **Duplicate**. A new unique copy slug is generated; keep the copy in draft until checked.
8. Set **Featured** to include a trip in automatic homepage selection. **Sort order** controls automatic display order. Manual picks in **Pages → Homepage** take precedence and retain their chosen order. Draft, archived and trashed picks are omitted from the public homepage.

The list search covers titles, slugs, regions and activities. Use **Filters** for destination, activity/category, status or other fields; select pagination size at the bottom. Bulk actions use explicitly selected rows and confirmation.

**Changing a published slug:** an automatic historical redirect is recorded under **Publishing → Redirects**. Historical URLs resolve by document ID, so repeated renames do not create redirect chains. They stop redirecting if the target is unpublished, archived or trashed. Collection base URLs are preserved.

## 4. Articles and website pages

**Travel guide & blog** supports rich text, featured photos/alt text, excerpts, categories, tags, authors, publication dates, related articles/trips and SEO. Published posts appear under `/travel-guide`. Rich text renders as escaped React elements with unsafe URL schemes stripped; it is not raw HTML.

**Pages → Homepage** edits the hero, button labels/targets, featured trips, destinations, company story, reasons, reviews/FAQs, journal and contact band. **Homepage section order & visibility** uses reorderable rows; untick visibility to hide a section. Unlisted sections keep their original order after configured rows. The hero and finder remain in their original top positions.

**About Us** edits story, mission, values and team. **Site settings** edits contact details, opening hours, map link, WhatsApp, social links, footer copy and the two footer link groups. Empty footer navigation retains original links. **General FAQs**, **Traveler reviews** and **Policy pages** manage the corresponding public content. Reviews require approval and genuine-review confirmation before display.

Each trip, article, policy, homepage and About page has SEO fields. **Site settings → Listing & contact page SEO** supplies page-specific titles, descriptions, sharing images and indexing controls for listings, Contact and photo credits. Site defaults are used when appropriate. Published, indexable content is included in `/sitemap.xml`; admin/API/preview routes are excluded.

## 5. Images

Use **Content → Images**, or upload/select an existing image inside any content field. Search by filename, alternative text or caption. Payload shows upload progress and reusable selection previews. Replace a file by editing its media record; galleries and repeatable photo lists have reorder handles.

Accepted uploads: **JPEG, PNG, WebP or AVIF**, up to **12 MB**, **40 megapixels**, single-frame. The server checks the decoded image against its claimed MIME type, re-encodes to WebP, strips metadata, and creates a sharing crop. SVG and animated/unsafe files are refused. Original credits/licence fields are retained as content.

Deletion is refused with a list of references if an image is used in published content, a draft, trash, rich text, a global or retained revision history. Replace references first; retained revisions can continue protecting an old image until those revisions expire. Persistent originals/generated files must be included in backups.

## 6. Enquiries and booking requests

Requests from the public form are saved with name, email, optional phone, selected trip, dates, group size, message, consent, source and submission time. Links from a departure prefill the trip/date. Every submission starts **New**. Status progression is **New → Contacted → Confirmed / Closed**, with private internal notes. **Confirmed is an explicit staff decision**, not a public form result or payment receipt.

Search names, emails, trip interests and countries; use filters for trip/date/status. To export, select individual records or the current page, click **Export selected as CSV**, and confirm. All-pages selection is intentionally not exported. CSV cells are escaped and formula prefixes neutralized. The endpoint checks authentication; private notes and customer data have no public read API.

Spam protection combines a honeypot, a minimum completion time, server validation and five submissions per email/IP per ten-minute fixed window. Unique database slot keys make concurrent claims atomic across instances; expired keys are cleaned on submission. Configure your proxy to overwrite incoming forwarding headers with real client IPs.

## 7. Trash, revisions and backups

**Trash:** use **Move to trash** in the document menu/list, then open the collection's **Trash** view to restore. Restore as a draft when reviewing it. Normal DELETE requests cannot permanently remove active content; the owner may permanently delete only content already in trash. **Versions** compares and restores retained revisions (up to 30 per content document). **Publishing → Content changes** is a read-only record of who changed content and when, including globals/settings and permanent deletions. Revisions and trash are useful safeguards, but do not replace backups.

### Backup procedure

For this local installation, `npm run backup:local` creates a private timestamped SQLite-and-media snapshot under `.backups/`, checks database integrity, and compares key table counts. Stop application writes while taking the snapshot. It refuses hosted databases, does not include `.env` or the credentials file, and does not create an encrypted off-host backup or a scheduled job. Back up secrets separately and configure your host's encrypted off-host backups for production. A snapshot restores by copying its `database.db` and `media` directory into the configured locations while the app is stopped, then following the verification steps below.

Recommended operational target: daily encrypted off-host backups, 30-day retention, and an extra backup before migration/deployment. Select a recovery-point objective that fits your booking volume. Schedule this using your host's backup system; this repository does not silently provision a paid backup service.

For a local SQLite installation, use SQLite's online backup command (install `sqlite3` on the host):

```sh
sqlite3 /data/tnh.db ".backup '/backups/tnh-2026-10-30.db'"
sqlite3 /backups/tnh-2026-10-30.db 'PRAGMA integrity_check;'
```

Back up `MEDIA_DIR` at the same time, for example with your host's volume snapshots or `rsync`. Enable bucket versioning and lifecycle retention for S3/R2 instead when supported. Use Turso's provider backup/export/PITR facilities for hosted libSQL, and verify the retention in your plan. Back up your deployed commit/build, migrations and encrypted environment secrets separately. Restrict access: database backups include customer records and password hashes.

### Restore procedure

1. Stop writes/put the application into host-level maintenance, and take a snapshot of the failed state.
2. Restore the database and matching upload directory or bucket objects into a **staging environment**, using the application version that created the backup. Preserve the existing `PAYLOAD_SECRET` unless intentionally revoking all sessions.
3. Run the SQLite integrity check (or provider equivalent). Start the app, sign in, verify media and a known published URL, and test a new enquiry.
4. If upgrading after recovery, take another backup and run `npm run migrate` against the restored database. Rebuild to replace generated-page caches.
5. Switch production to the verified restore and resume writes. Record data submitted after the backup that needs to be re-entered. Test this process regularly.

## 8. Verification

### Sharing a temporary public preview

Install Cloudflare's `cloudflared` executable, set `CLOUDFLARED_BIN` to its absolute path, and run `npm run share`. This starts a temporary public HTTPS tunnel, builds the website with that public origin in a separate `.next-preview` directory, and runs it on loopback port 3001. Your existing local server on port 3000 and `.env` are unchanged. The public URL is saved in `.public-preview/state.json` and printed by the command. Run `npm run share:check` to verify public pages, image delivery and authenticated admin login; run `npm run share:stop` to stop only this preview.

The preview is excluded from search indexing. It remains reachable only while this computer, its internet connection, the preview server and Cloudflare tunnel are running. The URL changes when you create a new tunnel. Use your hosting account/domain for a permanent deployment. Share the public website URL with visitors; `/admin` still requires staff credentials.

The `test:cms` and `test:workflow` scripts refuse to use a database unless its filename starts with `verification` and `VERIFY_CMS=1`. They create disposable accounts/content, use randomly generated passwords, and leave test fixtures in that database. Do not point a deployed site at it. The local-login and public-preview checks only exercise the existing owner login; they do not seed or replace website content.

PowerShell, in a separate checkout/environment:

```powershell
$env:PAYLOAD_SECRET = '<a-random-test-secret-at-least-32-characters>'
$env:DATABASE_URI = 'file:./verification.db'
$env:NEXT_PUBLIC_SERVER_URL = 'http://localhost:3000'
$env:VERIFY_CMS = '1'
npm.cmd run migrate
npm.cmd run test:cms
npx.cmd playwright install chromium
npm.cmd run build
npm.cmd run test:workflow
```

Keep port 3000 free. `test:workflow` starts/stops the built website and runs HTTP and Chromium checks. It verifies login/logout, owner/editor access, recovery token reuse/strength, uploads, drafts, publication, public rendering, edits, historical redirects, unpublication, archive, trash/restore, revision restore, blog lifecycle, enquiry privacy/status, CSV escaping, responsive departure controls and the real public request form. Recovery tokens are tested without sending email; actual mail delivery is a provider acceptance test.

Run `npm run typecheck` for TypeScript and `npm audit --omit=dev` for dependency review. Next.js, Sharp, Happy DOM and GraphQL Scalars were updated to patched versions. At verification time, Payload's dependency tree still reports low-severity `deepmerge` and moderate-severity legacy esbuild/Drizzle-tooling advisories with no upstream fix selected by npm. GraphQL is disabled. Track upstream patches; a passing application test is not a claim that all third-party dependencies are advisory-free.
