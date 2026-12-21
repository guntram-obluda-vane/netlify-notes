import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/netlify-notes/',
  title: ' ',
  markdown: {
    math: true
  },
  themeConfig: {
    siteTitle: false,
    nav: [],
    outline: false,
    search: false,
    sidebar: [
      { text: '1. school level notes + derivations', link: '/#school-level-notes-derivations' },
      { text: '2. short notes', link: '/#short-notes' },
      { text: '3. derivations one shot', link: '/#derivations-one-shot' },
      { text: '4. ncert solutions', link: '/#ncert-solutions' },
      { text: '5. jee mains notes', link: '/#jee-mains-notes' },
      { text: '6. jee mains questions', link: '/#jee-mains-questions' }
    ]
  }
})
