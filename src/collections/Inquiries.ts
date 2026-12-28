import type { CollectionConfig } from 'payload'
import { isAdmin, isLoggedIn } from '@/access'

/** Trip inquiries sent from the website. Created only by the server-side form handler. */
export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  labels: { singular: 'Inquiry', plural: 'Inquiries' },
  admin: {
    group: 'Contact & Enquiries',
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'tripInterest', 'startDate', 'status', 'createdAt'],
    description:
      'Messages from the website inquiry form. Newest first. Update the status as you reply.',
    listSearchableFields: ['name', 'email', 'tripInterest', 'country'],
    components: { beforeListTable: ['/components/admin/ExportInquiries#ExportInquiries'] },
  },
  defaultSort: '-createdAt',
  access: {
    create: () => false, // Only the website form (server-side) can create inquiries.
    read: isLoggedIn,
    update: isLoggedIn,
    delete: isAdmin,
  },
  timestamps: true,
  endpoints: [
    {
      path: '/export-selected',
      method: 'post',
      handler: async (req) => {
        if (!req.user) return Response.json({ error: 'Sign in required.' }, { status: 401 })
        const body = (await req.json?.().catch(() => null)) as { ids?: unknown } | null
        if (
          !Array.isArray(body?.ids) ||
          !body.ids.length ||
          body.ids.length > 500 ||
          body.ids.some((id) => !Number.isInteger(Number(id)) || Number(id) <= 0)
        )
          return Response.json({ error: 'Select between 1 and 500 records.' }, { status: 400 })
        const records = await req.payload.find({
          collection: 'inquiries',
          where: { id: { in: body.ids.map(Number) } },
          limit: 500,
          depth: 0,
          overrideAccess: false,
          req,
        })
        const columns = [
          'id',
          'name',
          'email',
          'country',
          'tripInterest',
          'startDate',
          'endDate',
          'groupSize',
          'message',
          'status',
          'internalNotes',
          'createdAt',
        ] as const
        const cell = (value: unknown) => {
          let text = String(value ?? '')
          if (/^[\s]*[=+@\-\t\r]/.test(text)) text = `'${text}`
          return `"${text.replace(/"/g, '""')}"`
        }
        const csv = [
          columns.join(','),
          ...records.docs.map((record) => columns.map((key) => cell(record[key])).join(',')),
        ].join('\r\n')
        return new Response(`\uFEFF${csv}`, {
          headers: {
            'Content-Type': 'text/csv; charset=utf-8',
            'Content-Disposition': 'attachment; filename="enquiries.csv"',
            'Cache-Control': 'no-store',
          },
        })
      },
    },
  ],
  fields: [
    { name: 'phone', type: 'text', maxLength: 50 },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'Pending (New)', value: 'new' },
        { label: 'Contacted', value: 'replied' },
        { label: 'Completed / Confirmed', value: 'booked' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'internalNotes', type: 'textarea', admin: { position: 'sidebar' } },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'email', type: 'email', required: true, admin: { width: '50%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'country', type: 'text', admin: { width: '50%' } },
        { name: 'tripInterest', label: 'Preferred trip', type: 'text', admin: { width: '50%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'startDate',
          label: 'Preferred start',
          type: 'date',
          admin: { width: '33%', date: { pickerAppearance: 'dayOnly' } },
        },
        {
          name: 'endDate',
          label: 'Preferred end',
          type: 'date',
          admin: { width: '33%', date: { pickerAppearance: 'dayOnly' } },
        },
        { name: 'flexibleDates', type: 'checkbox', admin: { width: '33%' } },
      ],
    },
    { name: 'groupSize', type: 'number', min: 1, max: 100 },
    { name: 'message', type: 'textarea' },
    { name: 'sourcePage', type: 'text', admin: { readOnly: true } },
    { name: 'privacyConsent', type: 'checkbox', admin: { readOnly: true } },
  ],
}
