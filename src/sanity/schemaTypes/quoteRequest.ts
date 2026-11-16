import { defineField, defineType } from 'sanity'

export const quoteRequestType = defineType({
  name: 'quoteRequest',
  title: 'Quote Requests',
  type: 'document',
  fields: [
    defineField({
      name: 'productType',
      title: 'Service Category',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'dimensions',
      title: 'Dimensions',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'paperQuality',
      title: 'Paper Quality',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'paperGsm',
      title: 'Paper GSM (Legacy)',
      type: 'string',
    }),
    defineField({
      name: 'colorSpace',
      title: 'Color Space',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'quantity',
      title: 'Quantity',
      type: 'number',
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'customerName',
      title: 'Customer Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Customer Name (Legacy)',
      type: 'string',
    }),
    defineField({
      name: 'customerEmail',
      title: 'Customer Email',
      type: 'string',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'email',
      title: 'Customer Email (Legacy)',
      type: 'string',
    }),
    defineField({
      name: 'customerPhone',
      title: 'Customer Phone',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'artworkUrl',
      title: 'Artwork URL',
      type: 'url',
    }),
    defineField({
      name: 'status',
      title: 'Lead Status',
      type: 'string',
      options: {
        list: [
          { title: 'New', value: 'New' },
          { title: 'Reviewed', value: 'Reviewed' },
          { title: 'Contacted', value: 'Contacted' },
        ],
      },
      initialValue: 'New',
    }),
    defineField({
      name: 'submittedAt',
      title: 'Submitted At',
      type: 'datetime',
    }),
  ],
})
