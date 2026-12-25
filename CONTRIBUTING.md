# Working on this site

How the site is built and which rules it follows, for everybody who changes its code.

## What this is

The website of the **Jasmine Field Orchestra (JFO)**, a student organization at UIUC. Static, bilingual, on GitHub Pages at `jfouiuc.org`.
Nuxt 5 (alpha) with Nuxt UI, Nuxt SEO and Nuxt I18n, Tailwind CSS 4, three.js. README.md explains how to change content.

## Commands

```bash
pnpm dev            # development server
pnpm build          # nuxt generate, writes .output/public
pnpm preview        # serves .output/public like GitHub Pages, port 4173
pnpm test           # content and logic (Vitest); one file: pnpm test tests/charter.test.ts
pnpm test:e2e       # browser tests against the built site; one test: pnpm test:e2e -g "film"
pnpm typecheck
```

`pnpm test:e2e` tests what was built last, so run `pnpm build` first. Versions are pinned exactly, Nuxt 5 is still an alpha.

## How it is built

- `app/data/` holds the content as typed files, `i18n/locales/` the texts of the pages. **Every text exists in English and Chinese.** In data files as
  `{ en, zh }` (`Text`), read with `useText()`. Internal links go through `usePath()`, so that visitors stay in their language.
- `app/pages/` with one file per page. `usePage()` sets title, description, share picture and breadcrumbs.
- `app/components/home/HomeStage.vue` is the way from the seats to the stage: `.cue` articles with sticky text, one canvas behind them. The
  scenes and camera moves are in `app/data/journey.ts`, the timing of light and camera in `app/utils/journey.ts`.
- `app/three/` is only loaded in the browser, after the page, and only with a graphics card (`hasWebGL()`): `relief.ts` (one photograph with depth), `stage.ts` (light, dust, grain),
  `player.ts` (scroll and pointer), `posters.ts` (posters that are torn off), `loop.ts` (draws only while visible).
- `PhotoStage.vue` opens the inner pages with one such scene.
- Heights: pictures use `lvh` and texts `svh`, so that nothing stays empty or hidden when the address bar of a phone moves.
- The header leaves on the way down and comes back on the way up (`app/utils/header.ts`). Anything that sticks to the top uses `top: calc(var(--bar) + …)`,
  so that it makes room.
- `app/plugins/focus.client.ts` moves the keyboard focus along when a link leads somewhere.
- Generated and committed: `app/data/media.json`, `public/media/`, `app/assets/fonts/song-*.woff2`, `app/assets/css/song.css`. Change them with the
  scripts, not by hand.

## Rules

- **Works without 3D.** The photographs and texts of the page are always there. Without a graphics card, with reduced motion and without JavaScript
  nothing may be missing. The e2e tests check that.
- **One photograph per scene.** Never put people from different photographs or events together, never alter faces or bodies.
- **No names of members** in texts and picture descriptions. Exceptions: the author of the charter, the maker of the site in
  the footer, composers and journalists.
- **No payments on this site.** The sentence is: "Once you join, watch your email for a message about membership payment."
- **Upcoming events** are announced at `https://oes.events/jfouiuc`, by people. The website only talks about what has already happened, so no plans and
  no dates to come on it. `app/data/shows.ts` lists only shows that were played.
- JFO is a Registered Student Organization and not part of the university: no Block I, no wording or structured data that suggests otherwise.
- The mail address is `hello@jfouiuc.com`, intentionally `.com`.
- The English charter counts. `charter.zh.md` is a translation and the page says so. Do not reword either without being asked.
- JFO has no Chinese name. Chinese texts say "JFO", with "Jasmine Field Orchestra" where it introduces itself.

## Look

- A dark hall in which JFO's own photographs are the light. No decoration that is not a photograph, a poster or type.
- Tokens in `app/assets/css/main.css`: `--color-stage` (black), `--color-pit`, `--color-rail` (lines), `--color-lit` (white), `--color-dim` (grey text),
  `--color-ember` (orange, for the one main button of a screen), `--color-gold` (focus ring, hover).
- Type: Noto Serif Display, very narrow, for headlines. Noto Serif SC for Chinese headlines, cut down to the characters in use. Instrument Sans for text. Chinese text
  uses the font of the device.
- Chinese names of divisions stand upright (`DivisionTitle.vue`). Chinese headlines break at punctuation.
- White text on photographs needs a shade behind it. The accessibility test cannot see that, look at it.
