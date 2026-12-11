# RustWTM website

The English product website for [RustWTM](https://rustwtm.com), built with Next.js and TypeScript and exported to static files for GitHub Pages.

## Local development

Use Node **26.13.0** and npm **12.2.2**, matching `.nvmrc`, `package.json` and CI.

```sh
npm ci
npm run dev
```

For a production preview:

```sh
npm run typecheck
npm run build
npm run check
npm run check:release-transition
npm run preview
```

Open `http://localhost:4173`. The preview serves `out/`, including a real 404 response for unknown routes. There is no server runtime in production.

## Where things live

- `config/product.json`: the domain, active product repository, future repository and website repository. Product URLs are derived from this file.
- `src/data/release.json`: the verified product snapshot: stable release assets, published release notes, source changelog and a content hash. The updater uses the immutable product repository ID, bounded GitHub API reads, atomic replacement and a last-good cache. `--strict` is used by automation; ordinary local builds retain a verified cache during API outages.
- `src/data/release.json.presentation`: the exact-release gallery, hero image, dimensions and per-image hashes. `src/data/gallery.ts` defines its UI contract.
- `src/lib/release-highlights.ts`: expandable homepage highlights from the published release notes. Each item retains the full selected bullet.
- `public/brand/`: original vector icon plus outlined light/dark wordmarks. Original icon geometry is preserved.
- `public/screenshots/`: optimized, full-aspect WebP product captures. Illustrative fixture data is identified on the page.
- `public/fonts/`: self-hosted variable Latin fonts and their licenses. Only Space Grotesk and JetBrains Mono are loaded. `--font-quicksand` is defined as a reserved design token, without adding another font download.
- `src/app/globals.css`: central theme, resource-color, layout and motion tokens. `src/app/home.css` styles the homepage preview, gallery and release highlights.
- `docs/RESEARCH.md`: product sources, design references, version verification and content limits.
- `docs/VALIDATION.md`: observed checks and live publication evidence.

## Update product links after a repository move

The product repository is [`RustWTM/RustWTM`](https://github.com/RustWTM/RustWTM). The verified snapshot owns the current stable version, download packages, release notes and exact-version gallery; inspect `src/data/release.json` or the public `/updates.json` receipt for its current identity.

The immutable `repositoryId` in `config/product.json` follows owner/name transfers of the same product automatically. To select an entirely different product, explicitly update both its ID and fallback repository name. Product links derive from the verified snapshot. `targetRepository` is historical information only.

## Automatic release presentation

Every future product release renders its own interface in the product's Windows CI and publishes `rustwtm-website-media.zip` with a SHA-256 sidecar. The website updater validates the official tag commit, archive digest, each image hash and bounded manifest before importing content-addressed WebP files. All visible screenshots, the hero, their version captions and the gallery entries come from the same atomic product snapshot. Homepage highlights follow the stable release's notes automatically; unreleased entries are excluded.

The required media contract begins at v0.30.0. An incomplete or mismatched package stops automatic publication and preserves the last complete website. No visitor telemetry is captured; the actual application renderer uses fixture data. See [automatic updates](docs/AUTOMATIC_UPDATES.md) for the producer and consumer contract.

The changelog's development section also includes prepared version entries newer than the latest stable release, even when the source's `Unreleased` heading is empty. These notes leave development when that stable release is published. Homepage highlights, download links and screenshots continue to follow the published release.

`npm run check:release-transition` rehearses the next minor release in an isolated local Git repository. It changes every image, supplies explicit test notes, runs the real updater and two production builds, and verifies the exported page and every image over HTTP. Missing, old-version, wrong-commit and corrupted packages must preserve the complete previous release. Publication retries and no-change checks are also exercised. CI runs this gate before uploading the Pages artifact. Test notes and watermarked images never enter the real snapshot or public release assets. Evidence is retained under `.temp_files/release-rehearsal-*/`; see [the release rehearsal report](docs/RELEASE_REHEARSAL.md) for the verification boundary.

## Publication

The product repository's **Update product website** workflow starts a site check directly after successful release publication, stable release-note edits and changelog pushes. The site's `Build and deploy GitHub Pages` workflow also accepts pushes to `main`, manual/legacy dispatch and a scheduled recovery check. It commits changed product data, builds that exact snapshot offline and deploys only after checks pass. Unchanged content checks skip installation, build and deployment. Pull requests build and check without publication. See [automatic updates](docs/AUTOMATIC_UPDATES.md) and [event-driven updates](docs/EVENT_UPDATES.md) for the active flow, scoped GitHub App and failure behavior.

The workflow uses a clean lockfile installation, type checking, static export, integration checks, a Pages artifact and a separate deployment job. Actions are pinned to verified release SHAs. Enable **GitHub Actions** as the Pages source, set the custom domain to **rustwtm.com**, and enable HTTPS once the certificate is available.

`public/CNAME` and `public/.nojekyll` are copied to the export root. All routes have trailing slashes and their own `index.html`; canonical and asset URLs use the custom-domain root. No repository-name base path is needed.

DNS for the apex must resolve to GitHub Pages. Preserve unrelated DNS records. The website workflow does not edit DNS.

## Interaction and accessibility

Theme selection offers Light, Dark and System, uses native radio-button keyboard behavior and persists locally. A pre-paint initialization script prevents an incorrect-theme flash. The mouse button independently stops the background rendering loop and removes pointer listeners. Reduced motion starts with effects disabled. Diagram animation pauses outside its viewport; background animation stops in hidden tabs.

The resource field uses bounded, resource-colored paths, magnetic pointer response and short-lived click waves. `src/lib/motion.ts` owns the frame loop and geometry; deterministic tests cover cancellation, stale callbacks, visibility, throttling and bounded field sizes. The footer includes the animated Oxog studio signature, controlled by the same motion preference and viewport observer. Mobile navigation and Appearance are mutually exclusive and support Escape.

The hero starts on the release preview and offers additional workspaces when available. The gallery uses a vertical tab list on desktop and a native picker on smaller screens. Both layouts include previous and next buttons. Tabs support arrow keys, Home and End. The native screenshot dialog supports actual size, fit to view, Escape and focus restoration. Code copying reports success or offers selected text if clipboard access is unavailable. The site contains no analytics, accounts or computer monitoring.

## Licensing

Website presentation copyright: oxog.net. The source license and attribution of the original MIT-licensed RustWTM product icon and screenshots are retained. Fonts: SIL Open Font License, included beside each font.

`public/og.png` is the current 1200×630 social image, rendered from the outlined vector source `public/brand/og.svg`. All page sharing metadata references it; the earlier `opengraph.png` file remains available for existing links.
