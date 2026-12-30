import type { GlobalConfig } from 'payload'
import { isLoggedIn } from '@/access'
import { revalidatePaths } from '@/hooks/revalidate'
import { seoFields } from '@/fields'

export const AboutPage: GlobalConfig = {
  slug: 'about-page',
  label: 'About Us page',
  admin: { group: 'About Us & Pages' },
  access: { read: () => true, update: isLoggedIn },
  versions: { drafts: true },
  hooks: {
    afterChange: [
      revalidatePaths([
        '/about',
        '/about/our-team',
        '/about/our-team/[member]',
        '/about/alerts',
        '/about/how-to-book',
        '/about/sustainable-tourism',
        '/about/legal-documents',
        '/about/risk-free-booking',
        '/about/reviews',
        '/about/why-nht',
      ]),
    ],
  },
  fields: [
    { name: 'heading', type: 'text', required: true, localized: true },
    { name: 'intro', type: 'textarea', localized: true },
    { name: 'mission', type: 'textarea', localized: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'story',
      type: 'richText',
      localized: true,
      admin: {
        description:
          'Your real company story. Do not add history, awards or partnerships you cannot verify.',
      },
    },
    {
      name: 'values',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true, localized: true },
        {
          name: 'text',
          type: 'textarea',
          required: true,
          localized: true,
          admin: { description: 'Tip: Wrap words in **text** to make them bold.' },
        },
      ],
    },
    {
      name: 'coFounders',
      label: 'Founder & Co-Founders (Our Team page)',
      type: 'array',
      labels: { singular: 'Leader', plural: 'Founder & Co-Founders' },
      admin: {
        description:
          'Tip: Set Role to "Founder" to display in the Founder section; all other roles display under Co-Founders. Each member automatically gets a full profile page at /about/our-team/<name>.',
      },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'role', type: 'text', defaultValue: 'Co-Founder', localized: true },
        {
          name: 'bio',
          type: 'textarea',
          required: true,
          localized: true,
          admin: { description: 'Tip: Wrap words in **text** to make them bold.' },
        },
        { name: 'photo', type: 'upload', relationTo: 'media' },
        {
          name: 'photoUrl',
          label: 'Fallback photo path (if no media upload)',
          type: 'text',
        },
      ],
    },
    {
      name: 'guides',
      label: 'Guides & Crew (Our Team page)',
      type: 'array',
      labels: { singular: 'Guide / Role', plural: 'Guides & Crew' },
      fields: [
        { name: 'title', type: 'text', required: true, localized: true },
        { name: 'subtitle', type: 'text', localized: true },
        {
          name: 'text',
          type: 'textarea',
          required: true,
          localized: true,
          admin: { description: 'Tip: Wrap words in **text** to make them bold.' },
        },
        { name: 'photo', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'plannersNote',
      label: 'Kathmandu Trip Planners note (Our Team page)',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'team',
      type: 'array',
      labels: { singular: 'Team member', plural: 'Team' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'role', type: 'text', localized: true },
        { name: 'bio', type: 'textarea', localized: true },
        { name: 'photo', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'subpages',
      label: 'About Us sub-pages (Alerts, How to Book, Sustainable Tourism, etc.)',
      type: 'array',
      labels: { singular: 'Sub-page', plural: 'Sub-pages' },
      fields: [
        { name: 'slug', type: 'text', required: true },
        { name: 'title', type: 'text', required: true, localized: true },
        { name: 'eyebrow', type: 'text', localized: true },
        { name: 'intro', type: 'textarea', localized: true },
        {
          name: 'sections',
          type: 'array',
          fields: [
            { name: 'heading', type: 'text', required: true, localized: true },
            {
              name: 'body',
              type: 'array',
              fields: [{ name: 'paragraph', type: 'textarea', required: true, localized: true }],
            },
            {
              name: 'bullets',
              type: 'array',
              fields: [{ name: 'text', type: 'text', required: true, localized: true }],
            },
            {
              name: 'cards',
              type: 'array',
              fields: [
                { name: 'title', type: 'text', required: true, localized: true },
                { name: 'subtitle', type: 'text', localized: true },
                {
          name: 'text',
          type: 'textarea',
          required: true,
          localized: true,
          admin: { description: 'Tip: Wrap words in **text** to make them bold.' },
        },
              ],
            },
          ],
        },
      ],
    },
    seoFields,
  ],
}
