import { defineConfig } from 'vitepress'
import { themeImages } from './theme-images'

const base = '/statamic-tabs/'
const repo = 'https://github.com/eminos/statamic-tabs'

export default defineConfig({
  base,
  lang: 'en-US',
  title: 'Statamic Tabs',
  titleTemplate: ':title · Statamic Tabs',
  description:
    'A Statamic 6 add-on that groups fields into tabs anywhere you have fields: entries, sidebars, Replicator and Bard sets, Groups, Grids and fieldsets.',
  cleanUrls: true,
  lastUpdated: false,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#1c1917' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Statamic Tabs' }],
    [
      'meta',
      {
        property: 'og:description',
        content: 'Tabs anywhere you have fields in Statamic: entries, sidebars, Replicator and Bard sets, Groups and fieldsets. Your data stays where it is.',
      },
    ],
  ],

  markdown: {
    theme: { light: 'github-dark', dark: 'github-dark' },
    languageAlias: { antlers: 'html' },
    config: (md) => {
      md.use(themeImages)
    },
  },

  themeConfig: {
    logo: { src: '/favicon.svg', alt: '' },
    siteTitle: 'Statamic Tabs',

    nav: [
      { text: 'Guide', link: '/guide/getting-started', activeMatch: '/guide/' },
      { text: 'Reference', link: '/reference/configuration', activeMatch: '/reference/' },
      {
        text: 'v2.1',
        items: [
          { text: 'Changelog & upgrading', link: '/changelog' },
          { text: '1.x (Statamic 3–5)', link: `${repo}/tree/1.x` },
          { text: 'Packagist', link: 'https://packagist.org/packages/eminos/statamic-tabs' },
        ],
      },
    ],

    sidebar: [
      {
        text: 'Introduction',
        items: [{ text: 'Getting started', link: '/guide/getting-started' }],
      },
      {
        text: 'Guide',
        items: [
          { text: 'Tab rows, nesting & Tabs End', link: '/guide/tab-rows' },
          { text: 'Where tabs work', link: '/guide/where-tabs-work' },
          { text: 'Icons & instructions', link: '/guide/icons' },
          { text: 'Conditions & validation', link: '/guide/conditions-and-validation' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { text: 'Configuration', link: '/reference/configuration' },
          { text: 'Troubleshooting', link: '/reference/troubleshooting' },
          { text: 'Changelog & upgrading', link: '/changelog' },
        ],
      },
    ],

    socialLinks: [{ icon: 'github', link: repo }],

    editLink: {
      pattern: `${repo}/edit/main/docs/:path`,
      text: 'Edit this page on GitHub',
    },

    search: { provider: 'local' },

    outline: { level: [2, 3], label: 'On this page' },

    footer: {
      message: `Released under the MIT License. <a class="kk-made-by" href="https://kiwikiwi.se" target="_blank" rel="noopener"><img src="${base}kiwikiwi-logo.svg" alt="" width="22" height="24"> Made with fruit by kiwikiwi</a>`,
      copyright: 'Statamic is a trademark of Statamic, LLC. This add-on is not affiliated with Statamic.',
    },
  },
})
