# Changelog

All notable changes to this project will be documented in this file.

## v2.1.0 (2026-12-01)

A rewrite of how tabs are rendered. Fields are no longer moved around in the page: the add-on reads Statamic's field list and shows or hides fields in place. Tabs appear instantly on load, and the class of bugs caused by moving fields is gone. Blueprints need no changes.

**New**

- **Tab rows**: "Start a new tab row" starts a separate row of tabs, for example at the first tab of an imported fieldset ([#5](https://github.com/eminos/statamic-tabs/issues/5))
- **Nested tabs**: "Nested tab" puts a row of tabs inside the preceding tab ([#5](https://github.com/eminos/statamic-tabs/issues/5))
- **Tabs End** fieldtype: ends the current tab row so the fields after it aren't added to the last tab, with an "End all tab rows (including nested)" option
- Tabs that contain fields with validation errors are marked, including inside Replicator and Bard sets
- When a field in a tab hidden by its conditions has an error, an extra error toast names the field and the tab
- The selected tab is kept when opening Live Preview, per localization, and follows Bard and Replicator sets when they're reordered

**Fixed**

- Reordering Bard sets no longer mixes up fields between sets, leaves fields outside their tabs or shows stale tab labels ([#6](https://github.com/eminos/statamic-tabs/issues/6))
- Switching locales no longer leaves bare tab labels or duplicate tabs, also when a localization uses a different blueprint ([#7](https://github.com/eminos/statamic-tabs/issues/7))
- A tab hidden by a condition no longer leaves its label behind, and the active tab falls back to the first visible one
- Tab instructions show under the tab bar for the active tab
- Deleting a Bard set no longer shows a "Re-initializing tabs" overlay on the other sets
- Tab fields in a table-mode Grid no longer freeze the page; tab columns are hidden there
- Tabs with "reserve space when hidden" are hidden properly
- The tab indicator no longer slides in when a hidden row of tabs is shown again

**Changed**

- Fields inside a tab keep Statamic's normal grid layout and widths
- The add-on's internal markup changed: the old `.main-tab`, `.tabpanel`, `.super-invisible` classes and `#tab-content-…` panels no longer exist. Only relevant if you wrote custom CSS or JavaScript against them

## v2.0.1 (2026-01-20)

- Fix tabs hidden by a condition still showing in the tab bar

## v2.0.0 (2026-01-19)

- Statamic 6 support (Vue 3)

## v1.2.0 (2024-05-09)

- Statamic 5 support
- Translatable tab names ([#4](https://github.com/eminos/statamic-tabs/pull/4)), thanks [@JelleGroenendal](https://github.com/JelleGroenendal)

## v1.1.0 (2023-12-19)

- Fix tab field instructions
- Fix a visual glitch when adding new sets ([#2](https://github.com/eminos/statamic-tabs/issues/2))

## v1.0.0 (2023-09-27)

- Initial release
