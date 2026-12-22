# Fuyera website

Company website for [Fuyera Intelligence](https://fuyera.com): solutions, AI and custom development, and links to the hardware store. It is maintained in the original `Fuyera/website` repository.

## Local development

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Vite development mode renders pages in the browser. Use the static build to review the actual deliverable:

```sh
npm run build
npm run lint
npm test
npm run preview
```

Open http://127.0.0.1:4173. The preview server binds only to the local machine. Both the default build and local server prevent search indexing.

## Static output and production

React renders every route to HTML at build time, then hydrates navigation, illustrative product interactions and email-copy controls. Pages have their own metadata, canonical URLs and social preview image. The release includes `dist/` and the request handler configured in `wrangler.toml`. Hosting the directory alone loses the initial selection on shared links.

```sh
npm run build:production
npm test
```

This creates an indexable build locally. The production checks reject preview URLs, unexpected store settings and inconsistent indexing directives, canonical URLs or sitemap entries. The existing Cloudflare Workers Builds pipeline also selects production when its injected `WORKERS_CI=1` and `WORKERS_CI_BRANCH=main` values are both present. Local builds and other branches default to `noindex`. An explicit `SITE_ENV` takes precedence; use `SITE_ENV=preview` to force a preview or `npm run build:production` for a manual production build.

The existing Cloudflare Worker name is preserved in `wrangler.toml`. The Worker selects prerendered HTML for home and contact links in each language and blocks direct access to `/_selections/`. Other pages use normal asset routing with extensionless URLs, no trailing slashes and a custom 404. Use `wrangler dev --local` after a build to check the asset binding locally. Confirm the current domain, deployment project, build command, active version and rollback target before publishing. Local preview tests do not validate Cloudflare’s live configuration.

For review after a production-build check, run `npm run build` again to restore the preview indexing policy. The local preview server always adds `X-Robots-Tag: noindex, nofollow`, even when serving a production build.

## Structure

- `src/content.ts`: public facts, links, route metadata and service descriptions.
- `src/pages/`: sixteen public pages plus 404, in three languages (51 HTML files).
- `src/i18n.ts` and `src/locales/zh.json`: locale routing and reviewed Simplified/Traditional Chinese copy.
- `src/enquiry-topics.ts`, `src/enquiry-drafts.ts` and `src/email.ts` define project choices, email templates, mail links and text for copying a full draft or individual fields.
- `src/solutions.ts`: solution, AI work and getting-started copy.
- `src/components/site/`: navigation, footer, home carousel, system illustration and shared sections.
- `src/index.css`: responsive design and reduced-motion rules.
- `scripts/build.mjs` and `scripts/production-checks.mjs` generate and validate static HTML, metadata, structured data, the sitemap and indexing policy.
- `public/downloads/pump-outage.csv` and the corresponding Chinese downloads provide blank worksheets for the proposed test. The observation and evidence columns are intentionally empty.
- `scripts/social-copy.mjs`: captions shared by the social image generator and HTML metadata. After changing them, regenerate the images with `scripts/social-cards.mjs` as described in `ASSET_SOURCES.md`.
- `scripts/selection.mjs` chooses the same private HTML view for `scripts/worker.mjs` and the loopback server in `scripts/preview.mjs`.
- `tests/enquiry.browser.mjs`: optional Chromium checks for drafts, delayed touch interaction, script loading failures, static product examples, manual copy and language changes. With Playwright and its Chromium browser available, run `node --test tests/enquiry.browser.mjs` after building. The tests use only the local preview and never send email.
- `tests/site.test.mjs`: static content, internal links, routing and indexing checks.
- `ASSET_SOURCES.md`: product image provenance and font licences.

The website uses email links and copy controls for the address and email draft. It has no contact submission backend, account system, payment integration or marketing analytics. Product services and subdomains are separate systems.

## Store

The hardware store at `store.fuyera.com` is a separate system with its own repository, orders and payments. This site links to it from the navigation, homepage and footer (`site.store`, `storeLines` in `src/content.ts`). The catalogue is in preview and does not take orders. Recheck this status before changing sales copy. For local review, set `VITE_STORE_URL=http://127.0.0.1:8140` when building.

## Solutions and software

`/solutions` covers ambulance disinfection management, connected equipment, and emergency mission and call records. Each entry states its current stage. The equipment detail at `/solutions/connected-equipment` uses a fictional pump reading to illustrate an acceptance check. The example at `/services#alarm-review` shows the source records and the proposed review. `/products` lists the two published apps, laofu canvas and Anchor. Interface illustrations use fictional data and controller images are product renders; both are labelled on the page. Older product addresses remain available.

## Content maintenance

English is the default at the existing URLs. Traditional Chinese uses `/zh-hant` and Simplified Chinese uses `/zh-hans`; the same product and service paths follow each prefix. The header language picker uses native links that retain the current page, query and anchor, including when copied or opened in a new tab. Internal navigation keeps the selected language. No automatic browser-language redirect, language cookie or storage is used.

The initial HTML for a shared link already contains the selected home example (`?example=hardware`, for instance) or enquiry (`?topic=firmware`). The mail link and native preview work before scripts load. Once interactive, visitors can change topics and copy the full email, address, subject or message. Failed copies fall back to selected text. Use `firmware` for work on existing hardware, `hardware-engineering` for board or enclosure changes, `alarm-review` for alarm summaries and `ai-integration` for system integration. Unknown topics fall back to the general enquiry. Language links retain the selection. The canonical URLs and sitemap cover only the base pages.

Hardware and BOM enquiries use `site.salesEmail` while the catalogue is in preview. The catalogue remains browsable. Keep enquiry links on the website until the store's form destination and status are verified.

Both Chinese editions render directly to static HTML, with translated titles/descriptions, their own canonical URLs, reciprocal `hreflang` links and sitemap entries. Product names, technical identifiers and original screenshot text may remain in English. Language selection applies to this website; external product sites and stores retain their own language settings.

Translate new public copy in `src/locales/zh.json`, whose values are `[Simplified Chinese, Traditional Chinese]`. Use `t(...)` for visible text and accessible labels, and `localHref(...)` for internal navigation. Keep product status and capability boundaries consistent across languages. The test suite checks rendered translation coverage as well as links, metadata and indexing policies.

Add products only after checking ownership, public features, availability, destination and support information. Product screenshots come from the official listing and must not be presented as a test of the app itself. Review website and product privacy information separately when features change.

Internal positioning documents, design discussions and local verification reports are excluded from version control. Review the staged file list before syncing this public repository.
