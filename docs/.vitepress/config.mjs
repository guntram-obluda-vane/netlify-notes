import { defineConfig } from 'vitepress'

function makeSubjectSidebar(subject, slug) {
  return [
    {
      text: `${subject} — Class XI`,
      collapsed: false,
      items: [
        { text: 'Overview', link: `/${slug}/class-11/` },
        { text: 'School Level Notes + Derivations', link: `/${slug}/class-11/school-notes/` },
        { text: 'Derivations', link: `/${slug}/class-11/derivations/` },
        { text: 'NCERT Solutions', link: `/${slug}/class-11/ncert-solutions/` },
        { text: 'JEE Main Notes', link: `/${slug}/class-11/jee-main-notes/` },
        { text: 'JEE Main Questions', link: `/${slug}/class-11/jee-main-questions/` }
      ]
    },
    {
      text: `${subject} — Class XII`,
      collapsed: true,
      items: [
        { text: 'Overview', link: `/${slug}/class-12/` },
        { text: 'School Level Notes + Derivations', link: `/${slug}/class-12/school-notes/` },
        { text: 'Derivations', link: `/${slug}/class-12/derivations/` },
        { text: 'NCERT Solutions', link: `/${slug}/class-12/ncert-solutions/` },
        { text: 'JEE Main Notes', link: `/${slug}/class-12/jee-main-notes/` },
        { text: 'JEE Main Questions', link: `/${slug}/class-12/jee-main-questions/` }
      ]
    }
  ]
}

export default defineConfig({
  base: '/YOUR-REPO-NAME/', // <-- replace with your exact repo name (keep both slashes)
  title: 'PCM Notes',
  description: 'Class XI & XII notes, derivations, NCERT solutions, and JEE Main material.',
  markdown: {
    math: true // Built-in KaTeX math rendering
  },
  themeConfig: {
    search: { provider: 'local' },
    nav: [
      { text: 'Physics', link: '/physics/' },
      { text: 'Chemistry', link: '/chemistry/' },
      { text: 'Maths', link: '/maths/' }
    ],
    sidebar: {
      '/physics/': makeSubjectSidebar('Physics', 'physics'),
      '/chemistry/': makeSubjectSidebar('Chemistry', 'chemistry'),
      '/maths/': makeSubjectSidebar('Maths', 'maths')
    },
    outline: {
      level: [2, 3],
      label: 'On this page'
    }
  }
})
