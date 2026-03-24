import {defineField, defineType} from 'sanity'

const bannerSideFields = [
  defineField({
    name: 'media',
    title: 'Media',
    type: 'array',
    of: [
      {
        type: 'image',
        options: {hotspot: true},
      },
      {
        type: 'file',
        options: {accept: 'video/*'},
      },
    ],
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
    name: 'text',
    type: 'text',
  }),
]

export const twoUpBanner = defineType({
  name: 'two_up_banner',
  title: 'Two Up Banner',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Banner Name',
      type: 'string',
      description: 'Internal name for this two-up banner.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'left',
      title: 'Left Side',
      type: 'object',
      fields: bannerSideFields,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'right',
      title: 'Right Side',
      type: 'object',
      fields: bannerSideFields,
      validation: (rule) => rule.required(),
    }),
  ],
})
