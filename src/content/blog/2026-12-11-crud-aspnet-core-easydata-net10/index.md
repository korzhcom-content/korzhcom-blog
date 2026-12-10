---
title: "CRUD in ASP.NET Core with EasyData 1.7: .NET 11 and skins"
description: Admin CRUD pages over an EF Core DbContext with EasyData 1.7 on .NET 8, 10 or 11, from setup to hiding data, securing the API and styling it with skins.
slug: crud-aspnet-core-easydata-net10
date: 2026-12-11
authors: [korzh]
tags: [ASP-NET-CORE, ENTITY-FRAMEWORK, CRUD, EASYDATA]
product: easyquery
image: ./cover.png
imageAlt: Data tables in several skins (light, warm and dark), an edit form, a bar and line chart, a donut chart and a row of skin color swatches
---

Every line-of-business app needs the same thing at some point: pages where someone can list, search, add, edit and delete the rows of a dozen tables. Nobody wants to write them, scaffolding gives you a pile of files per entity that drift away from the model, and the result still has no paging or search. In 2021 we wrote about [EasyData](https://github.com/KorzhCom/EasyData), our open-source library that builds those pages from your `DbContext` at runtime. That post targeted EasyData 1.2.2 on .NET Core 3.1 and .NET 5. EasyData 1.7.0 came out on December 4, 2026, with .NET 11 support and a supported way to make the generated pages look like the rest of your app: skins. This is the up-to-date version of that post.

## What changed since 2021

Five years of releases, in the order you would run into them:

- **New .NET versions, as they shipped.** .NET 6 support came in November 2021, together with `DateOnly` and `TimeOnly` properties. .NET 8 followed in EasyData 1.4.19 (November 2023), .NET 9 in 1.5.7 (December 2024), .NET 10 in 1.5.10 (January 2026), and .NET 11 in 1.7.0. The 1.7.0 packages ship builds for `netstandard2.0`, `net6.0`, `net8.0`, `net10.0` and `net11.0`; on `net11.0` the EF Core package depends on EF Core 11.
- **Hosting.** `MapEasyData` is called on the app in `Program.cs`, not inside `UseEndpoints` in a `Startup` class. The old form still works where you still have a `Startup`.
- **Configuration in code.** `Skip`, property filters and the `CustomizeModel` fluent API arrived in 1.4.0 (December 2021). In 2021, attributes on the model were the only option.
- **The grid.** 1.6.0 added sorting by clicking a column header and resizing columns by dragging, and switches to the mobile layout only on touch devices instead of on any narrow window.
- **Skins and density.** New in 1.7.0: eight built-in skins and a Compact density for the grid, dialogs and forms. More on these [below](#crud-in-style).
- **A fix you may have been waiting for.** Before 1.7.0, `DateOnly` and `TimeOnly` properties came out as `Unknown` in the `net8.0` and `net10.0` packages. They now get the right data types.

## What you get

Three pieces, and none of them is generated code you have to maintain:

- **A metadata model**, read from your `DbContext` when the app starts: entities, properties, types, keys and relations.
- **A REST endpoint** (`/api/easydata` by default) that serves the model and does fetch, create, update and delete through the same `DbContext`.
- **A JavaScript UI** that reads the model and renders a list of entities, a paged and searchable grid per entity, edit and create dialogs, and lookup dialogs for foreign keys.

Add a property to an entity class and it shows up in the grid and the edit dialog on the next start. The CRUD pages follow the model instead of being copied from it.

## Setup

Two NuGet packages, both 1.7.0:

```powershell
dotnet add package EasyData.AspNetCore
dotnet add package EasyData.EntityFrameworkCore.Relational
```

The same code runs on .NET 8, 10 and 11. Our example targets .NET 10 and has a `Customer`, an `Order` and an `ApiKey` table, on SQLite with EF Core 10. The endpoint goes into `Program.cs`, next to whatever the app already maps:

```csharp
// excerpt
using EasyData.Services;

app.MapEasyData(options => {
    options.UseDbContext<AppDbContext>();
});

app.MapRazorPages();
```

The UI needs one catch-all page. With Razor Pages it is a single `.cshtml` file; with MVC, a controller action and a view with the same content:

```html
@page "/easydata/{**entity}"
<link rel="stylesheet" href="https://cdn.korzh.com/ed/1.7.0/easydata.min.css" />

<div id="EasyDataContainer"></div>

<script src="https://cdn.korzh.com/ed/1.7.0/easydata.min.js"></script>
<script>
    window.addEventListener('load', function () {
        new easydata.crud.EasyDataViewDispatcher().run();
    });
</script>
```

`{**entity}` matters: `/easydata` shows the list of entities, `/easydata/Order` the grid of orders, and the dispatcher reads the entity from the URL. Its options set a different API endpoint, a different container, or a `rootEntity` that skips the list and opens one entity's grid directly. Keep the version in the CDN URL equal to the version of the NuGet packages, so the client and the server stay in step when you upgrade.

Run the app, open `/easydata/Order`, and you have a grid with search, paging and an edit dialog in which foreign keys, such as the order's customer, appear as lookup fields.

![The Orders grid in the Slate Teal skin: a search box above a table of orders with Edit and Delete links on every row](./images/orders-grid-slate-teal.jpg)

![The Edit Order dialog in the same Slate Teal skin, with the fields of the order and, at the bottom, the Customer and Employee lookup fields](./images/edit-dialog-slate-teal.jpg)

## Leaving data out

By default every entity in the `DbContext` becomes a page and every mapped property a column. In a real model that is too much: an `ApiKey` table has no business in an admin UI, and neither does a customer's phone number if support should not see it.

There are two ways to say so, and you can mix them. The first is in `Program.cs`, without touching the model classes:

```csharp
// excerpt
app.MapEasyData(options => {
    options.UseDbContext<AppDbContext>(loader => {
        loader.Skip<ApiKey>();                // the whole entity
        loader.Skip<Customer>(c => c.Phone);  // one or more properties

        loader.CustomizeModel(model => {
            model.Entity<Customer>()
                .SetDisplayName("Client")
                .SetDisplayNamePlural("Clients");

            model.Entity<Order>()
                .Attribute(o => o.Freight)
                    .SetShowInLookup(true);
        });
    });
});
```

`Skip` removes things from the model before anything else sees it; `CustomizeModel` adjusts what is left: names, descriptions, display formats, whether a field is editable, and in which views it appears (`SetShowOnView`, `SetShowOnEdit`, `SetShowOnCreate`, `SetShowInLookup`). If you customize an entity you have skipped, nothing happens and nothing throws, so the two can be written independently.

The second way is attributes on the model:

```csharp
// excerpt
public class Order
{
    public int Id { get; set; }

    [MetaEntityAttr(DisplayName = "Placed", DisplayFormat = "{0:yyyy-MM-dd}", Editable = false)]
    public DateTime OrderDate { get; set; } = DateTime.UtcNow;

    [MetaEntityAttr(DisplayFormat = "{0:C2}")]
    public decimal Freight { get; set; }
    // ...
}

public class Customer
{
    // ...
    [MetaEntityAttr(Enabled = false)]
    public string? InternalNotes { get; set; }
}
```

Display formats use the same `{0:...}` syntax as `string.Format`, so `{0:C2}` shows a currency with two decimals. `Editable = false` keeps the field in the edit dialog but read-only, which is what you want for a date set when the order is placed.

One thing we found while writing this post: our README hid a property with `[MetaEntityAttr(false)]`, and up to 1.6 that line did not compile, because the attribute had no constructor with a parameter. 1.7.0 adds one, so both `[MetaEntityAttr(false)]` and `[MetaEntityAttr(Enabled = false)]` work now. If you are still on an older version, use the second.

Which of the two ways should you use? Attributes put a reference to EasyData into your domain project. If you keep the domain free of infrastructure, as Clean Architecture asks, use `Skip` and `CustomizeModel` and keep all of it in the web project.

## Who may use it

The 2021 post did not mention security at all, and it should have. The endpoint can create, change and delete any row of any entity left in the model. On a public site, an unprotected `/api/easydata` is a hole.

`MapEasyData` returns an `IEndpointConventionBuilder`, so it is protected like any other endpoint in ASP.NET Core:

```csharp
// excerpt
app.MapEasyData(options => {
    options.UseDbContext<AppDbContext>();
})
.RequireAuthorization();
```

Pass a policy name to `RequireAuthorization` to limit it to a role. In the example app, with cookie authentication, an anonymous request to the API is redirected to the login page instead of getting data. Protect the catch-all page as well (`[Authorize]` on it), so users meet the login before the UI loads, not after its first request fails.

`Skip` is part of the security story too: a property that is skipped is not in the model the API serves, so it cannot be read or written through it.

## CRUD in style

Until 1.7.0, the generated pages had one look. It was neutral enough, but it was not your app's look, and the only way to change it was to override EasyData's CSS rule by rule. In 1.7.0 the grid, dialogs, forms, date and time pickers and the entity list take their colors, fonts, corner radii and sizes from `--ed-*` CSS variables, and the library ships eight skins built on them:

| Light | Dark |
|-------|------|
| Clarity, Editorial Sage, Soft Mint, Slate Teal, Hacker Press | Slate Teal Night, Espresso, Hacker Press Night |

All eight meet WCAG AA contrast. A skin is one more stylesheet after `easydata.min.css`, plus an attribute on `<html>`, typically in your layout:

```html
<html data-ed-skin="slate-teal">
<head>
    <link rel="stylesheet" href="https://cdn.korzh.com/ed/1.7.0/easydata.min.css" />
    <link rel="stylesheet" href="https://cdn.korzh.com/ed/1.7.0/skins/easydata.skin.slate-teal.min.css" />
```

The attribute goes on `<html>` rather than on the container, because dialogs and the date picker are added at the end of `<body>`. Without the attribute, the pages look exactly as they did before 1.7.0, so upgrading changes nothing until you ask for it.

**Density** is the second setting. Admin users often want more rows on the screen than a public-facing page would show. `data-ed-density="compact"` on the same `<html>` element gives smaller rows, controls and padding. It works with every skin and with the default look:

```html
<html data-ed-skin="slate-teal" data-ed-density="compact">
```

![The same Orders grid in the dark Slate Teal Night skin with the Compact density: shorter rows, so fifteen orders and the pager fit on the screen](./images/orders-grid-compact.jpg)

**Switching at run time.** If users should pick their own look, there is an API for it in `easydata.ui`:

```javascript
easydata.ui.applySkin({
    skin: 'espresso',          // null for the default look
    density: 'compact',        // or 'comfortable'
    baseUrl: 'https://cdn.korzh.com/ed/1.7.0/skins/'
});

easydata.ui.getSkin();         // { skin: 'espresso', density: 'compact' }
easydata.ui.builtInSkins;      // [{ id, name, mode: 'light' | 'dark' }, ...]
```

`applySkin` loads the new stylesheet before switching, so the page never shows unstyled, and every grid on the page measures its columns and row height again. It does not save anything: remembering the user's choice (in `localStorage`, or in their profile) is up to your page. An `ed-skin-changed` event fires on `document` after every change, if other parts of the page should follow. The Razor Pages and MVC samples in the EasyData repository have a skin and density picker in the navbar that does exactly this.

Two details save some time. The skins name their fonts (Inter, DM Sans and Fraunces, Outfit, IBM Plex Mono and VT323) with system fallbacks, but do not load them, so add the ones you use from Google Fonts or your own server. And if none of the eight matches your brand, a skin is only a set of `--ed-*` variables under `:root[data-ed-skin="your-id"]`: copy one of the files in `easydata.js/packs/ui/assets/css/skins/` and change the values.

## From CRUD to user-built queries

EasyData answers "let an admin edit the tables". Sooner or later someone asks for the next thing: "let users build their own reports". That is a different problem. The user picks the fields and the conditions, and the server turns them into SQL under that user's permissions.

That is what [EasyQuery](https://korzh.com/easyquery) does, and it is built on EasyData's metadata model. The setup looks familiar: `MapEasyQuery` in `Program.cs`, the same `UseDbContext<AppDbContext>()` to read the model, and filters and attributes to restrict what users see. On top of that model it adds what a data-driven app needs once the CRUD pages are done:

- **Filtering a list by the user's own conditions**, such as "orders over 500 placed in March by customers in Germany", built in the browser instead of coded as one more search form.
- **Advanced search and ad-hoc reports**: the user also chooses the columns, the sorting and totals (count, sum, average), and the query runs as SQL against SQL Server, PostgreSQL, MySQL, SQLite or Oracle.
- **Saved queries**: users keep their reports and open them again; where they are stored is up to a query store you plug in.
- **Export** of the result to CSV and Excel.
- **Per-user rules** set on the server, before the SQL is built: for example, every query a user runs is limited to that user's own rows.

Our samples show these as separate apps: data filtering, advanced search and ad-hoc reporting. We walked through adding the query builder to an existing app in [Adding a visual query builder to an existing ASP.NET Core app](/blog/adding-visual-query-builder-to-existing-aspnet-core-app), and the [ad-hoc reporting demo](https://demo.korzh.com/adhoc-reporting) lets you build a report on a model like the one in this post.

## Star it, and tell us what is missing

The complete code of this post is a single .NET 10 project. EasyData itself is open source under the MIT license, [on GitHub](https://github.com/KorzhCom/EasyData). If it saved you from writing a dozen admin pages, give the repository a star: that is how other developers find it. And if something is missing (a field type, a dialog, a skin you would like to see), [open an issue](https://github.com/KorzhCom/EasyData/issues) with your suggestion.
