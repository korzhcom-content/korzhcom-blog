# Blog analytics: Google Tag Manager and GA4

This guide has two parts:
1. **What is set up:** the events the blog sends, and the configuration in GTM and GA4 that records them.
2. **How to set it up, add or change it:** step by step, including when a new event or parameter is added in the code.

---

## Part 1. What is set up

### How it fits together

```
blog page ──dataLayer.push──▶ GTM container GTM-KWL8N67 ──GA4 Event tag──▶ GA4 property (korzh.com stream)
```

- **The blog loads the korzh.com GTM container `GTM-KWL8N67`.** The snippet is in `src/components/Analytics.astro`. It is in production builds only (Netlify, korzh.com), not in `npm run dev`.
- **Page views** go to GA4 through the container's existing Google tag, the same as on the rest of korzh.com.
- **Blog events** are pushed to `window.dataLayer` by `src/scripts/site.ts`. In GTM, **one trigger** catches them all, and **one GA4 Event tag** forwards each to GA4 under its own name, with its parameters. GTM remembers every value pushed to the dataLayer, so `track()` clears the parameters of the other events (the `FIELDS` list in `site.ts`) on each push; without that, a `cta_click` would also carry the `promo_id` of an earlier `promo_click`.
- **Outbound clicks** (demo.korzh.com, GitHub and other sites) are not sent by the blog. GA4 records them itself, as the `click` event of enhanced measurement.

### Events the blog sends

| Event | When it is sent | Parameters |
|---|---|---|
| `promo_view` | A promo card stays at least 50% visible for 1 second. Once per card per page view. | `promo_id`, `promo_slot` |
| `promo_click` | A link inside a promo card is clicked. | `promo_id`, `promo_slot` |
| `search` | A search in the search dialog (Ctrl+K), once per query: after a 1.5 s pause in typing, when a result is opened, or when the dialog is closed. Only queries of 2 or more characters count. | `search_term`, `search_results` |
| `search_result_click` | A search result is opened. | `search_term`, `link_url` |
| `cta_click` | A call-to-action button that is not a promo is clicked. Today that is "Try EasyQuery" in the header. | `cta_id`, `link_url` |

### Parameter values

| Parameter | Value | Meaning |
|---|---|---|
| `promo_id` | `eq-try` | The EasyQuery promo. |
| | `ersk-start` | The EasyReport Starter Kit promo (list pages only). |
| | `loc-intro` | The Localizer promo. Each promo's `id` in `src/data/promos.mjs`. |
| `promo_slot` | `rail` | Right column of a post, desktop (1080px and wider). |
| | `inline` | Card after the article's introduction, below 1080px. |
| | `next-steps` | "Next steps" box at the end of a post. |
| | `list` | Wide card on the list pages: one of the `listPromos` in `promos.mjs`, picked at random on each page view. |
| `cta_id` | `header` | "Try EasyQuery" in the top bar. |
| | `mobile-menu` | "Try EasyQuery" in the phone menu (☰). |
| `search_term` | What the visitor typed, trimmed | |
| `search_results` | A number; `0` = nothing found | Zero-result queries are topics to write about; they feed the Content Conveyor's gather step. |
| `link_url` | The clicked link's URL | |

Promo links also carry UTM tags (`utm_source=blog`, `utm_medium=promo`, `utm_campaign=<promo_id>`, `utm_content=<promo_slot>`). The product pages therefore see where a visit came from, even without these events.

### Configuration in GTM (container `GTM-KWL8N67`)

| Kind | Name | Settings |
|---|---|---|
| Built-in variable | `Event` | Enabled (Utilities group) |
| Data Layer Variable | `DLV - promo_id` | Data Layer Variable Name `promo_id`, Version 2 |
| Data Layer Variable | `DLV - promo_slot` | `promo_slot` |
| Data Layer Variable | `DLV - search_term` | `search_term` |
| Data Layer Variable | `DLV - search_results` | `search_results` |
| Data Layer Variable | `DLV - link_url` | `link_url` |
| Data Layer Variable | `DLV - cta_id` | `cta_id` |
| Trigger (Custom Event) | `CE - blog events` | Event name `^(promo_view\|promo_click\|search\|search_result_click\|cta_click)$`, regex matching on, fires on all custom events |
| Tag (GA4 Event) | `GA4 - blog events` | Measurement ID = the korzh.com stream's `G-…`; Event Name `{{Event}}`; six event parameters, one per Data Layer Variable above, under the same names; triggered by `CE - blog events` |

