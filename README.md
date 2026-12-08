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

The blog is its own Netlify site, `korzh-blog.netlify.app`, and korzh.com proxies `/blog/*` to it
(a `200!` rule in [korzhcom-website](https://github.com/korzhcom-content/korzhcom-website)'s
`source/_redirects`). `netlify.toml` builds it: `npm run build`, `check:urls`, then
`scripts/netlify-site.mjs` lays `dist/` out under `site/blog/`, so the site serves the same `/blog/…`
paths as korzh.com.

- `main` is production: merging into it publishes korzh.com/blog.
- Every pull request gets a deploy preview at `deploy-preview-<n>--korzh-blog.netlify.app/blog/`.
- `.github/workflows/build-and-deploy.yml` builds the blog and runs `check:urls` on pull requests and
  pushes; it no longer deploys anything.

## URLs that must not change

`scripts/expected-urls.txt` lists every path the old Docusaurus blog published (from its sitemap) plus the
feeds (`/blog/rss.xml`, `/blog/atom.xml`) and `/blog/sitemap.xml`. `npm run check:urls` fails if any of them
is missing from `dist/`. Add a line there when a URL is removed on purpose and a redirect replaces it.
