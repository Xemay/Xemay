<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const { initializeTheme } = useJournalTheme()
onMounted(initializeTheme)
const notFound = computed(() => props.error.statusCode === 404)
useSeoMeta({ title: 'A quiet dead end — ZENWARE', robots: 'noindex, nofollow' })
</script>
<template>
  <main class="journal-error">
    <span class="footer-wordmark">ZENWARE</span>
    <p class="eyebrow">{{ error.statusCode }} / A MOMENT OFF THE MAP</p>
    <h1>{{ notFound ? 'Nothing to find here.' : 'A little interruption.' }}</h1>
    <p>{{ notFound ? 'The good stuff is back on the cover.' : 'Let’s take it from the top.' }}</p>
    <button class="glass-button" type="button" @click="clearError({ redirect: '/' })">Back to the journal</button>
  </main>
</template>
