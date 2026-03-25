import {defineField, defineType} from 'sanity'

export const logoScroller = defineType({
  name: 'logo_scroller',
  title: 'Logo Scroller',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Scroller Name',
      type: 'string',
      description: 'Internal name for this logo scroller.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heading',
      type: 'string',
    }),
    defineField({
      name: 'subheading',
      type: 'string',
    }),
    defineField({
      name: 'showLogoTitles',
      title: 'Show Logo Titles',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'logos',
      title: 'Logos',
      type: 'array',
      of: [
        defineField({
          name: 'logo',
          title: 'Logo',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'image',
              type: 'image',
              options: {hotspot: true},
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
})
