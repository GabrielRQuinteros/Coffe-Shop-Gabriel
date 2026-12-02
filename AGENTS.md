## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Testing (Playwright)

The project uses `@playwright/test` (devDependency) for end-to-end tests of the site in a real browser.

- Config: `playwright.config.ts`. Tests live in `tests/e2e/` (`*.spec.ts`).
- Projects: `chromium` (Desktop Chrome) and `mobile` (Pixel 7), both on Chromium.
- `baseURL` is `http://localhost:4321`. The `webServer` option reuses a running dev server (`astro dev --background`) or starts one with `npm run dev`.
- Scripts:
  - `npm run test:e2e`: run all tests (headless)
  - `npm run test:e2e:ui`: interactive UI mode
  - `npm run test:e2e:report`: open the last HTML report
- If browsers are missing (e.g., after a version bump), install them with `npx playwright install chromium`.
- Output folders (`test-results/`, `playwright-report/`, `blob-report/`) are git-ignored.

## Design source

The initial UI was implemented from a **Claude Design** project:

- Project: https://claude.ai/design/p/7f09fba6-a273-46f8-9092-8ea375f1df3f?file=Gabriels+Coffee+Home.dc.html
- Main file: `Gabriels Coffee Home.dc.html` (plus `image-slot.js` and `support.js`), imported with the `claude_design` MCP.
- Full details (the prompt used, how the design maps to the code, notes): `references/design-source.md`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
