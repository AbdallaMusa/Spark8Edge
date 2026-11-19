# Editorial design direction

The site helps a learner, a project buyer or a potential partner decide what to do next. All three paths belong above the homepage photo on mobile. Keep the established navy `#13243e`, gold `#efba58` and warm paper `#fffefa`. The homepage uses a bold typographic opening and a simple path index; only steps in an actual process are numbered. Each interior page has a different lead element: a training fact sheet, an example project brief, a partner invitation, a text-only About statement, or a guide with a contents list.

Use existing layout patterns from Axioma and Berg Studio as references for hierarchy and rhythm, not for their typography, imagery, code or claims. Preserve the central-8 wordmark reveal, the reduced-motion fallback, and the direct phone and WhatsApp paths. Keep examples labelled. Do not invent dates, programme modules, partners, client work, or testimonials. Use only permissioned or properly sourced imagery, and do not depict bookable services or offer details without confirmation.

## Images and privacy

The public assets are first-party files. Keep original photos outside the repository and the deploy; use only approved derivatives. The curatorial credit and descriptive alt text are page content, not embedded image metadata. Do not remove credits where a license requires them.

`npm test` checks every public PNG, JPEG, WebP and ICO for metadata-bearing blocks, including embedded PNG icon frames. Keep only the coding structures required to display the image. Convert to sRGB before dropping an embedded colour profile. Verify the bytes of the deployed assets before release where possible. Our check does not remove files from Git history, previous deployments, other websites or downstream caches.
