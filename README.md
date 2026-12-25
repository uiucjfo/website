# Jasmine Field Orchestra

The website of the Jasmine Field Orchestra (JFO), a student organization at the University of Illinois Urbana-Champaign:
[jfouiuc.org](https://jfouiuc.org), in English and at [jfouiuc.org/zh](https://jfouiuc.org/zh) in Chinese.

Built with Nuxt 5, Nuxt UI, Nuxt SEO, Nuxt I18n and three.js. It is a static site, GitHub Pages serves it.

## Change something

You can edit most files right on GitHub. Every change to `main` is tested and is online a few minutes later.

| What | Where |
| --- | --- |
| Add a show that was played | `app/data/shows.ts`, at the top of the list |
| Announce a show | not here, on the [events page](https://oes.events/jfouiuc) |
| Texts, instruments and pieces of a division, the list of bands | `app/data/divisions.ts` |
| Questions and answers, what dues pay for | `app/data/membership.ts` |
| Story, years, values, departments | `app/data/about.ts` |
| All other texts | `i18n/locales/en.ts` and `i18n/locales/zh.ts` |
| Email, social media, events page, sign-up form | `app/data/site.ts` |
| Charter | `app/data/charter.en.md`, `charter.zh.md` and the version in `charter.ts` |

Every text exists in both languages, side by side as `{ en: '…', zh: '…' }` or under the same name in both locale files. If
one is missing, the tests say where.

**Sign-up form:** the buttons "Write to us" open an email to JFO. As soon as there is a form, put its address into `signUpForm`
in `app/data/site.ts`, and every button leads there.

## Work on it

You need [Node.js](https://nodejs.org) 24 and [pnpm](https://pnpm.io). How the site is built and which rules it follows is
described in [CONTRIBUTING.md](CONTRIBUTING.md).

```bash
pnpm install
pnpm dev
```

| Command | What it does |
| --- | --- |
| `pnpm dev` | The site on your computer, at `localhost:3000` |
| `pnpm build` | Writes the finished site to `.output/public` |
| `pnpm preview` | Serves it at `localhost:4173` the way GitHub Pages does |
| `pnpm test` | Checks the content: both languages complete, pictures there, charter identical |
| `pnpm test:e2e` | Checks every page in a browser: links, accessibility, phone, keyboard, 3D, no motion |
| `pnpm typecheck` | Checks the types |

The commands below make files that are committed. The browser ones need `pnpm exec playwright install chromium` once.

| Command | When |
| --- | --- |
| `pnpm media` | After adding a photograph or poster |
| `pnpm fonts` | After adding a Chinese headline with new characters, between two builds |
| `pnpm share` | After changing a page title, for the pictures that messengers show |

### Add a photograph or poster

1. Put the original into `originals/<name>.jpg`. That folder stays on your computer.
2. Describe it in `scripts/media.config.mjs`, in both languages, without names of members.
3. Run `pnpm media`. It writes all sizes to `public/media/photos` and updates `app/data/media.json`.
4. Use `<name>` in one of the data files.

A photograph can also open a page as a 3D scene. For that it needs a depth map: `python scripts/depth.py <name>`, then
`pnpm media` again. The first lines of the script say what has to be installed.

## Publish

GitHub Actions builds, tests and publishes `main`. In the settings of the repository, **Pages → Build and deployment → Source**
has to be **GitHub Actions**. How `jfouiuc.com` leads here is described in [docs/DOMAINS.md](docs/DOMAINS.md).

## Rights

The photographs, posters, the logo and the texts belong to the Jasmine Field Orchestra and to the people who made them. Please ask
before you use them: hello@jfouiuc.com. The typefaces are Noto Serif Display, Noto Serif SC and Instrument Sans, all under
the SIL Open Font License. The depth maps were made with Depth Anything V2 Small (Apache License 2.0).
