# JFO website rebuild: design

Date: December 25, 2026
Status: the owner approved the rebuild with four divisions and turned down the first centerpiece, a playable instrument. The centerpiece described here is its replacement and has not been seen by the owner yet. So the opening and the first scenes are built first and shown, before the rest of the home page depends on them. All other pages do not depend on it.

## Why

The Jasmine Field Orchestra (JFO) is a student-led music organization at the University of Illinois Urbana-Champaign. Its site is four hand-written HTML pages with an outdated logo, an outdated charter, a dead News link and an embedded Stripe table.

The new site has two jobs:

1. Get students to join.
2. Get people to come to shows.

It is also the official face of JFO for sponsors, partners and the university, so it has to be found easily in search and has to be correct.

## What the owner decided

- Nuxt 5, Nuxt UI and Nuxt SEO. Hosted on GitHub Pages.
- A really good-looking video as the opening, with 3D, motion and scroll effects. Creative, musical, professional and modern. Nothing that looks machine-made.
- No playable instrument. The owner's personal site already is one.
- Four divisions: Symphonic Division, Modern Chinese Orchestra, Choir, Live Bands.
- The charter and the core content stay mainly the same. More may be added from research.
- No Stripe. Members are told to watch their email about membership payment.
- Two domains: `jfouiuc.org` and `jfouiuc.com`.
- Two languages, English and Chinese. English is the default. JFO has no Chinese name, so Chinese texts say "JFO". The names of the divisions are the ones on their official logos.
- Upcoming events are announced on `https://oes.events/jfouiuc`. The site sends visitors there.
- Very good SEO.

## The idea: from the seats to the stage

The home page is one move. You start in the crowd, watching concert film. As you scroll, the camera goes forward over the heads, up onto the stage and in among the players, division by division. It ends with the performer's view: a guitarist looking out at an audience holding up phone lights, and an invitation to join.

Every image is a real JFO photograph. Each one is turned into a shallow 3D scene with a depth map, so the camera moves *into* it and near things pass by faster than far things.

### Why this and not something else

| Approach | Trade-off | Decision |
| --- | --- | --- |
| Film first, flat pages (closest to the old site) | Quick and safe, but looks like many other sites | No |
| **Photographs as 3D scenes on one scroll journey** | More work to prepare the pictures. Uses JFO's strongest asset, tells the story that recruits people, and falls back to plain photographs | **Yes** |
| A modeled 3D concert hall | Flashy, but slow on phones, weak in search and hard for later officers to maintain | No |
| Playable strings | Turned down: already used on the owner's personal site | No |
| One ribbon or line that changes shape through every section | The same trick as that personal site | No |

### Anti-goals

It has failed, even if it works, when:

- it shares its central trick, colors or typefaces with the owner's personal site (a line motif that transforms, flat color panels, synthesized sound, Anybody or Schibsted Grotesk);
- it looks generated: three equal cards, icon grids, gradient text, glass panels, tiny uppercase labels over every heading, invented numbers, stock or AI pictures;
- text cannot be read because of the effects;
- people from different concerts are composited into one picture. Every scene is one photograph. Scenes change like cuts in a film, through darkness.

## Pages

| Path | Purpose |
| --- | --- |
| `/` | The journey, recent shows, invitation |
| `/divisions` | The four divisions side by side |
| `/divisions/symphonic`, `/divisions/modern-chinese-orchestra`, `/divisions/choir`, `/divisions/live-bands` | One page each |
| `/shows` | Every confirmed show, newest first |
| `/about` | Story, values, organization, timeline |
| `/membership` | How to join, dues, questions |
| `/charter` | The charter |
| `404` | A way back |

Every page exists twice: in English at the short address, and in Chinese below `/zh`. Nobody is sent to a language automatically. A link in header, menu and footer leads to the same page in the other language.

Header: logo, Divisions, Shows, About, the other language, and Join as a button. On phones, a full-screen menu. Footer: all pages including the charter (nothing links to it today), email, social profiles, the RSO line and the copyright line.

The old addresses `/about.html`, `/membership.html` and `/charter.html` keep working and are the same page as the new ones. The dead News link goes away.

### Home, top to bottom

1. **Opening.** Full-screen concert film, silent, 7 seconds, looping, from the audience's side. Large title, the line "Harmonizing cultures, uniting passions", one sentence that says what JFO is, and two actions: Join, and See the shows. A visible pause button.
2. **The seats.** A photograph from inside the crowd. The camera passes over the heads. The text says who JFO is.
3. **The stage, four times.** For each division a wide view, then a close one: conductor and orchestra, then violins; the Chinese orchestra, then pipa players; the choir and conductor, then singers; beams over the band, then the singer in front of the JFO drum kit. With each: English and Chinese name, one sentence, what is played there, and a link to its page.
4. **The view from up here.** The guitarist and the phone lights. The invitation to join.
5. **What you missed.** Real posters pasted over each other like on a campus kiosk. Each one is torn off in 3D and uncovers the show before it, with name, date, place and one line. Works with scroll and keyboard. At the end the wall is empty: "The next poster goes here", with the way to the events page.
6. **What was written about JFO**: one real press quote with its source.

A visitor who does not want the ride can skip it: "See the shows" at the start jumps over it, and the header comes back with the first movement upwards.

On the Chinese page the names of the divisions stand upright and large, like the writing on a banner, and the English names accompany them.

### Division pages

Opening photograph as a 3D scene, the English and Chinese name, what the division is, its instruments or voices, pieces it has really played, large photographs, its past shows, and how to join. The Live Bands page lists the current bands by name in large type.

