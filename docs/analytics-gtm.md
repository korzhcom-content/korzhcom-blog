# Blog analytics: the GTM setup

The blog loads the korzh.com Google Tag Manager container `GTM-KWL8N67`, which also carries GA4
(`src/components/Analytics.astro`, production builds only). Page views reach GA4 through the
container's existing Google tag. The events below are pushed to the `dataLayer` by
`src/scripts/site.ts`. GTM forwards them to GA4 only once the tags in this guide exist.

## Events the blog pushes

| Event | Parameters | When |
|-------|-----------|------|
| `promo_view` | `promo_id`, `promo_slot` | A promo stays at least 50% visible for 1 second. Once per promo per page. |
| `promo_click` | `promo_id`, `promo_slot` | A link inside a promo is clicked. |
| `search` | `search_term`, `search_results` | Once per query: 1.5 s after the visitor stops typing, when a result is opened, or when the dialog is closed. Queries of 2+ characters only. `search_results` is 0 when nothing was found. |
| `search_result_click` | `search_term`, `link_url` | A search result is opened. |
| `cta_click` | `cta_id`, `link_url` | "Try EasyQuery" in the header (`cta_id` = `header`) or in the phone menu (`mobile-menu`). |

`promo_id` is `eq-try` (EasyQuery) or `loc-intro` (Localizer); `promo_slot` is `rail`, `inline`,
`next-steps` or `list` (see `src/data/promos.mjs`). Promo links also carry
`utm_source=blog&utm_medium=promo&utm_campaign=<promo_id>&utm_content=<slot>`, so the product pages see
where a visit came from without any of this.

Outbound clicks (demo.korzh.com, GitHub) need nothing here: GA4's enhanced measurement records them as
its own `click` event, provided **Outbound clicks** is on in the GA4 data stream.

## In GTM (container GTM-KWL8N67)

**1. Data Layer Variables.** Variables → New → *Data Layer Variable*, version 2. Create one per
parameter, named `DLV - <name>`:
`promo_id`, `promo_slot`, `search_term`, `search_results`, `link_url`, `cta_id`.

**2. Trigger.** Triggers → New → *Custom Event*:
- Name: `CE - blog events`
- Event name: `promo_view|promo_click|search|search_result_click|cta_click`, with **Use regex matching** on
- This trigger fires on: *All Custom Events*

**3. Tag.** Tags → New → *Google Analytics: GA4 Event*:
- Measurement ID: the same one as the container's existing Google tag (or its constant variable)
- Event name: `{{Event}}` (the built-in variable; enable it under Variables → Configure if it is off)
- Event parameters:

  | Parameter | Value |
  |-----------|-------|
  | `promo_id` | `{{DLV - promo_id}}` |
  | `promo_slot` | `{{DLV - promo_slot}}` |
  | `search_term` | `{{DLV - search_term}}` |
  | `search_results` | `{{DLV - search_results}}` |
  | `link_url` | `{{DLV - link_url}}` |
  | `cta_id` | `{{DLV - cta_id}}` |

  An event sends only the parameters it has; the others stay unset.
- Triggering: `CE - blog events`
- Name: `GA4 - blog events`

**4. Preview, then publish.** *Preview* with `https://korzh.com/blog/` and check in Tag Assistant:
- **Promos:** scroll to the rail promo on a post (desktop width). `promo_view` fires once, then `promo_click` on its button.
- **Search:** search for `filter`, wait 2 s, and check that `search` fires with `search_results` > 0. Then search for `zzzz` and check that it fires with 0.
- **CTA:** click "Try EasyQuery" in the header, and check that `cta_click` fires with `cta_id` = `header`.

Then *Submit* the container version, with a name like "Blog events".

## In GA4

- **Custom definitions → Create custom dimension** (scope: *Event*) for `promo_id`, `promo_slot`,
  `cta_id` and `search_results`. `search_term` is a built-in dimension ("Search term") and needs nothing.
  Without these definitions the parameters are collected but cannot be used in reports.
- **Key events:** mark `promo_click` and `cta_click` as key events. They are the blog → product steps
  that plan section 2.5 measures.
- **Admin → Data streams → (web stream) → Enhanced measurement:** keep *Outbound clicks* on.

## What to look at

The plan measures this after 60 days, against the Phase 0 baseline:
- **Promo CTR per promo and slot:** `promo_click` / `promo_view`, by `promo_id` × `promo_slot`. Drop a slot that stays under about 0.3%.
- **Zero-result searches:** `search` with `search_results` = 0, by search term. Feed these to the Content Conveyor's gather step as topics.
- **Blog → product:** `cta_click` and `promo_click`, followed by the trial dialog on the product page.
