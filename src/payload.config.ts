import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Destinations } from './collections/Destinations'
import { Faqs } from './collections/Faqs'
import { HelicopterTours } from './collections/HelicopterTours'
import { Inquiries } from './collections/Inquiries'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Reviews } from './collections/Reviews'
import { Subscribers } from './collections/Subscribers'
import { Tours } from './collections/Tours'
import { Treks } from './collections/Treks'
import { TripCategories } from './collections/TripCategories'
import { Users } from './collections/Users'
import { AboutPage } from './globals/AboutPage'
import { Homepage } from './globals/Homepage'
import { SiteSettings } from './globals/SiteSettings'
import { Activity, Redirects, SubmissionLimits } from './collections/Operations'
import { managedCollection, managedGlobal } from './lib/cms'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const serverURL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
if (process.env.PAYLOAD_SECRET && (process.env.PAYLOAD_SECRET.length < 32 || process.env.PAYLOAD_SECRET.startsWith('replace-'))) throw new Error('PAYLOAD_SECRET must be a unique random secret of at least 32 characters.')
if (process.env.VERCEL && (!process.env.DATABASE_URI?.startsWith('libsql://') || !process.env.S3_BUCKET)) throw new Error('Vercel requires a persistent libSQL database and S3-compatible media storage. See .env.example.')

// Optional: store uploads in S3-compatible storage (AWS S3, Cloudflare R2…)
// when the S3_* variables are set. Without them, uploads go to ./media on disk.
const useS3 = Boolean(process.env.S3_BUCKET)

export default buildConfig({
  serverURL,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' · The Next Horizon admin' },
    avatar: 'default', // no third-party Gravatar requests
    components: {
      graphics: {
        Logo: '/components/admin/BrandGraphics#BrandLogo',
        Icon: '/components/admin/BrandGraphics#BrandIcon',
      },
      beforeDashboard: ['/components/admin/Overview#Overview'],
      beforeLogin: ['/components/admin/SetupNotice#SetupNotice'],
      providers: ['/components/admin/FormatToolbarProvider#FormatToolbarProvider'],
    },
    livePreview: {
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 390, height: 844 },
        { label: 'Tablet', name: 'tablet', width: 820, height: 1180 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  collections: [
    TripCategories,
    Destinations,
    Treks,
    Tours,
    HelicopterTours,
    Posts,
    Faqs,
    Reviews,
    Media,
    Pages,
    Inquiries,
    Subscribers,
    Users,
    Activity,
    Redirects,
    SubmissionLimits,
  ].map(managedCollection),
  globals: [AboutPage, Homepage, SiteSettings].map(managedGlobal),
  // English only for now. To add a language later, add it here (e.g. { label: 'Deutsch', code: 'de' }).
  // Text fields marked `localized` can then be translated in the admin panel.
  localization: {
    locales: [{ label: 'English', code: 'en' }],
    defaultLocale: 'en',
    fallback: true,
  },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  cors: [serverURL],
  csrf: [serverURL],
  upload: { limits: { fileSize: 12 * 1024 * 1024 }, abortOnLimit: true },
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URI || 'file:./tnh.db',
      authToken: process.env.DATABASE_AUTH_TOKEN || undefined,
    },
    // The database schema is managed with migrations (src/migrations), which run
    // automatically before `npm run dev`, `npm run build` and `npm run seed`.
    // Developers changing the schema: run `npm run migrate:create <name>` afterwards.
    push: false,
  }),
  email: process.env.SMTP_HOST
    ? nodemailerAdapter({
        defaultFromAddress: process.env.EMAIL_FROM_ADDRESS || 'no-reply@example.com',
        defaultFromName: 'The Next Horizon website',
        transportOptions: {
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: process.env.SMTP_PORT === '465',
          requireTLS: process.env.SMTP_PORT !== '465',
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        },
      })
    : undefined,
  sharp,
  plugins: useS3
    ? [
        s3Storage({
          collections: { media: true },
          bucket: process.env.S3_BUCKET || '',
          config: {
            region: process.env.S3_REGION || 'auto',
            endpoint: process.env.S3_ENDPOINT || undefined,
            credentials: {
              accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
              secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
            },
          },
        }),
      ]
    : [],
})
