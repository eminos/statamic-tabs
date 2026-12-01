---
layout: home
title: Statamic Tabs
titleTemplate: Tabs anywhere you have fields in Statamic

hero:
  name: Statamic 6 add-on
  text: Tabs <span class="kk-mark">anywhere</span> you have fields.
  tagline: Add a Tab field to an entry, a sidebar, a Replicator or Bard set, a Group or a fieldset, and every field after it lands in that tab. Your data stays exactly where it was.
  image:
    light: { src: /screenshots/hero.webp, width: 1600, height: 1297, loading: lazy }
    dark: { src: /screenshots/hero-dark.webp, width: 1600, height: 1296, loading: lazy }
    alt: A product entry split into Content, Media, Shipping and SEO tabs, with a nested row of Description, Specifications and FAQ tabs inside Content, and Pricing and Stock tabs in the sidebar.
  actions:
    - theme: brand
      text: Get started
      link: /guide/getting-started
    - theme: alt
      text: ▶ See it in action
      link: '#only-the-form-changes'
    - theme: alt
      text: Tab rows & nesting
      link: /guide/tab-rows
    - theme: alt
      text: GitHub
      link: https://github.com/eminos/statamic-tabs

features:
  - title: Anywhere you have fields
    icon:
      light: { src: /screenshots/cards/anywhere.webp, loading: lazy }
      dark: { src: /screenshots/cards/anywhere-dark.webp, loading: lazy }
      alt: "A Bard set with Content, Button, Style and Advanced tabs, and a Group field with Search and Social tabs"
      width: 800
      height: 800
    details: Entries, terms, globals, the sidebar, Replicator and Bard sets, Groups, stacked Grids and fieldsets. Field values are saved as usual, nothing is nested.
    link: /guide/where-tabs-work
    linkText: Where tabs work
  - title: Several tab rows
    icon:
      light: { src: /screenshots/cards/rows.webp, loading: lazy }
      dark: { src: /screenshots/cards/rows-dark.webp, loading: lazy }
      alt: "A landing page with a Hero text / Hero image row of tabs and a separate Button / Style / Advanced row below it"
      width: 800
      height: 800
    details: Start a new row of tabs anywhere, for example at the first tab of each imported fieldset.
    link: /guide/tab-rows#tab-rows
    linkText: Tab rows
  - title: Nested tabs
    icon:
      light: { src: /screenshots/cards/nested.webp, loading: lazy }
      dark: { src: /screenshots/cards/nested-dark.webp, loading: lazy }
      alt: "A Description / Specifications / FAQ row of tabs inside the Content tab"
      width: 800
      height: 800
    details: Put a row of tabs inside another tab. The next tab that isn't nested continues the outer row.
    link: /guide/tab-rows#nested-tabs
    linkText: Nested tabs
  - title: End a row with Tabs End
    icon:
      light: { src: /screenshots/cards/tabs-end.webp, loading: lazy }
      dark: { src: /screenshots/cards/tabs-end-dark.webp, loading: lazy }
      alt: "The Advanced tab of a Button row, and a Show newsletter signup toggle below it that stays visible outside the tabs"
      width: 800
      height: 800
    details: A Tabs End field closes the current row, so the fields after it aren't swallowed by the last tab. Perfect at the end of a fieldset.
    link: /guide/tab-rows#tabs-end
    linkText: Tabs End
  - title: Errors you can find
    icon:
      light: { src: /screenshots/cards/validation.webp, loading: lazy }
      dark: { src: /screenshots/cards/validation-dark.webp, loading: lazy }
      alt: "The Media and SEO tabs in red with a dot after a failed save"
      width: 800
      height: 800
    details: After a failed save, tabs that contain invalid fields turn red, also inside Replicator and Bard sets and nested rows.
    link: /guide/conditions-and-validation#validation-errors
    linkText: Validation
  - title: Icons and conditions
    icon:
      light: { src: /screenshots/cards/icons.webp, loading: lazy }
      dark: { src: /screenshots/cards/icons-dark.webp, loading: lazy }
      alt: "Three rows of tabs with icons, one of them an Instagram icon from Iconify"
      width: 800
      height: 800
    details: Give tabs a Statamic or Iconify icon and instructions, and show or hide them with conditions like any other field.
    link: /guide/icons
    linkText: Icons & instructions
