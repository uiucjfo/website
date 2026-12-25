# The two domains

GitHub Pages serves a site under one custom domain. So `jfouiuc.org` is the address of the site, and `jfouiuc.com` leads there. Search
engines then see one site and not two copies.

The DNS of both domains is at **bunny.net** (name servers `kiki.bunny.net` and `coco.bunny.net`, since December 25, 2026). Everything the
site needs is set up:

| Host | Record | Leads to |
| --- | --- | --- |
| `jfouiuc.org` | `A` and `AAAA` | GitHub Pages (`185.199.108.153` to `185.199.111.153`, `2606:50c0:8000::153` to `2606:50c0:8003::153`) |
| `www.jfouiuc.org` | Redirect (`RDR`) | `https://jfouiuc.org` |
| `jfouiuc.com` | Redirect (`RDR`) | `https://jfouiuc.org` |
| `www.jfouiuc.com` | Redirect (`RDR`) | `https://jfouiuc.org` |

The posters print `www.jfouiuc.com`, so keep these redirects.

## Leave these alone

`hello@jfouiuc.com` depends on the mail records of `jfouiuc.com`: `MX`, `TXT` (SPF at the top, `_dmarc`, `x._domainkey`) and `mail`.

## Good to know

- The redirects lead to the first page: `jfouiuc.com/shows` becomes `jfouiuc.org`. That is fine for posters and business cards. To keep the
  path, bunny.net needs a Pull Zone with an [Edge Rule](https://bunny.net/docs/cdn/edge-rules/index.md) in place of the redirect record.
- `news.jfouiuc.com` has no record any more. The old news site is gone, and nothing on this site links to it. The poster of October 2024 still
  prints that address. A redirect record like the others would catch those visitors.
- If a redirect shows a certificate warning, delete the record and create it again. bunny.net then
  [gets a new certificate](https://bunny.net/docs/dns/troubleshooting/rdr-record-ssl.md).

## Check it

Each of these has to end at `https://jfouiuc.org` with a `200`:

```bash
curl -sIL https://www.jfouiuc.com | grep -iE '^(HTTP|location)'
```

## If the site ever moves to jfouiuc.com

Turn it around: `jfouiuc.com` becomes the custom domain in **Settings → Pages**, its DNS points to GitHub, and `jfouiuc.org` gets the
redirect. In the code, change `url` and `baseUrl` in `nuxt.config.ts`.
