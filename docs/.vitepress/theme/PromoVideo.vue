<script setup lang="ts">
/**
 * Promo video modal.
 * Any link to `#watch-video` (e.g. the hero action) opens it; visiting the docs with
 * `#watch-video` in the URL opens it too. Esc, the close button or a click on the
 * backdrop closes it, pauses the video and returns focus to the opening button.
 */
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

const HASH = '#watch-video'
const open = ref(false)
const video = ref<HTMLVideoElement | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
let opener: HTMLElement | null = null

async function show(trigger?: HTMLElement | null) {
  opener = trigger ?? (document.activeElement as HTMLElement | null)
  open.value = true
  document.documentElement.classList.add('kk-modal-open')
  await nextTick()
  closeButton.value?.focus()
  video.value?.play().catch(() => {
    /* Autoplay with sound can be blocked; the controls are there. */
  })
}

function hide() {
  if (!open.value) return
  video.value?.pause()
  open.value = false
  document.documentElement.classList.remove('kk-modal-open')
  if (location.hash === HASH) history.replaceState(null, '', location.pathname + location.search)
  opener?.focus()
}

function onClick(event: MouseEvent) {
  const link = (event.target as HTMLElement | null)?.closest?.(`a[href$="${HASH}"]`) as HTMLElement | null
  if (!link) return
  event.preventDefault()
  show(link)
}

function onKeydown(event: KeyboardEvent) {
  if (open.value && event.key === 'Escape') hide()
}

onMounted(() => {
  document.addEventListener('click', onClick)
  document.addEventListener('keydown', onKeydown)
  if (location.hash === HASH) show()
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onClick)
  document.removeEventListener('keydown', onKeydown)
  document.documentElement.classList.remove('kk-modal-open')
})
</script>

<template>
  <Teleport to="body">
    <Transition name="kk-modal">
      <div v-if="open" class="kk-modal" role="dialog" aria-modal="true" aria-label="Promo video" @click.self="hide">
        <div class="kk-modal__frame">
          <button ref="closeButton" type="button" class="kk-modal__close" aria-label="Close video" @click="hide">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" /></svg>
          </button>
          <video
            ref="video"
            class="kk-modal__video"
            :src="withBase('/media/promo.mp4')"
            :poster="withBase('/media/promo-poster.webp')"
            controls
            playsinline
            preload="none"
            width="1600"
            height="900"
          />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