### Shows

Data-driven. The page begins with the way to the events page, where dates and tickets are. Below it is what has been played. Past shows have poster or photo, date, place, one line, and a link to the recording where there is one. Smaller appearances are a plain list. Only facts confirmed by a poster, a program or a public calendar are used. Where sources disagree, the page stays less precise instead of guessing.

### Membership

Who can join (enrolled UIUC students), how (auditions or interest meetings per division, management team all year), then: "Once you join, watch your email for a message about membership payment." What dues pay for, and the existing questions, without the ones about Stripe. The old claim that dues are charitable contributions is dropped, because the site cannot vouch for a tax statement.

### Charter

The 2026 text, version 1.0.2, word for word, set for reading, with a table of contents that follows along, linkable sections and a print layout. The Chinese page shows a translation and says that the English text counts. A test compares both clause by clause.

## Look

- **Ground:** stage black, neutral, so that the light in the photographs supplies the color. No cream paper, no color panels.
- **Accent:** the flame of the logo (`#E62129` to `#FFF000`), used sparingly: logo, main action, focus, small marks.
- **Logo:** the 2024 flame logo. White or flame on black. The old "JF" monogram disappears.
- **Type:** a high-contrast display serif in the tradition of JFO's own concert posters, set very large, with a plain sans serif for reading and Chinese names set in a matching Song typeface. Fonts are served by the site itself. Chinese fonts contain only the characters that are used.
- **Layout:** full-bleed photographs, asymmetric text, generous black. Sections differ from each other because their content differs.
- **Copy:** concrete. Instruments, places, dates and names of shows. No slogans about journeys, passion or tapestries beyond the owner's own lines.

## Motion rules

- Everything follows the scroll position and can be reversed. Scrolling itself is never hijacked.
- Scenes change through a lighting cue: highlights appear first, shadows last, and the other way round when leaving.
- Haze and dust move slowly through light that is already in the photograph. No invented light beams.
- The pointer moves the camera a little. Faces must not visibly distort: depth stays shallow.
- With `prefers-reduced-motion`: no camera moves, no film, no peeling. Still pictures and normal scrolling.
- Without WebGL or JavaScript: the same photographs as normal pictures, all text present.

## Technical decisions

- Start from versions already proven together on GitHub Pages: Nuxt 5.0.0-alpha.1, Nitro 3, Nuxt UI 4.13.3, Nuxt I18n 10.8.0, Tailwind 4.3.5, pnpm. All pinned. If the alpha blocks something, fall back to Nuxt 4.7.1 with `compatibilityVersion: 5`.
- three.js for the two 3D moments (photograph scenes, peeling posters), loaded only when needed.
- Depth maps are made once, offline, and committed as small grayscale pictures. Nothing is computed by an AI model in the visitor's browser.
- Photographs and film are prepared offline too: AVIF and WebP in several widths, H.264 and AV1/VP9 film in two sizes. Originals stay out of the repository.
- Content that changes (shows, divisions, bands, questions, links) lives in plain data files, so a later officer can add a show without touching design code.
- Static output. `/about` and `/about.html` both work.
- Automatic checks on every change: types, content, links, pages, accessibility. Publishing only from `main`.

### Budgets

- First view: largest picture visible in under 2.5 seconds on a fast phone connection. The film never delays it.
- Film: at most 4 MB on desktop, 1.5 MB on phones.
- Scripts needed before the page is usable stay small; 3D code arrives later.
- Lighthouse: SEO 100, accessibility 95 or better, performance 90 or better on desktop.
- WCAG 2.2 AA: contrast, keyboard, focus, pause button, reduced motion.

## SEO

- Own title, description, canonical address and share picture for every page.
- Structured data: the organization as a music group with founding year, email, logo and profiles; site; breadcrumbs; events with confirmed date and place; questions. The old markup called the University of Illinois JFO's parent organization. Student organizations are not units of the university, so that is removed.
- Both languages name each other (`hreflang`), with English for everybody else.
- Sitemap per language with pictures, robots file, web manifest, icons from the flame logo.
- One canonical domain, `https://jfouiuc.org`.

## Domains

GitHub Pages serves one custom domain per site. `jfouiuc.org` stays that domain and needs no DNS change. `jfouiuc.com` gets a permanent (301) redirect at ClouDNS, which offers that with a free certificate and an option to keep the path. Mail records of `jfouiuc.com` stay as they are, because `hello@jfouiuc.com` depends on them. The exact steps go into the documentation.

## Privacy

- No names of members in our own text or picture descriptions. Band and ensemble names are fine. Exceptions: the author line of the charter, which stays word for word, the maker of the site in the footer, as the owner asked, and names of composers and journalists.
- Posters that print names of performers are not used.
- Performers on stage rather than close-ups of the audience.
- No pictures with a third party's watermark. No posters with working ticket codes or with university trademarks.
- The repository is public: no internal documents, addresses, or file links in it.

## Left to the builder

Exact typefaces, spacing, camera moves, choice of photographs within the rules above, structure of components, and everything not mentioned.

## Open, with the default used until answered

| Question | Default |
| --- | --- |
| Sign-up form | "Join" writes an email |
| Chinese texts | Translated for this site. Somebody from JFO should read them once, above all the charter |
| Is charter 1.0.2 ratified? | Published as the current version. Where it differs from older texts (who may join, core values), the charter page shows the charter and all other pages follow it on who may join |
| Photo credits | None shown until known |
| Launch date | None. The site is delivered as a draft pull request. The owner switches Pages to "GitHub Actions" first and merges afterwards |
