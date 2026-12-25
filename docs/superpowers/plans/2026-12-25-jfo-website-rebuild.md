# JFO Website Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the four static HTML pages with a Nuxt 5 site whose home page moves the visitor from the seats to the stage through JFO's own photographs in 3D.

**Architecture:** Every page is prerendered and complete without JavaScript. The home page is a sticky stage behind normally scrolling text; when WebGL is available and motion is welcome, a small three.js layer replaces the pictures on that stage with depth-displaced versions of the same files. Content lives in typed data files, media is prepared offline and described by one generated manifest.

**Tech Stack:** Nuxt 5.0.0-alpha.1, Nitro 3, Vue 3.5, Nuxt UI 4.13, Nuxt SEO 6.2, Tailwind 4.3, three.js 0.188, Vitest, Playwright, GitHub Actions, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-25-jfo-website-rebuild-design.md`

## Global Constraints

- All dependency versions are exact, no ranges. Node `^22.22.0 || ^24.15.0 || >=26.0.0`, pnpm.
- Four divisions with exactly these names: Symphonic Division 交响乐团, Modern Chinese Orchestra 民乐, Choir 合唱团, Live Bands 流行乐团.
- No playable instrument, no sound, no line motif, no flat color panels, not the typefaces Anybody or Schibsted Grotesk.
- Email `hello@jfouiuc.com`. Canonical host `https://jfouiuc.org`. Copyright line `© 2012–2026 Jasmine Field Orchestra`.
- Membership says word for word: "Once you join, watch your email for a message about membership payment."
- No Stripe, no claim about charitable contributions, no link to `news.jfouiuc.org`.
- No member names, internal documents, file links or private data in the repository.
- One photograph per scene. Photographs of different events are never combined.
- Film at most 4 MB on desktop and 1.5 MB on phones.
- WCAG 2.2 AA. `prefers-reduced-motion` stops film, camera and peeling.
- The root `CNAME` stays: removing it while Pages still publishes from the branch would drop the custom domain.

## Review Focus

1. A phone held upright: the subject of each photograph stays in frame and the text stays readable. (Task 7)
2. No WebGL, or the context gets lost halfway: the photographs are still there. (Task 7)
3. Jumping into the middle of the page, reloading there, resizing or rotating: the right scene is lit, never a black stage. (Task 7)
4. An old address with an anchor or an extension, such as `/charter.html#article-iii`: right page, right place, heading not under the header. (Task 5)
5. A show added by a later officer without a poster or without a recording: the page still looks finished. (Task 3)

## Order

After Task 1, a first version of the opening and the first scenes (parts of Tasks 2, 6 and 7) is built and shown to the owner. Then the tasks follow in order.

---

### Task 1: Project that builds to static files

**Files:**
- Create: `package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `nuxt.config.ts`, `tsconfig.json`, `vitest.config.ts`, `.gitignore`, `app/app.vue`, `app/pages/index.vue`, `app/assets/css/main.css`, `.github/workflows/deploy.yml`
- Delete: `index.html`, `about.html`, `membership.html`, `charter.html`, `assets/`, `robots.txt`, `sitemap.xml`

**Interfaces:**
- Produces: scripts `dev`, `build`, `preview`, `typecheck`, `test`, `test:e2e`, `media`. Output folder `.output/public`.

- [ ] **Step 1:** Create the files. Nitro preset `github_pages`, `prerender.autoSubfolderIndex: false` so that `/about` is written as `about.html`, `experimental.payloadExtraction: false`, `site.url` `https://jfouiuc.org`, icons bundled, Nuxt UI fonts and color mode off.
- [ ] **Step 2:** `pnpm install && pnpm build`. Expected: exits 0 and `.output/public/index.html`, `sitemap.xml`, `robots.txt` exist.
- [ ] **Step 3:** Workflow: install, typecheck, unit tests, build, browser tests on every pull request and push; upload and deploy only on `main`.
- [ ] **Step 4:** Commit.

### Task 2: Media

**Files:**
- Create: `scripts/media.mjs` (sharp), `scripts/depth.py`, `scripts/media.config.mjs`, `app/data/media.json` (generated), `public/media/**`, `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png`, `public/site.webmanifest`
- Test: `tests/media.test.ts`

**Interfaces:**
- Produces: `media.json` as `Record<string, { width: number; height: number; widths: number[]; focus: [number, number]; color: string; alt: string; depth?: true }>`. Files `public/media/photos/<id>-<width>.avif|webp`, `public/media/depth/<id>.webp` (depth, near = white), `public/media/fill/<id>.webp` (small picture with the foreground filled in, shown where the camera uncovers something), `public/media/film/house-1080.mp4|webm`, `house-540.mp4|webm`.

- [ ] **Step 1:** Write `tests/media.test.ts`: every entry has all files on disk, `alt` is at least 15 characters, `focus` is within 0..1, entries with `depth` have depth and fill files, and the four film files are within 4 MB and 1.5 MB. Expected: FAIL, no manifest.
- [ ] **Step 2:** Prepare photographs, depth maps, fills, posters, film and icons. Strip metadata.
- [ ] **Step 3:** Run the test. Expected: PASS. Look at every prepared picture once.
- [ ] **Step 4:** Commit.

