import type { GlobalConfig } from 'payload'
import { isAdmin } from '@/access'
import { revalidateEverything } from '@/hooks/revalidate'
import { seoFields } from '@/fields'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings & contact details',
  admin: { group: 'Navigation & Settings' },
  access: { read: () => true, update: isAdmin },
  hooks: { afterChange: [revalidateEverything] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Navigation Menus',
          description:
            'Edit top-level header menus (Nepal, Trekking, Tours, Helicopters, Travel Guide, About Us, Contact), dropdown columns, region tabs, and footer links.',
          fields: [
            {
              name: 'headerNavigation',
              label: 'Header navigation menu',
              type: 'array',
              admin: {
                initCollapsed: true,
                description:
                  'Manage top-level navigation links, hover dropdown columns, and region tabs. Drag rows to reorder, or add/remove items.',
              },
      fields: [
        { name: 'label', type: 'text', required: true },
        {
          name: 'href',
          type: 'text',
          required: true,
          validate: (v: unknown) =>
            typeof v === 'string' && /^\/(?!\/)/.test(v) && !/[\\\r\n]/.test(v)
              ? true
              : 'Use an internal path starting with /.',
        },
        {
          name: 'tagline',
          label: 'Dropdown summary (optional)',
          type: 'text',
        },
        {
          name: 'ctaLabel',
          label: 'Dropdown "view all" link text (optional)',
          type: 'text',
        },
        {
          name: 'sections',
          label: 'Dropdown columns',
          type: 'array',
          fields: [
            { name: 'title', label: 'Column heading', type: 'text', required: true },
            {
              name: 'items',
              label: 'Links',
              type: 'array',
              fields: [
                { name: 'label', type: 'text', required: true },
                {
                  name: 'href',
                  type: 'text',
                  required: true,
                  validate: (v: unknown) =>
                    typeof v === 'string' && /^\/(?!\/)/.test(v) && !/[\\\r\n]/.test(v)
                      ? true
                      : 'Use an internal path starting with /.',
                },
                { name: 'description', label: 'Short subtitle (optional)', type: 'text' },
              ],
            },
          ],
        },
        {
          name: 'tabs',
          label: 'Tabbed mega-menu regions (optional, e.g. for Trekking)',
          type: 'array',
          fields: [
            { name: 'label', type: 'text', required: true },
            {
              name: 'href',
              type: 'text',
              required: true,
              validate: (v: unknown) =>
                typeof v === 'string' && /^\/(?!\/)/.test(v) && !/[\\\r\n]/.test(v)
                  ? true
                  : 'Use an internal path starting with /.',
            },
            {
              name: 'items',
              label: 'Trips in this tab',
              type: 'array',
              fields: [
                { name: 'label', type: 'text', required: true },
                {
                  name: 'href',
                  type: 'text',
                  required: true,
                  validate: (v: unknown) =>
                    typeof v === 'string' && /^\/(?!\/)/.test(v) && !/[\\\r\n]/.test(v)
                      ? true
                      : 'Use an internal path starting with /.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'footerJourneyNavigation',
      label: 'Footer journeys navigation',
      type: 'array',
      admin: { description: 'Leave empty to keep the original links.' },
      fields: [
        { name: 'label', type: 'text', required: true },
        {
          name: 'href',
          type: 'text',
          required: true,
          validate: (v: unknown) =>
            typeof v === 'string' && /^\/(?!\/)/.test(v) && !/[\\\r\n]/.test(v)
              ? true
              : 'Use an internal path starting with /.',
        },
      ],
    },
    {
      name: 'footerNavigation',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        {
          name: 'href',
          type: 'text',
          required: true,
          validate: (v: unknown) =>
            typeof v === 'string' && /^\/(?!\/)/.test(v) && !/[\\\r\n]/.test(v)
              ? true
              : 'Use an internal path starting with /.',
        },
      ],
    },
          ],
        },
        {
          label: 'Branding & Contact',
          fields: [
            { name: 'companyName', type: 'text', required: true, defaultValue: 'The Next Horizon Trails' },
            { name: 'tagline', type: 'text', localized: true },
            {
              name: 'logoSubline',
              label: 'Small line under the text logo',
              type: 'text',
              localized: true,
              defaultValue: 'Travel · Tours · Trekking',
            },
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description:
                  'Your logo (SVG or PNG with a transparent background works best). Leave empty to use the built-in mark.',
              },
            },
            { name: 'footerText', type: 'textarea', localized: true },
    {
      name: 'contact',
      type: 'group',
      fields: [
        {
          name: 'isPlaceholder',
          label: 'These contact details are placeholders',
          type: 'checkbox',
          defaultValue: true,
          admin: {
            description: 'Untick once the real email, phone and address below are filled in.',
          },
        },
        { name: 'email', type: 'email', required: true },
        {
          name: 'phone',
          type: 'text',
          admin: { description: 'Include the country code, e.g. +977 …' },
        },
        {
          name: 'whatsapp',
          label: 'WhatsApp number',
          type: 'text',
          admin: { description: 'Digits only with country code, e.g. 9779800000000' },
        },
        { name: 'address', type: 'textarea', localized: true },
        { name: 'officeHours', type: 'text', localized: true },
        {
          name: 'mapUrl',
          label: 'Google Maps link',
          type: 'text',
          validate: (v: unknown) =>
            !v || (typeof v === 'string' && /^https:\/\//.test(v)) ? true : 'Use an https:// link.',
        },
      ],
    },
    {
      name: 'social',
      label: 'Social links',
      type: 'array',
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: [
            'Facebook',
            'Instagram',
            'YouTube',
            'TikTok',
            'LinkedIn',
            'X',
            'TripAdvisor',
            'Google',
          ].map((v) => ({
            label: v,
            value: v.toLowerCase(),
          })),
        },
        {
          name: 'url',
          type: 'text',
          required: true,
          validate: (v: unknown) =>
            typeof v === 'string' && /^https:\/\//.test(v) ? true : 'Use a full https:// link.',
        },
      ],
    },
    {
      name: 'registration',
      label: 'Licences & memberships',
      type: 'array',
      admin: {
        description:
          'Add only registrations and memberships you hold and can show proof of (e.g. your company registration number). They appear in the footer.',
      },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'detail', type: 'text' },
      ],
    },
    {
      name: 'policyLinks',
      label: 'Footer policy links',
      type: 'relationship',
      relationTo: 'pages',
      hasMany: true,
    },
          ],
        },
        {
          label: 'Badges & Stats',
          fields: [
    {
      name: 'trustBadgesTitle',
      label: 'Homepage trust badges heading',
      type: 'text',
      defaultValue: 'Accreditations, Certifications & Safety Partners',
    },
    {
      name: 'trustBadges',
      label: 'Homepage trust badges',
      type: 'array',
      admin: {
        description: 'Accreditations and safety partner badges shown on the homepage. Leave empty to use defaults.',
      },
      fields: [
        { name: 'abbr', label: 'Short code (e.g. NTB, TAAN)', type: 'text', required: true },
        { name: 'name', label: 'Organisation name', type: 'text', required: true },
        { name: 'role', label: 'Role / registration detail', type: 'text', required: true },
      ],
    },
    {
      name: 'companyStats',
      label: 'Homepage company highlights',
      type: 'array',
      admin: {
        description: 'Five key highlights shown under the Trip Finder on the homepage. Leave empty to use defaults.',
      },
      fields: [
        { name: 'value', label: 'Headline (e.g. Private, Guided)', type: 'text', required: true },
        { name: 'label', label: 'Sub-label', type: 'text', required: true },
        { name: 'detail', label: 'Short description', type: 'textarea', required: true },
      ],
    },
          ],
        },
        {
          label: 'Template & Format',
          fields: [
    {
      name: 'designTemplate',
      label: 'Website template & content format',
      type: 'group',
      admin: {
        description:
          'Switch the overall website visual theme, trip page layout, card density, and itinerary format without editing code.',
      },
      fields: [
        {
          name: 'themePreset',
          dbName: 'tpl_theme',
          label: 'Website visual template',
          type: 'select',
          defaultValue: 'classic-himalayan',
          options: [
            { label: 'Classic Himalayan (Forest Green & Terracotta)', value: 'classic-himalayan' },
            { label: 'Modern Minimal (Clean Slate & Crisp White)', value: 'modern-minimal' },
            { label: 'Alpine Editorial (Deep Navy & Glacier Amber)', value: 'alpine-editorial' },
            { label: 'Warm Sandstone (Earth Umber & Soft Linen)', value: 'warm-sandstone' },
          ],
        },
        {
          name: 'tripLayout',
          dbName: 'tpl_trip_layout',
          label: 'Trip detail page layout',
          type: 'select',
          defaultValue: 'classic-sidebar',
          options: [
            { label: 'Classic Sidebar (2-column with sticky booking box)', value: 'classic-sidebar' },
            { label: 'Editorial Wide (Centered reading column)', value: 'editorial-wide' },
            { label: 'Compact Split (Tighter spacing & condensed grid)', value: 'compact-split' },
          ],
        },
        {
          name: 'itineraryFormat',
          dbName: 'tpl_itin_fmt',
          label: 'Default itinerary format',
          type: 'select',
          defaultValue: 'detailed-accordion',
          options: [
            { label: 'Detailed Accordion (First 2 days open)', value: 'detailed-accordion' },
            { label: 'Detailed All Expanded (All days open)', value: 'detailed-expanded' },
            { label: 'Brief Summary List (Compact table)', value: 'brief-list' },
          ],
        },
        {
          name: 'itineraryPhotoRule',
          dbName: 'tpl_itin_photo',
          label: 'Itinerary day photo display',
          type: 'select',
          defaultValue: 'complete-only',
          options: [
            {
              label: 'Complete Sets Only (Show photos only when ≥75% of days have images)',
              value: 'complete-only',
            },
            { label: 'Show Any Available Day Photos', value: 'all-available' },
            { label: 'Text Only (Hide all itinerary day photos)', value: 'text-only' },
          ],
        },
        {
          name: 'cardDensity',
          dbName: 'tpl_card_density',
          label: 'Trip card format',
          type: 'select',
          defaultValue: 'standard',
          options: [
            { label: 'Standard (Image, summary, badges & meta)', value: 'standard' },
            { label: 'Minimal (Clean image, title, duration & price)', value: 'minimal' },
          ],
        },
      ],
    },
    {
      name: 'tripDetail',
      label: 'Trip detail booking sidebar defaults',
      type: 'group',
      fields: [
        {
          name: 'bookingRibbon',
          label: 'Booking box corner ribbon text',
          type: 'text',
          defaultValue: 'Private & Group',
        },
        {
          name: 'priceSubline',
          label: 'Price header label',
          type: 'text',
          defaultValue: 'All Inclusive',
        },
        {
          name: 'primaryCtaLabel',
          label: 'Primary button text',
          type: 'text',
          defaultValue: 'Check Availability',
        },
        {
          name: 'secondaryCtaLabel',
          label: 'Secondary button text',
          type: 'text',
          defaultValue: 'Make An Inquiry',
        },
        {
          name: 'customizeLabel',
          label: 'Customize link text',
          type: 'text',
          defaultValue: 'Customize Trip',
        },
        {
          name: 'downloadLabel',
          label: 'Download/print link text',
          type: 'text',
          defaultValue: 'Download PDF',
        },
        {
          name: 'bookingTrustPoints',
          label: 'Booking box trust checklist',
          type: 'array',
          maxRows: 4,
          admin: { description: 'Leave empty to show defaults (Instant Inquiry Reply, Secure Booking, No Hidden Costs).' },
          fields: [{ name: 'text', type: 'text', required: true }],
        },
      ],
    },
          ],
        },
        {
          label: 'SEO & Meta',
          fields: [
            {
              name: 'pageSeo',
              label: 'Listing & contact page SEO',
              type: 'array',
              validate: (rows: unknown) =>
                !Array.isArray(rows) || new Set(rows.map((r) => r.path)).size === rows.length
                  ? true
                  : 'Choose each page only once.',
              fields: [
                {
                  name: 'path',
                  type: 'select',
                  required: true,
                  options: [
                    '/contact',
                    '/nepal-treks',
                    '/tours',
                    '/helicopter-tours',
                    '/travel-guide',
                    '/find-a-trip',
                    '/photo-credits',
                  ],
                },
                seoFields,
              ],
            },
            {
              name: 'defaultSeo',
              label: 'Default search & sharing settings',
              type: 'group',
              fields: [
                {
                  name: 'title',
                  label: 'Default website title',
                  type: 'text',
                  localized: true,
                  admin: {
                    description:
                      'Shown in browser tabs and search results for the homepage/default pages.',
                  },
                },
                { name: 'description', type: 'textarea', localized: true, maxLength: 170 },
                { name: 'image', type: 'upload', relationTo: 'media' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