### Configuration in GA4 (korzh.com property)

| Where | What | Settings |
|---|---|---|
| Custom definitions → Custom dimensions | Promo ID | Scope Event, parameter `promo_id` |
| | Promo slot | Scope Event, parameter `promo_slot` |
| | CTA ID | Scope Event, parameter `cta_id` |
| | Search results | Scope Event, parameter `search_results` |
| Data display → Events → Key events | `promo_click`, `cta_click` | Marked as key events: the blog → product steps |
| Data streams → web stream → Enhanced measurement | Outbound clicks | On |

`search_term` needs no custom dimension: GA4 has a built-in "Search term" dimension for the recommended `search` event.

### What to look at

The modernization plan compares these after 60 days against the baseline from before the redesign:
- **Promo click-through rate**, by promo and slot: `promo_click` ÷ `promo_view`. A slot that stays under about 0.3% is a candidate to drop.
- **Zero-result searches:** `search` with *Search results* = 0, by *Search term*.
- **Blog → product:** `promo_click` and `cta_click`, followed by the trial dialog on the product page.

To view them, use GA4 **Explore → Free form**: rows *Event name*, *Promo ID*, *Promo slot* (or *Search term*, *Search results*), with the metric *Event count*.

---

## Part 2. How to set it up, add or change it

Section A is the first setup, and also how to rebuild the configuration if it is lost. Section B has recipes for the usual changes. Throughout:
- **GA4 before GTM.** GA4 doesn't fill in custom dimensions for data collected before the dimension existed.
- **Preview before Publish.** Nothing in GTM is live until you publish it (sections C and D).

### A. First setup

#### In GA4 (analytics.google.com)

**A1. Find the Measurement ID.** Go to Admin (gear icon, bottom left) → **Data collection and modification → Data streams**, then click the korzh.com web stream. Copy the **Measurement ID** (`G-XXXXXXXXXX`).

**A2. Turn on outbound clicks.** On the same stream page, click the gear next to **Enhanced measurement**. Make sure **Outbound clicks** is on, then **Save**.

**A3. Create the custom dimensions.** Go to Admin → **Data display → Custom definitions → Create custom dimension**. Do this once per custom-dimension row of the GA4 table in Part 1:
- **Dimension name:** for example `Promo ID`
- **Scope:** Event
- **Event parameter:** for example `promo_id`. Type it in if it isn't in the list yet.
- **Save**

**A4. Mark the key events — after publishing.** GA4 lets you mark a custom event as a key event only once it has received it, so do this step after D:
1. On the live blog, open a post, click the button in the EasyQuery promo card, then click **Try EasyQuery** in the header.
2. Wait until `promo_click` and `cta_click` appear in Admin → **Data display → Events** (the *Recent events* tab). **Reports → Realtime** shows them within minutes; the Events list can take up to 24 hours.
3. Click the star (☆, *Mark as key event*) on both rows. Leave the default value unset and the counting method at *once per event*.

Don't use **New key event** for these. If it asks you to *choose how to create an event*, with `page_view` and a URL, that is the flow for creating a new, derived event. Cancel it.

#### In GTM (tagmanager.google.com, container GTM-KWL8N67)

**A5. Enable the Event variable.** Go to **Variables → Built-In Variables → Configure** and tick **Event** under *Utilities*. It is usually on already.

**A6. Create the Data Layer Variables.** Go to **Variables → User-Defined Variables → New → Variable Configuration → Data Layer Variable**. Do this once per Data Layer Variable in the GTM table in Part 1:
- **Name** (at the top of the dialog): for example `DLV - promo_id`
- **Data Layer Variable Name:** for example `promo_id`
- **Data Layer Version:** Version 2
- **Save**

**A7. Create the trigger.** Go to **Triggers → New → Trigger Configuration → Custom Event**:
- **Event name:** `^(promo_view|promo_click|search|search_result_click|cta_click)$`
- Tick **Use regex matching**.
- **This trigger fires on:** All Custom Events.
- **Name:** `CE - blog events`, then **Save**.

