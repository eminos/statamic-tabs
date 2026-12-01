import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import '@fontsource-variable/quicksand'
import '@fontsource-variable/fraunces/full.css'
import './custom.css'
import ThemeImage from './ThemeImage.vue'
import PromoVideo from './PromoVideo.vue'

export default {
  extends: DefaultTheme,
  // The promo video modal is available on every page (opened by any `#watch-video` link).
  Layout: () => h(DefaultTheme.Layout, null, { 'layout-bottom': () => h(PromoVideo) }),
  enhanceApp({ app }) {
    app.component('ThemeImage', ThemeImage)
  },
} satisfies Theme
