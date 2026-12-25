# The two domains

GitHub Pages serves a site under one custom domain. So `jfouiuc.org` is the address of the site, and `jfouiuc.com` leads there.
Search engines then see one site and not two copies.

| | |
| --- | --- |
| `jfouiuc.org` | The site. Its DNS is at **DigitalOcean** and points to GitHub Pages already. **Nothing to do.** |
| `jfouiuc.com` | Its DNS is at **ClouDNS**. `jfouiuc.com`, `www` and `news` still point to an old server that does not answer any more. |

## jfouiuc.com, in ClouDNS

1. Open the zone `jfouiuc.com`.
2. Delete the three **A** records for `@` (jfouiuc.com itself), `www` and `news`. All three point to `74.48.108.227`.
3. Add three **Web Redirect** records ([help page](https://www.cloudns.net/wiki/article/16/)):

   | Host | Type | Redirect to | Save path |
   | --- | --- | --- | --- |
   | *(empty)* | 301 | `https://jfouiuc.org` | on |
   | `www` | 301 | `https://jfouiuc.org` | on |
   | `news` | 301 | `https://jfouiuc.org` | off |

   With "save path", `jfouiuc.com/shows` leads to `jfouiuc.org/shows`. The addresses of the old news site do not exist here, so `news` always
   leads to the first page.
4. Activate **Free SSL** for the zone ([help page](https://www.cloudns.net/wiki/article/436/)), so that `https://jfouiuc.com` works as well. It
   comes with most ClouDNS plans and renews itself.

**Leave everything else as it is**, above all the records for mail: `MX`, `TXT` (SPF, `_dmarc`, anything with `_domainkey`) and `mail`. `hello@jfouiuc.com` depends on
them.

The posters print `www.jfouiuc.com`, so this redirect is worth the five minutes.

## Check it

Changes in DNS can take an hour. Then each of these has to end at `https://jfouiuc.org`:

```bash
curl -sIL https://www.jfouiuc.com/shows | grep -iE '^(HTTP|location)'
```

## If the site ever moves to jfouiuc.com

Turn it around: `jfouiuc.com` becomes the custom domain in **Settings → Pages**, its DNS points to GitHub, and `jfouiuc.org` gets the
redirect. In the code, change `url` and `baseUrl` in `nuxt.config.ts`.