### Task 3: Content

**Files:**
- Create: `app/data/site.ts`, `app/data/divisions.ts`, `app/data/shows.ts`, `app/data/faq.ts`, `app/data/press.ts`, `app/data/timeline.ts`, `app/data/charter.ts`, `app/utils/shows.ts`
- Test: `tests/content.test.ts`, `tests/shows.test.ts`, `tests/charter.test.ts`

**Interfaces:**
- Produces:
  - `interface Show { id: string; title: string; chinese?: string; date: string /* YYYY-MM-DD or YYYY-MM */; time?: string; venue: string; line: string; divisions: DivisionSlug[]; kind: 'main' | 'small'; poster?: string; photos?: string[]; video?: string; free?: boolean }`
  - `type DivisionSlug = 'symphonic' | 'modern-chinese-orchestra' | 'choir' | 'live-bands'`
  - `interface Division { slug: DivisionSlug; name: string; short: string; chinese: string; summary: string; about: string[]; plays: string[]; pieces: Piece[]; wide: string; close: string; gallery: string[]; join: string }`
  - `splitShows(shows: Show[], today: string): { upcoming: Show[]; past: Show[] }`, upcoming soonest first, past newest first, a show counts as upcoming through its own day
  - `formatShowDate(date: string): string`, `'2026-05-03'` → `'May 3, 2026'`, `'2024-05'` → `'May 2024'`
  - `charter: { version: string; articles: Article[] }` with stable ids `preamble`, `article-i` … `article-x`

- [ ] **Step 1:** Write the tests. `splitShows` keeps a show of today upcoming; a show without poster, photos and video is valid; every media id used exists in `media.json`; there are four divisions with the exact names; no data string contains `Stripe`, `charitable` or `news.jfouiuc.org`; the charter has ten articles, version `1.0.2`, and its text contains the sentence "membership in JFO is limited exclusively to currently enrolled students at the University of Illinois Urbana-Champaign". Expected: FAIL.
- [ ] **Step 2:** Write the data and the two functions. Expected: PASS.
- [ ] **Step 3:** Compare the charter word by word with the source text outside the repository. Expected: no difference in wording.
- [ ] **Step 4:** Commit.

### Task 4: Shell

**Files:**
- Create: `app/components/SiteHeader.vue`, `SiteFooter.vue`, `SiteLogo.vue`, `SitePicture.vue`, `ActionLink.vue`, `app/error.vue`, `app/composables/usePage.ts`
- Modify: `app/assets/css/main.css`, `app/app.vue`
- Test: `tests/e2e/shell.spec.ts`

**Interfaces:**
- Produces: `<SitePicture id sizes [priority] [cover]>` renders AVIF and WebP sources with width, height and alt from the manifest. `<ActionLink to|href [quiet]>`. `usePage({ title, description, path, image })` sets title, description, share picture and breadcrumbs.

- [ ] **Step 1:** Browser tests: the skip link is the first focus stop and moves focus to `main`; at 390 px the menu opens, traps focus, closes with Escape and returns focus; nothing is wider than the window at 320, 390, 768 and 1440 px. Expected: FAIL.
- [ ] **Step 2:** Choose the typefaces by setting the real name, a division name and a paragraph in the candidates and looking at them. Subset the Chinese font to the characters used.
- [ ] **Step 3:** Build the shell. Expected: PASS.
- [ ] **Step 4:** Commit.

### Task 5: Inner pages

**Files:**
- Create: `app/pages/about.vue`, `membership.vue`, `charter.vue`, `shows.vue`, `divisions/index.vue`, `divisions/[slug].vue`, `app/components/PhotoGallery.vue`, `ShowItem.vue`, `JoinCall.vue`, `PressQuote.vue`
- Test: `tests/e2e/pages.spec.ts`

**Interfaces:**
- Consumes: data of Task 3, shell of Task 4.
- Produces: `<PhotoGallery :ids>` with a keyboard-operable large view, `<JoinCall [division]>`, `<PressQuote>`.

- [ ] **Step 1:** Browser tests: every page answers at `/x` and `/x.html`, has one `h1`, a unique title and description and the canonical address without `.html`; `/charter.html#article-iii` shows that heading below the header; the membership page contains the payment sentence. Expected: FAIL.
- [ ] **Step 2:** Build the pages. Expected: PASS.
- [ ] **Step 3:** Commit.

### Task 6: Home page without 3D

**Files:**
- Create: `app/components/home/HomeStage.vue`, `HomeCue.vue`, `HomeFilm.vue`, `HomeShows.vue`, `app/data/journey.ts`
- Modify: `app/pages/index.vue`
- Test: `tests/e2e/home.spec.ts`

**Interfaces:**
- Produces: `journey: Cue[]` with `interface Cue { id: string; photo: string; length: number /* screens */; from: Pose; to: Pose; relief: number; haze: number }` and `interface Pose { x: number; y: number; z: number }` in fractions of the viewing distance.

