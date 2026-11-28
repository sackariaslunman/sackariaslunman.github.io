# Sackarias Lunman — personal academic blog

A local first draft with Home, Blog, one new example article, and an HTML short CV. Built with Svelte 5, SvelteKit 3 and Vite 8; all content pages are prerendered for static hosting.

## Local development

Use Node 22.17 or newer (verified with Node 24).

- `npm ci` installs the pinned dependencies and synchronizes SvelteKit.
- `npm run dev` starts a loopback-only development server.
- `npm run check` runs TypeScript and Svelte checks.
- `npm test` builds the site and tests generated HTML, routes and local links.
- `npx playwright install chromium` installs the browser needed for browser tests.
- `npm run test:browser` checks the production preview in Chromium, including mobile layouts, navigation, no-JavaScript rendering and missing routes. Run `npm run build` first.
- `npm run preview -- --port 4173` serves the current build at <http://127.0.0.1:4173>.

## Editing content

- Home: `src/routes/+page.svelte`.
- Blog listing: `src/routes/blog/+page.svelte`.
- Shared sample preview: `src/lib/components/PostPreview.svelte`.
- Example article: `src/routes/blog/a-place-for-questions/+page.svelte`.
- Calendar timeline CV: `src/routes/cv/+page.svelte` (replaces the former card CV and CV Test route).
- Shared layout/navigation: `src/routes/+layout.svelte`.
- Design tokens and typography: `src/routes/global.css`.

The sample article is explicitly marked as assistant-prepared demonstration text, not an actual publication by Sackarias. Biography and CV wording remain subject to review. The doctorate is marked incoming, and the CV has an explicit November 2026 reference date.

## Review and publishing boundary

This is an unpublished local draft. There is intentionally no deployment script. Do not commit, push or deploy without explicit authorization. The existing domain file and `.nojekyll` are retained for a future approved GitHub Pages deployment. Draft pages carry `noindex, nofollow`; deliberately remove that directive after content approval, before publication. Robots directives are not access controls.

The original tracked website was backed up outside the repository at `../../artifacts/website/original-site-0ba5cdf.zip`. Old article assets and the old public CV PDF were removed from the publishable static directory and retained outside the repository. No historical articles are carried into the new site.

## Design

An editorial reading surface: warm paper, pine-green ink, Georgia serif typography, small technical labels, thin rules and generous whitespace. No remote fonts, analytics or third-party scripts. The existing portrait is reused. Screenshots and test results are saved outside the repository under `../../artifacts/website/` by the browser tests.
