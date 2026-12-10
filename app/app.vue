<script setup lang="ts">
import { withBase } from 'ufo'

const runtimeConfig = useRuntimeConfig()
const publicAsset = (path: string) => withBase(path, runtimeConfig.app.baseURL)
const { initializeTheme } = useJournalTheme()
onMounted(initializeTheme)

useHead({
  link: [
    { rel: 'icon', href: publicAsset('/journal-mark.svg'), type: 'image/svg+xml' },
    { rel: 'manifest', href: publicAsset('/site.webmanifest') },
  ],
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtPage />
</template>
