import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Notes',
  description: 'Class XI & XII Physics, Chemistry, and Maths Notes',
  base: '/netlify-notes/',
  ignoreDeadLinks: true,

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Physics', link: '/physics/' },
      { text: 'Chemistry', link: '/chemistry/' },
      { text: 'Maths', link: '/maths/' }
    ],

    sidebar: {
      '/physics/': [
        {
          text: 'Physics',
          items: [
            { text: 'Overview (Class XI / XII)', link: '/physics/' },
            {
              text: 'Class XI',
              collapsed: false,
              items: [
                { text: 'Chapters', link: '/physics/class-11/' },
                { text: 'Work, Energy & Power', link: '/physics/class-11/work-energy-power' }
              ]
            },
            {
              text: 'Class XII',
              collapsed: true,
              items: [
                { text: 'Chapters', link: '/physics/class-12/' }
              ]
            }
          ]
        }
      ],
      '/chemistry/': [
        {
          text: 'Chemistry',
          items: [
            { text: 'Overview (Class XI / XII)', link: '/chemistry/' },
            { text: 'Class XI', link: '/chemistry/class-11/' },
            { text: 'Class XII', link: '/chemistry/class-12/' }
          ]
        }
      ],
      '/maths/': [
        {
          text: 'Maths',
          items: [
            { text: 'Overview (Class XI / XII)', link: '/maths/' },
            { text: 'Class XI', link: '/maths/class-11/' },
            { text: 'Class XII', link: '/maths/class-12/' }
          ]
        }
      ]
    },

    outline: [2, 3],
    search: { provider: 'local' }
  }
})