- [ ] **Step 1:** Browser tests: with JavaScript off, all headings, texts and photographs of the journey are visible; the film has a working pause button; with reduced motion the film does not play; "Skip to shows" lands on the shows. Expected: FAIL.
- [ ] **Step 2:** Build it as sticky photographs with text. Expected: PASS.
- [ ] **Step 3:** Commit.

### Task 7: Photographs in 3D

**Files:**
- Create: `app/utils/journey.ts`, `app/three/relief.ts` (one photograph), `app/three/stage.ts` (renderer, lighting cue, haze, dust), `app/composables/useMotion.ts`, `app/components/ReliefPhoto.client.vue`
- Modify: `HomeStage.vue`, `divisions/[slug].vue`, `about.vue`
- Test: `tests/journey.test.ts`, `tests/e2e/stage.spec.ts`

**Interfaces:**
- Produces:
  - `cueAt(scroll: number, starts: number[], lengths: number[], view: number): { index: number; progress: number; light: number }[]`, at most two entries, `light` 0..1
  - `poseAt(cue: Cue, progress: number, pointer: { x: number; y: number }): Pose`
  - `coverFit(photo: number, view: number, focus: [number, number]): { scale: [number, number]; offset: [number, number] }`
  - `createStage(canvas: HTMLCanvasElement, cues: StageCue[]): { render(state): void; resize(): void; dispose(): void }`
- Method: each vertex moves along the line of sight of the camera that took the picture, `xy *= (D - z) / D`, so the resting view is the untouched photograph. Fragments that get stretched are dropped by comparing the texture area per pixel with the area at rest, and the fill picture behind shows there.

- [ ] **Step 1:** Unit tests: in the middle of a cue there is one entry with `light` 1; between two cues the lights never add up to more than 1; before the first cue the first one is lit and after the last one the last one (never an empty list); `progress` runs from 0 to 1 without steps; `coverFit` always covers and keeps the focus point inside the frame for views from 0.4 to 3.6. Expected: FAIL.
- [ ] **Step 2:** Implement the math. Expected: PASS.
- [ ] **Step 3:** Browser tests: at rest the canvas matches the photograph closely; after losing the WebGL context the photographs are visible; reloading in the middle shows a lit scene; with reduced motion there is no canvas; at 390 × 844 the subject is in frame. Expected: FAIL.
- [ ] **Step 4:** Implement scene and stage, loaded after the first view. Expected: PASS. Look at it at 1440 and 390 px in every cue.
- [ ] **Step 5:** Commit.

### Task 8: Peeling posters

**Files:**
- Create: `app/utils/peel.ts`, `app/three/posters.ts`
- Modify: `HomeShows.vue`
- Test: `tests/peel.test.ts`, `tests/e2e/shows.spec.ts`

**Interfaces:**
- Produces: `peelPoint(x: number, y: number, amount: number, radius: number): [number, number, number]`

- [ ] **Step 1:** Unit tests: `amount` 0 leaves every point in place; at 1 every point has left the poster area; the surface has no jumps. Browser tests: buttons and arrow keys move through the shows, the visible text always belongs to the visible poster, with reduced motion the posters change without peeling. Expected: FAIL.
- [ ] **Step 2:** Implement. Expected: PASS.
- [ ] **Step 3:** Commit.

### Task 9: Search and sharing

**Files:**
- Create: `scripts/share.mjs`, `public/share/*.jpg`, `app/composables/useStructuredData.ts`
- Modify: `nuxt.config.ts`, all pages
- Test: `tests/e2e/seo.spec.ts`

- [ ] **Step 1:** Browser tests on the built files: every page has title up to 60 and description of 70 to 160 characters, both unique, canonical on `https://jfouiuc.org`, a share picture of 1200 × 630 that exists, valid JSON-LD; the organization has `foundingDate` 2012 and no `parentOrganization`; the sitemap lists every page once and no `.html`; all internal links work. Expected: FAIL.
- [ ] **Step 2:** Implement. Expected: PASS.
- [ ] **Step 3:** Commit.

### Task 10: Finish

**Files:**
- Create: `README.md`, `docs/DOMAINS.md`, `tests/e2e/a11y.spec.ts`
- Modify: `CLAUDE.md`

- [ ] **Step 1:** Accessibility test of every page with axe at both widths. Expected: no violations.
- [ ] **Step 2:** Lighthouse on `/`, `/divisions/choir` and `/charter`. Expected: SEO 100, accessibility at least 95, performance at least 90 on desktop.
- [ ] **Step 3:** Look at every page at 390, 768, 1440 and 2560 px, read every sentence, and fix what looks generated, crowded or wrong.
- [ ] **Step 4:** Write the documentation: how to add a show, a band or a photograph; how to publish; what to change at the DNS services for both domains.
- [ ] **Step 5:** Review of the whole branch by a fresh reviewer, fix what it finds, push, draft pull request.
