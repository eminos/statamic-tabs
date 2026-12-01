import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import '@fontsource-variable/quicksand'
import '@fontsource-variable/fraunces/full.css'
import './custom.css'
import ThemeImage from './ThemeImage.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ThemeImage', ThemeImage)
  },
} satisfies Theme
