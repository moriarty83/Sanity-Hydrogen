import {defineField, defineType} from 'sanity'

export const heroType = defineType({
  name: 'hero',
  title: 'Hero',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'copy',
      type: 'text',
    }),
    defineField({
      name: 'cta_text',
      type: 'text',
    }),
    defineField({
      name: 'cta_url',
      type: 'url',
    }),
    defineField({
      name: 'image',
      type: 'image',
    }),
  ],
})
