import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Static page metadata for crawlers that don't run React. These URLs
// still use the same React Router app and hashed Vite assets.
const pages = [
  {
    slug: 'engagements',
    type: 'website',
    title: 'Build Your Engagement',
    description: 'Explore focused projects, creative partnerships and strategic communications support. Tell us about your priorities.',
  },
  {
    slug: 'what-the-dead-can-teach-us',
    title: 'What the Dead Can Teach Us About Land Management',
    description: 'Alyssa Jones explores the connections between historic cemeteries, conservation and land management in America.',
  },
  {
    slug: 'reclamation-reuse-resurrection',
    title: 'Reclamation, Reuse, and the Resurrection of American Landscapes',
    description: 'Alyssa Jones traces how mining, hydropower and reclamation shaped the landscapes of Southwest Virginia.',
  },
]

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'page-metadata',
      enforce: 'post',
      generateBundle(_, bundle) {
        const html = bundle['index.html'].source
        for (const {slug, title, description, type = "article"} of pages) {
          const page = html
            .replaceAll('https://hillhavendigital.com/"', `https://hillhavendigital.com/${slug}"`)
            .replace('property="og:type" content="website"', `property="og:type" content="${type}"`)
            .replace(/<title>.*?<\/title>/, `<title>${title} | Hill &amp; Haven</title>`)
            .replace(/((?:og|twitter):title"\s+content=")[^"]+/g, '$1' + title)
            .replace(/(description"\s+content=")[^"]+/g, '$1' + description)
          this.emitFile({type: 'asset', fileName: `${slug}/index.html`, source: page})
        }
      },
    },
  ],
})
