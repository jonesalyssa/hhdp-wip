# Subscriber library

/resources displays the eight entries in src/Resources/resourcesData.js.
Their WebP previews are public under public/resources/previews/<slug>/.

/resources/downloads serves a noindex sign-in page. Its gallery starts with
the same eight templates, followed by netlify/library/catalog.js. Place each
private template's WebP files in netlify/library/<slug>/, never in public/.
Use the filenames cover.webp, preview-2.webp and preview-3.webp.

## Local links

Edit netlify/library/links.local.json in VS Code. Replace only the example.com
values with Canva template links, save and refresh the unlocked library.
This ignored file is only for local Vite testing. Keep production links in Netlify.

## Configuration

- Use the repository root (HHDPWeb) as the Netlify base directory and dist as the publish directory.
  npm run build packages catalogued private WebPs into the generated Netlify
  function outside dist. Keep netlify/library/generated out of Git.
- Set RESOURCE_PASSWORD in the function runtime to a long random shared
  password. It stays valid until changed. A signed HttpOnly cookie maintains
  access for 24 hours. Rotation invalidates outstanding cookies.
- Set FREE_CANVA_LINKS in the function runtime to a JSON object mapping IDs or exact
  template names to customer template URLs. Only listed links are enabled.
  Keep author links private. Redeploy after changing function variables.
- The Microsoft Forms signup URL in Resources.jsx can be overridden with VITE_NEWSLETTER_URL. Configure the newsletter provider to send confirmed
  subscribers the password and /resources/downloads in their welcome email.
  The website does not send email or verify subscription status.
- Run node --test tests/library.test.mjs from HHDPWeb. Both npm run dev and npm run preview
  serve the library function on localhost using the ignored .env file. Configure login rate limiting before
  launch. Anyone who receives the shared password can use it.