---

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useData, withBase } from 'vitepress'

// The demo video has a dark twin (`-dark` suffix). Sources are set on the client
// so they follow the theme switch; SSR renders an empty frame.
const { isDark } = useData()
const demoVideo = ref(null)
const reducedMotion = ref(false)

function loadDemoVideo() {
  const video = demoVideo.value
  if (!video) return
  const suffix = isDark.value ? '-dark' : ''
  video.muted = true
  video.poster = withBase(`/media/tabs-demo-poster${suffix}.webp`)
  video.replaceChildren(
    ...['webm', 'mp4'].map((ext) => {
      const source = document.createElement('source')
      source.src = withBase(`/media/tabs-demo${suffix}.${ext}`)
      source.type = `video/${ext}`
      return source
    }),
  )
  video.load()
  if (!reducedMotion.value) video.play().catch(() => { reducedMotion.value = true })
}

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  loadDemoVideo()
})

watch(isDark, loadDemoVideo)
</script>

<div class="kk-home-section">
<div class="kk-split">
<div>

<span class="kk-eyebrow">Install</span>

## One composer command

<p class="kk-lead">Requires PHP 8.3+ and Statamic 6. Then add a <strong>Tab</strong> field wherever a tab should start. There is nothing to publish or configure.</p>

```bash
composer require eminos/statamic-tabs
```

Using Statamic 3, 4 or 5? Use the [`1.x` branch](https://github.com/eminos/statamic-tabs/tree/1.x).

</div>
<div>

<span class="kk-eyebrow">In your blueprint</span>

## A tab is just a field

<p class="kk-lead">Every field after a Tab field belongs to that tab, up to the next one. A <a href="./guide/tab-rows#tabs-end">Tabs End</a> field shows the following fields normally again.</p>

```yaml
- handle: content_tab
  field: { type: tab, display: Content }
- handle: body
  field: { type: bard, display: Body }
- handle: seo_tab
  field: { type: tab, display: SEO, tab_icon: search-magnifying-glass }
- handle: meta_title
  field: { type: text, display: Meta title }
- handle: end_tabs
  field: { type: tabs_end }
```

</div>
</div>
</div>

<div class="kk-home-section">

<span class="kk-eyebrow">See it in action</span>

## Only the form changes

<p class="kk-lead">Tabs only change how the form looks. Fields stay where Statamic put them, so values are saved, localized and validated exactly as before.</p>

<div class="kk-live">
<figure class="kk-media kk-media-video">
<video ref="demoVideo" :controls="reducedMotion" muted loop playsinline preload="metadata" width="830" height="900" aria-label="Screen recording: clicking through the Content, Media and SEO tabs of a product, then the nested Specifications and FAQ tabs, then switching the product type to Digital, which swaps the Shipping tab for a Download tab">
</video>
</figure>
<div class="kk-live-text">

### Built for real blueprints

Tab rows, nested tabs and conditions work together, in the main form and inside sets.

<ul class="kk-checklist">
<li>The selected tab is kept through Live Preview and follows Bard and Replicator sets when you reorder them.</li>
<li>Tabs with a condition appear and disappear as editors work.</li>
<li>Each localization can use its own blueprint.</li>
</ul>

<p class="kk-more"><a href="./guide/where-tabs-work">Where tabs work →</a></p>

</div>
</div>

<div class="kk-media-grid">
<figure class="kk-media">

![A Bard set called Call to action with Content, Button, Style and Advanced tabs](/screenshots/media/bard-sets.webp)

<figcaption><strong>Bard and Replicator sets.</strong> Each set remembers its own tab.</figcaption>
</figure>
<figure class="kk-media">

![The product's Content tab with a nested row: Description, Specifications and FAQ](/screenshots/media/nested.webp)

<figcaption><strong>Nested rows.</strong> A row of tabs inside the Content tab.</figcaption>
</figure>
</div>

</div>