**A8. Create the tag.** Go to **Tags → New → Tag Configuration → Google Analytics → Google Analytics: GA4 Event**:
- **Measurement ID:** the `G-…` from A1. If the container already has a constant variable for it, use that instead.
- **Event Name:** `{{Event}}`. Click the brick icon and pick *Event*.
- **Event Parameters → Add parameter:** add one row per parameter, with the event parameter's name on the left and its variable on the right:

  | Event Parameter | Value |
  |---|---|
  | `promo_id` | `{{DLV - promo_id}}` |
  | `promo_slot` | `{{DLV - promo_slot}}` |
  | `search_term` | `{{DLV - search_term}}` |
  | `search_results` | `{{DLV - search_results}}` |
  | `link_url` | `{{DLV - link_url}}` |
  | `cta_id` | `{{DLV - cta_id}}` |

- **Triggering:** `CE - blog events`.
- **Name:** `GA4 - blog events`, then **Save**.

Each event fills only the parameters it has; the rest stay empty, which is fine.

**A9.** Test (section C), publish (section D), then mark the key events (A4).

### B. Common changes

**A new promo, or a new slot for an existing one.**
- GTM and GA4: nothing to do. The new `promo_id` or `promo_slot` value shows up in the same dimensions by itself.
- Code: add the promo to `src/data/promos.mjs` with a new, stable `id`. Add the value to the parameter table in Part 1.

**A new call-to-action button.**
- GTM and GA4: nothing to do.
- Code: add `data-cta="<id>"` to the link, for example `data-cta="footer"`. `site.ts` sends `cta_click` for every `a[data-cta]`. Add the value to the `cta_id` rows in Part 1.

**A new event**, for example `newsletter_signup` with a parameter `form_slot`:
1. **Code:** push it with `track("newsletter_signup", { form_slot: "end-of-article" })` in `src/scripts/site.ts`, and add `form_slot` to the `FIELDS` list there so that other events clear it. Then list it in the comment in `src/components/Analytics.astro` and in the event table in Part 1.
2. **GA4:** if `form_slot` should be usable in reports, create a custom dimension for it (A3). If the event is a conversion, add it as a key event (A4).
3. **GTM, variable:** create `DLV - form_slot` (A6).
4. **GTM, trigger:** open `CE - blog events` and add the name to the regex:
   `^(promo_view|promo_click|search|search_result_click|cta_click|newsletter_signup)$`
5. **GTM, tag:** open `GA4 - blog events` and add the parameter row `form_slot` → `{{DLV - form_slot}}`.
6. Test (C), then publish (D). Update the GTM and GA4 tables in Part 1.

**A new parameter on an existing event.** Follow steps 1, 2, 3, 5 and 6 above; the trigger doesn't change.

**Renaming an event or a parameter.** Treat it as adding the new one and removing the old one. GA4 keeps the history under the old name, so avoid renames where you can.

**Removing an event.**
1. Take it out of the code and out of the trigger's regex.
2. In GA4, archive its custom dimension if nothing else uses it: Custom definitions → ⋮ → Archive.
3. Remove it from the tables in Part 1.

### C. Testing (GTM Preview)

1. In GTM click **Preview**, enter `https://korzh.com/blog/` and click **Connect**. The blog opens in a new window, with Tag Assistant in another tab.
2. In the blog window:
   - **Promos:** open a post at desktop width and scroll until the right-column EasyQuery card has been in view for a second. That gives **promo_view**; clicking its button gives **promo_click**.
   - **Search:** press **Ctrl+K**, type `filter` and wait 2 seconds. That gives **search**, with `search_results` above 0. Type `zzzz` instead and wait, for **search** with `search_results` = 0. Opening a result gives **search_result_click**.
   - **CTA:** click **Try EasyQuery** in the header, for **cta_click** with `cta_id` = `header`.
3. In Tag Assistant, click each event in the left column. **GA4 - blog events** must be under *Tags Fired*, and its parameters must have the expected values.
4. In GA4, go to Admin → **Data display → DebugView**. The same events should appear within a minute or so, with their parameters.

If an event is in the left column but the tag did not fire, its name is missing from the trigger's regex. If the tag fired but a parameter is empty, check the spelling of that Data Layer Variable's name.

### D. Publishing

In GTM click **Submit**, enter a **Version name** (for example `Blog events`) and click **Publish**. GA4 reports fill in over 24–48 hours; DebugView and the Realtime report show the events right away.
