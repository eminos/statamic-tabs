# Statamic Tabs

**Tabs anywhere you have fields.** Add a Tab field to an entry, a sidebar, a Replicator or Bard set, a Group or a fieldset, and every field after it lands in that tab. Your data stays exactly where it was: tabs only change how the form looks.

**📖 [Documentation](https://eminos.github.io/statamic-tabs/)** · [Getting started](https://eminos.github.io/statamic-tabs/guide/getting-started) · [Tab rows & nesting](https://eminos.github.io/statamic-tabs/guide/tab-rows)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/public/screenshots/hero-dark.webp">
  <img src="docs/public/screenshots/hero.webp" alt="An entry form split into tabs, with a nested row of tabs inside the Content tab.">
</picture>

## Install

```bash
composer require eminos/statamic-tabs
```

Requires PHP 8.3+ and Statamic 6. Add a **Tab** field wherever a tab should start.

| Statamic version | Add-on version | Branch |
| --- | --- | --- |
| Statamic 3, 4, 5 | `1.x` | [`1.x`](https://github.com/eminos/statamic-tabs/tree/1.x) |
| Statamic 6 | `2.x` | `main` |

## Features

<table>
<tr>
<td width="33%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="docs/public/screenshots/cards/anywhere-dark.webp"><img src="docs/public/screenshots/cards/anywhere.webp" alt="Tabs inside a Bard set"></picture>

**Anywhere you have fields**<br>
Entries, terms, globals, the sidebar, Replicator and Bard sets, Groups, stacked Grids and fieldsets. Field values are saved as usual, nothing is nested.<br>
[Where tabs work →](https://eminos.github.io/statamic-tabs/guide/where-tabs-work)
</td>
<td width="33%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="docs/public/screenshots/cards/rows-dark.webp"><img src="docs/public/screenshots/cards/rows.webp" alt="Two separate rows of tabs on one form"></picture>

**Several tab rows**<br>
Start a new row of tabs anywhere, for example at the first tab of each imported fieldset.<br>
[Tab rows →](https://eminos.github.io/statamic-tabs/guide/tab-rows)
</td>
<td width="33%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="docs/public/screenshots/cards/nested-dark.webp"><img src="docs/public/screenshots/cards/nested.webp" alt="A nested row of tabs inside a Content tab"></picture>

**Nested tabs**<br>
Put a row of tabs inside another tab. The next tab that isn't nested continues the outer row.<br>
[Nested tabs →](https://eminos.github.io/statamic-tabs/guide/tab-rows#nested-tabs)
</td>
</tr>
<tr>
<td width="33%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="docs/public/screenshots/cards/tabs-end-dark.webp"><img src="docs/public/screenshots/cards/tabs-end.webp" alt="Fields continuing below a row of tabs after a Tabs End field"></picture>

**End a row with Tabs End**<br>
A Tabs End field closes the current row, so the fields after it aren't swallowed by the last tab. Perfect at the end of a fieldset.<br>
[Tabs End →](https://eminos.github.io/statamic-tabs/guide/tab-rows#tabs-end)
</td>
<td width="33%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="docs/public/screenshots/cards/validation-dark.webp"><img src="docs/public/screenshots/cards/validation.webp" alt="Tabs marked red because they contain fields with errors"></picture>

**Errors you can find**<br>
After a failed save, tabs that contain invalid fields turn red, also inside Replicator and Bard sets.<br>
[Conditions & validation →](https://eminos.github.io/statamic-tabs/guide/conditions-and-validation)
</td>
<td width="33%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="docs/public/screenshots/cards/icons-dark.webp"><img src="docs/public/screenshots/cards/icons.webp" alt="Tabs with icons"></picture>

**Icons and conditions**<br>
Give tabs a Statamic or Iconify icon, instructions, and show or hide them with conditions like any other field.<br>
[Icons →](https://eminos.github.io/statamic-tabs/guide/icons)
</td>
</tr>
</table>

## Usage

Add a **Tab** field where a tab should start. Every field after it belongs to that tab, up to the next Tab field. Add a **Tabs End** field to stop the tabs and show the following fields normally again.

```yaml
-
  handle: content_tab
  field:
    type: tab
    display: Content
-
  handle: body
  field:
    type: bard
-
  handle: seo_tab
  field:
    type: tab
    display: SEO
    tab_icon: magnifying-glass
-
  handle: meta_title
  field:
    type: text
-
  handle: tabs_end
  field:
    type: tabs_end
```

Fieldsets can bring their own tabs. Set an option per import with Statamic's import `config`:

```yaml
-
  import: button
  config:
    button_tab:
      tab_new_row: true
```

Every option is in the [configuration reference](https://eminos.github.io/statamic-tabs/reference/configuration). See also [troubleshooting](https://eminos.github.io/statamic-tabs/reference/troubleshooting) and the [changelog & upgrade guide](https://eminos.github.io/statamic-tabs/changelog).

## Development

```bash
npm run build        # build the add-on assets into dist/
npm run docs:dev     # docs site (VitePress, in docs/); run `npm --prefix docs install` once first
```

## License

The MIT License (MIT). Please see [License File](LICENSE.md) for more information.

Made with fruit by [kiwikiwi](https://kiwikiwi.se).
