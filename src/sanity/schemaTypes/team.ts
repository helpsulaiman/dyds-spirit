import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'team',
    title: 'Team Member',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Name',
            type: 'string',
        }),
        defineField({
            name: 'role',
            title: 'Role',
            type: 'string',
        }),
        defineField({
            name: 'bio',
            title: 'Bio',
            type: 'text',
        }),
        defineField({
            name: 'image',
            title: 'Image',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'socials',
            title: 'Social Links',
            type: 'object',
            fields: [
                { name: 'github', type: 'url', title: 'GitHub' },
                { name: 'linkedin', type: 'url', title: 'LinkedIn' },
                { name: 'instagram', type: 'url', title: 'Instagram' },
                { name: 'twitter', type: 'url', title: 'Twitter' },
                { name: 'youtube', type: 'url', title: 'YouTube' },
            ]
        })
    ],
})
