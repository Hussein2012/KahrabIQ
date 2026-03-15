import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'siteConfig',
  title: 'Site Configuration',
  type: 'document',
  fields: [
    defineField({ name: 'siteNameAr', title: 'Site Name (Arabic)', type: 'string' }),
    defineField({ name: 'siteNameEn', title: 'Site Name (English)', type: 'string' }),
    defineField({ name: 'logo', title: 'Logo', type: 'image' }),
    defineField({ name: 'taglineAr', title: 'Tagline (Arabic)', type: 'string' }),
    defineField({ name: 'taglineEn', title: 'Tagline (English)', type: 'string' }),
    defineField({ name: 'phone', title: 'Phone Number', type: 'string' }),
    defineField({ name: 'addressAr', title: 'Address (Arabic)', type: 'text' }),
    defineField({ name: 'addressEn', title: 'Address (English)', type: 'text' }),
    defineField({ name: 'instagram', title: 'Instagram URL', type: 'url' }),
    defineField({ name: 'facebook', title: 'Facebook URL', type: 'url' }),
    defineField({ name: 'googleMapsLink', title: 'Google Maps Link', type: 'url' }),
    defineField({
      name: 'openingHours',
      title: 'Working Hours',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'dayAr', title: 'Day (Arabic)', type: 'string' },
            { name: 'dayEn', title: 'Day (English)', type: 'string' },
            { name: 'hours', title: 'Hours', type: 'string' },
          ],
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Site Configuration' };
    },
  },
});
