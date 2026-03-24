import {defineField, defineType} from 'sanity'

export const heroCarousel = defineType({
  name: 'hero_carousel',
  title: 'Hero Carousel',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Carousel Name',
      type: 'string',
      description: 'Internal name for this carousel (e.g., "Homepage Hero")',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slides',
      title: 'Slides',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{type: 'hero'}],
        },
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
})
