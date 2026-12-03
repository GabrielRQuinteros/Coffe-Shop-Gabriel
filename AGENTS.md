# Gabriel's Coffee

Static one-page site for a fictional neighborhood coffee roaster (practice/portfolio project). Site copy is in Rioplatense Spanish (voseo); prices are in Argentine pesos.

Read these before related work:

- `PRODUCT.md`: users, purpose, brand voice, what is placeholder content. Read it before changing copy or adding sections.
- `DESIGN.md`: design system and its rules. Read it before changing anything visual.
- `specs/`: one file per large feature, with the decisions behind it.

## Stack

- Astro 7, static output, no UI framework and no integrations.
- Tailwind CSS 4 through `@tailwindcss/vite`. There is no `tailwind.config`: theme tokens live in `@theme` in `src/styles/global.css`.
- TypeScript with `astro/tsconfigs/strict`. `@astrojs/check` is not installed, so there is no type-check command.
- Playwright for e2e tests, `sharp` for image generation.
- Node >= 22.23.4, npm.

## Architecture

- `src/pages/index.astro`: the only page. It composes the sections from `src/components/home/` inside `src/layouts/BaseLayout.astro`.
- `src/components/`: `home/` (page sections), `layout/` (announcement bar, header, footer), `ui/` (`Button`, `Icon`, `ImageSlot`, `Logo`, `SectionHeading`). Reuse the `ui/` pieces before writing new markup.
- `src/configs/`: `site.ts`, `products.ts` and `reviews.ts` hold business data, navigation and products. Change data there, not in components. Section copy is in the components.
- `src/types/index.ts`: shared types. `src/utils/format.ts`: prices, discounts, intensity scale.
- `src/scripts/`: browser code, imported from the component that needs it and bound through `data-*` attributes:
  - `cart.ts`: cart counter in `localStorage` (`data-add-to-cart`, `data-cart-*`). There is no checkout.
  - `newsletter.ts`: form feedback only; it is not connected to a provider.
- Animations must respect `prefers-reduced-motion`, as the existing ones do.

## Images

Files in `public/images/` are generated: do not edit them by hand.

1. Put the original in `references/images/`.
2. Add or edit its entry in `scripts/build-images.mjs` (aspect ratio, focus point, width).
3. Run `npm run images:build`.

`tests/e2e/images.spec.ts` lists every image on the home, so update it when adding or removing one. The framing values are explained in `references/design-source.md`.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Use `npm run build` to check that the site builds.

## Testing (Playwright)

Run the suite with one worker. With 4 or more, the dev server saturates and every test fails:

```
npx playwright test --workers=1
```

- Config: `playwright.config.ts`. Tests live in `tests/e2e/` (`*.spec.ts`).
- Projects: `chromium` (Desktop Chrome) and `mobile` (Pixel 7), both on Chromium.
- `baseURL` is `http://localhost:4321`. The `webServer` option reuses a running dev server (`astro dev --background`) or starts one with `npm run dev`.
- Other scripts: `npm run test:e2e:ui` (interactive mode) and `npm run test:e2e:report` (last HTML report).
- If browsers are missing (e.g., after a version bump), install them with `npx playwright install chromium`.
- Output folders (`test-results/`, `playwright-report/`, `blob-report/`) and `screenshots/` are git-ignored.

## Agent tooling

Project skills live in `.claude/skills/`. Those from `skills-lock.json` are also copied in `.agents/skills/`.

- `/spec` and `/spec-impl`: spec-driven workflow for large features. The user starts both. Settings are in `specs/.spec-config.yml`: `/spec-impl` creates the branch and does not commit.
- `impeccable`: design, critique, polish and animation. It uses `PRODUCT.md`, `DESIGN.md` and `.impeccable/`, plus the subagents in `.claude/agents/`. Its design-check hooks are set in `.claude/settings.local.json`, which is not versioned.
- `frontend-design` and `ui-ux-pro-max`: additional UI guidance. `DESIGN.md` wins if they disagree.
- `close-app`: stops everything the project left running (dev server, Impeccable live, Playwright) and removes the script Impeccable live injects into `BaseLayout.astro`.

## Design source

The initial UI was implemented from a **Claude Design** project:

- Project: https://claude.ai/design/p/7f09fba6-a273-46f8-9092-8ea375f1df3f?file=Gabriels+Coffee+Home.dc.html (private; standalone Claude Design closes on 2026-12-14).
- Local copy, the lasting reference: `references/design/`. The site has been refined since, so `DESIGN.md` describes the current look.
- Full details (the prompt used, how the design maps to the code, image framing): `references/design-source.md`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
