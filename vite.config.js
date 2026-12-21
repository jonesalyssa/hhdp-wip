import { serveLibrary } from './libraryMiddleware.js'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Static page metadata for crawlers that don't run React. These URLs
// still use the same React Router app and hashed Vite assets.
import { pages } from './src/pages.js'

export default defineConfig({
  server: {
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/netlify/library/**'],
    },
  },
  plugins: [
    react(),
    {
      name: 'local-template-library',
      configureServer: serveLibrary,
      configurePreviewServer: serveLibrary,
    },
    {
      name: 'page-metadata',
      enforce: 'post',
      generateBundle(_, bundle) {
        const html = bundle['index.html'].source
        for (const {slug, noindex, title, description, type = "article"} of pages) {
          const page = html
            .replace('</head>', noindex ? '<meta name="robots" content="noindex, nofollow" /></head>' : '</head>')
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
