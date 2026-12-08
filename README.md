# korzh.com blog

The source of [korzh.com/blog](https://korzh.com/blog), built with [Astro](https://astro.build/)
and searched with [Pagefind](https://pagefind.app/).

## Commands

Node 22 or newer.

| Command | What it does |
|---------|--------------|
| `npm ci` | Install the dependencies |
| `npm run dev` | Dev server at `http://localhost:4321/blog/` (no search: Pagefind indexes the build) |
| `npm run build` | Build into `dist/` and index it with Pagefind |
| `npm run preview` | Serve the build, search included, at `http://localhost:4321/blog/` |
| `npm run check:urls` | After a build: check that every URL the blog ever published still exists |

## Writing a post

A post is a folder `src/content/blog/YYYY-MM-DD-some-slug/` with an `index.md` and its images:

```markdown
---
title: "How to …"
description: "One or two sentences for search results and social cards (120–160 characters)."
date: 2026-12-07
slug: how-to-something          # the URL: korzh.com/blog/how-to-something
authors: [korzh]                # keys from src/content/authors.yml
tags: [EASYQUERY, ASP-NET-CORE] # labels in src/data/tags.ts
image: ./cover.png              # the cover; also the social card
imageAlt: "What the cover shows"
product: easyquery              # easyquery | localizer: which product the promos show
draft: false
---

Text. Don't repeat the cover image in the body.
```

- Code blocks are rendered by Expressive Code: ```` ```csharp title="Program.cs" ```` adds a file name.
- The promos come from `src/data/promos.mjs`. The side rail, the inline block before the first `##`
  heading and the "Next steps" box are added automatically from `product`; nothing goes in the text.
- `description` is required: the build fails without it.

## Deployment

`.github/workflows/build-and-deploy.yml` builds the blog, runs `check:urls` and copies `dist/` into
`source/blog/` of the [korzhcom-website](https://github.com/korzhcom-content/korzhcom-website) repository:

- `dev` here → the website's `dev` (preview deploy);
- `master` here → the website's `main`, which Netlify publishes as korzh.com.

**Moving to its own Netlify site (Phase 3 of the blog modernization).** `netlify.toml` builds the blog
as its own Netlify site, `korzh-blog.netlify.app`: `npm run build`, `check:urls`, then
`scripts/netlify-site.mjs` lays `dist/` out under `site/blog/`, so that site serves the same `/blog/…`
paths as korzh.com. `master` is production; `dev` and pull requests get branch and preview deploys.
Once the website's `_redirects` proxies `/blog/*` there, the copy into `source/blog/` above is removed.

## URLs that must not change

`scripts/expected-urls.txt` lists every path the old Docusaurus blog published (from its sitemap) plus the
feeds (`/blog/rss.xml`, `/blog/atom.xml`) and `/blog/sitemap.xml`. `npm run check:urls` fails if any of them
is missing from `dist/`. Add a line there when a URL is removed on purpose and a redirect replaces it.
