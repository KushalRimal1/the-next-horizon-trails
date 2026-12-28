import type { Field, GlobalConfig } from 'payload'
import { isLoggedIn } from '@/access'
import { revalidatePaths } from '@/hooks/revalidate'
import { seoFields } from '@/fields'

const t = (name: string, label?: string, extra: Partial<Field> = {}): Field =>
  ({ name, label, type: 'text', localized: true, ...extra }) as Field
const ta = (name: string, label?: string): Field => ({
  name,
  label,
  type: 'textarea',
  localized: true,
})

const sectionHead = (): Field[] => [
  t('kicker', 'Small label above the heading'),
  t('heading'),
  ta('intro'),
]

/** Every homepage section in the order it appears on the page. */
export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Homepage',
  admin: {
    group: 'About Us & Pages',
    livePreview: { url: () => `${process.env.NEXT_PUBLIC_SERVER_URL || ''}/next/preview?path=%2F` },
  },
  access: { read: () => true, update: isLoggedIn },
  versions: { drafts: true },
  hooks: { afterChange: [revalidatePaths(['/'])] },
  fields: [
    {
      name: 'sectionOrder',
      type: 'array',
      label: 'Homepage section order & visibility',
      admin: {
        description:
          'Add sections, drag to reorder, or untick visibility. Unlisted sections retain their original order after these sections.',
      },
      validate: (rows: unknown) =>
        !Array.isArray(rows) || new Set(rows.map((r) => r.section)).size === rows.length
          ? true
          : 'Choose each section only once.',
      fields: [
        {
          name: 'section',
          type: 'select',
          required: true,
          options: [
            ['categories', 'Explore by category'],
            ['bestsellers', 'Best-selling trips'],
            ['treks', 'Featured treks'],
            ['tours', 'Tours'],
            ['heli', 'Helicopter tours'],
            ['destinations', 'Destinations'],
            ['experiences', 'Featured experiences'],
            ['luxury', 'Luxury journeys'],
            ['trust', 'Why travel with us'],
            ['about', 'About the company'],
            ['story', 'Company story band'],
            ['faq', 'Reviews & FAQs'],
            ['journal', 'Travel guide'],
            ['newsletter', 'Newsletter'],
            ['partners', 'Partners & affiliations'],
            ['contact', 'Contact call to action'],
          ].map(([value, label]) => ({ value, label })),
        },
        { name: 'visible', type: 'checkbox', defaultValue: true },
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Top bar & hero',
          fields: [
            {
              name: 'topline',
              label: 'Top announcement bar',
              type: 'group',
              fields: [
                {
                  name: 'enabled',
                  label: 'Show top announcement bar on desktop',
                  type: 'checkbox',
                  defaultValue: true,
                },
                t('text'),
                t('linkLabel', 'Button text'),
                {
                  name: 'linkHref',
                  label: 'Button link',
                  type: 'text',
                  defaultValue: '/about/risk-free-booking',
                  validate: (v: unknown) =>
                    !v || (typeof v === 'string' && /^\/(?!\/)/.test(v) && !/[\\\r\n]/.test(v))
                      ? true
                      : 'Use an internal path starting with /.',
                },
              ],
            },
            {
              name: 'hero',
              type: 'group',
              fields: [
                t('eyebrow'),
                t('heading', undefined, { required: true }),
                ta('intro'),
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                  admin: {
                    description:
                      'Use a wide, high-resolution landscape photo (at least 2560 px wide).',
                  },
                },
                t('primaryLabel', 'Main button text'),
                {
                  name: 'primaryHref',
                  type: 'text',
                  validate: (v: unknown) =>
                    !v || (typeof v === 'string' && /^\/(?!\/)/.test(v) && !/[\\\r\n]/.test(v))
                      ? true
                      : 'Use an internal path starting with /.',
                },
                t('secondaryLabel', 'Second button text'),
                {
                  name: 'secondaryHref',
                  type: 'text',
                  validate: (v: unknown) =>
                    !v || (typeof v === 'string' && /^\/(?!\/)/.test(v) && !/[\\\r\n]/.test(v))
                      ? true
                      : 'Use an internal path starting with /.',
                },
                {
                  name: 'proof',
                  label: 'Three short points under the buttons',
                  type: 'array',
                  maxRows: 3,
                  fields: [t('title', undefined, { required: true }), t('text')],
                },
              ],
            },
          ],
        },
        {
          label: 'Discovery',
          fields: [
            {
              name: 'categories',
              label: 'Explore by category',
              type: 'group',
              admin: {
                description:
                  'Tiles are managed in Trips → Trip categories. Categories marked "Show on homepage" appear here.',
              },
              fields: sectionHead(),
            },
            {
              name: 'bestsellers',
              label: 'Best-selling trips',
              type: 'group',
              fields: [
                ...sectionHead(),
                {
                  name: 'items',
                  label: 'Trips to feature',
                  type: 'relationship',
                  relationTo: ['treks', 'tours', 'helicopter-tours'],
                  hasMany: true,
                  admin: {
                    description:
                      'Pick and order up to six trips. Leave empty to use trips labelled "Best seller".',
                  },
                },
              ],
            },
            {
              name: 'experiences',
              label: 'Featured experiences',
              type: 'group',
              fields: [
                ...sectionHead(),
                {
                  name: 'items',
                  label: 'Categories to feature',
                  type: 'relationship',
                  relationTo: 'trip-categories',
                  hasMany: true,
                  admin: { description: 'Leave empty to use categories marked "Featured".' },
                },
              ],
            },
            {
              name: 'luxury',
              label: 'Luxury journeys band',
              type: 'group',
              fields: [
                ...sectionHead(),
                { name: 'image', type: 'upload', relationTo: 'media' },
                t('noteTitle', 'Note on the photo: title'),
                t('noteText', 'Note on the photo: text'),
                {
                  name: 'items',
                  label: 'Trips to show',
                  type: 'relationship',
                  relationTo: ['treks', 'tours', 'helicopter-tours'],
                  hasMany: true,
                },
              ],
            },
          ],
        },
        {
          label: 'Treks, tours & heli',
          fields: [
            {
              name: 'treks',
              type: 'group',
              fields: [
                ...sectionHead(),
                {
                  name: 'items',
                  label: 'Treks to show',
                  type: 'relationship',
                  relationTo: 'treks',
                  hasMany: true,
                  admin: { description: 'Pick and order. Leave empty to show all treks.' },
                },
              ],
            },
            {
              name: 'tours',
              type: 'group',
              fields: [
                ...sectionHead(),
                {
                  name: 'items',
                  label: 'Tours to show',
                  type: 'relationship',
                  relationTo: 'tours',
                  hasMany: true,
                },
              ],
            },
            {
              name: 'heli',
              label: 'Helicopter section',
              type: 'group',
              fields: [
                ...sectionHead(),
                { name: 'image', type: 'upload', relationTo: 'media' },
                {
                  name: 'items',
                  label: 'Helicopter tours to show',
                  type: 'relationship',
                  relationTo: 'helicopter-tours',
                  hasMany: true,
                },
              ],
            },
          ],
        },
        {
          label: 'Destinations & why us',
          fields: [
            {
              name: 'destinations',
              type: 'group',
              admin: {
                description:
                  'Tiles come from Trips → Destinations (those marked "Show on homepage").',
              },
              fields: sectionHead(),
            },
            {
              name: 'trust',
              label: 'Why travel with us',
              type: 'group',
              fields: [
                ...sectionHead(),
                { name: 'image', type: 'upload', relationTo: 'media' },
                t('noteTitle', 'Note on the photo: title'),
                t('noteText', 'Note on the photo: text'),
                {
                  name: 'reasons',
                  type: 'array',
                  maxRows: 4,
                  fields: [t('title', undefined, { required: true }), ta('text')],
                },
              ],
            },
            {
              name: 'story',
              label: 'Green band',
              type: 'group',
              fields: [t('eyebrow'), t('heading'), ta('text'), t('buttonLabel')],
            },
          ],
        },
        {
          label: 'Promise, FAQ & guides',
          fields: [
            {
              name: 'promise',
              type: 'group',
              admin: {
                description:
                  'Shown until genuine traveler reviews are approved. Then the latest review is shown here instead.',
              },
              fields: [t('kicker'), ta('quote'), t('cite')],
            },
            {
              name: 'faq',
              type: 'group',
              fields: [
                t('kicker'),
                t('heading'),
                {
                  name: 'items',
                  label: 'Questions',
                  type: 'relationship',
                  relationTo: 'faqs',
                  hasMany: true,
                },
              ],
            },
            {
              name: 'journal',
              label: 'Travel guide section',
              type: 'group',
              fields: sectionHead(),
            },
            {
              name: 'contact',
              label: 'Closing call to action',
              type: 'group',
              fields: [t('eyebrow'), t('heading'), ta('text'), t('buttonLabel')],
            },
          ],
        },
        {
          label: 'Company & community',
          fields: [
            {
              name: 'about',
              label: 'About the company',
              type: 'group',
              fields: [
                ...sectionHead(),
                { name: 'image', type: 'upload', relationTo: 'media' },
                t('buttonLabel', 'Button text'),
                {
                  name: 'buttonHref',
                  type: 'text',
                  validate: (v: unknown) =>
                    !v || (typeof v === 'string' && /^\/(?!\/)/.test(v) && !/[\\\r\n]/.test(v))
                      ? true
                      : 'Use an internal path starting with /.',
                },
                {
                  name: 'points',
                  type: 'array',
                  maxRows: 4,
                  fields: [t('title', undefined, { required: true }), ta('text')],
                },
              ],
            },
            {
              name: 'testimonials',
              label: 'Traveler reviews',
              type: 'group',
              admin: {
                description:
                  'Reviews come from Content → Traveler reviews. Until genuine reviews are approved, the promise quote is shown instead.',
              },
              fields: sectionHead(),
            },
            {
              name: 'newsletter',
              label: 'Newsletter sign-up',
              type: 'group',
              fields: [t('heading'), ta('text'), t('note'), t('buttonLabel', 'Button text')],
            },
            {
              name: 'partners',
              label: 'Partners & affiliations',
              type: 'group',
              admin: {
                description:
                  'Add only organisations you are genuinely affiliated with. Leave empty to hide this section.',
              },
              fields: [
                ...sectionHead(),
                {
                  name: 'items',
                  type: 'array',
                  fields: [
                    { name: 'name', type: 'text', required: true },
                    { name: 'image', type: 'upload', relationTo: 'media' },
                    {
                      name: 'url',
                      type: 'text',
                      validate: (v: unknown) =>
                        !v || (typeof v === 'string' && /^https:\/\//.test(v))
                          ? true
                          : 'Use a full https:// link.',
                    },
                  ],
                },
              ],
            },
          ],
        },
        { label: 'SEO', fields: [seoFields] },
      ],
    },
  ],
}
