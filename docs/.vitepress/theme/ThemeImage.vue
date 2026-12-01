<script setup lang="ts">
/**
 * Renders the light and dark variant of an image. Only the one matching the
 * current theme is displayed; `loading="lazy"` keeps the hidden one from
 * being downloaded, and toggling the theme switches instantly (pure CSS).
 * Used automatically for markdown images that have a `-dark` twin, see
 * .vitepress/theme-images.ts.
 */
import { withBase } from 'vitepress'

defineProps<{
  src: string
  dark: string
  alt?: string
  width?: number
  height?: number
}>()
</script>

<template>
  <img class="kk-theme-img kk-theme-img--light" :src="withBase(src)" :alt="alt ?? ''" :width="width" :height="height" loading="lazy" decoding="async" />
  <img class="kk-theme-img kk-theme-img--dark" :src="withBase(dark)" :alt="alt ?? ''" :width="width" :height="height" loading="lazy" decoding="async" />
</template>
