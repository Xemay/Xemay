<script setup lang="ts">
const durations = [45, 25, 15]
const durationIndex = ref(0)
const total = computed(() => (durations[durationIndex.value] ?? 45) * 60)
const remaining = ref(total.value)
const running = ref(false)
const complete = ref(false)
let deadline = 0
let ticker: ReturnType<typeof setInterval> | undefined
const display = computed(() => `${Math.floor(remaining.value / 60).toString().padStart(2, '0')}:${(remaining.value % 60).toString().padStart(2, '0')}`)
const progress = computed(() => ((total.value - remaining.value) / total.value) * 100)
const status = computed(() => complete.value ? 'Nicely done.' : running.value ? 'One thing only.' : 'Ready when you are.')
function stopTicker() { if (ticker) clearInterval(ticker); ticker = undefined }
function tick() {
  remaining.value = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
  if (remaining.value === 0) { running.value = false; complete.value = true; stopTicker() }
}
function toggle() {
  if (running.value) { tick(); running.value = false; stopTicker(); return }
  if (!remaining.value) { remaining.value = total.value; complete.value = false }
  deadline = Date.now() + remaining.value * 1000
  running.value = true
  ticker = setInterval(tick, 250)
}
function reset() { stopTicker(); running.value = false; complete.value = false; remaining.value = total.value }
function changeDuration() { durationIndex.value = (durationIndex.value + 1) % durations.length; reset() }
onBeforeUnmount(stopTicker)
</script>

<template>
  <div class="player-stage">
    <div class="focus-player" :class="{ 'is-playing': running }" role="group" aria-label="Focus timer">
      <div class="player-screen">
        <div class="player-screen__top"><span>Deep Work</span><span class="battery" aria-hidden="true" /></div>
        <div class="player-time" role="timer" :aria-label="`${Math.floor(remaining / 60)} minutes and ${remaining % 60} seconds remaining`">{{ display }}</div>
        <div class="player-progress" aria-hidden="true"><span :style="{ width: `${progress}%` }" /></div>
        <div class="sr-only" aria-live="polite">{{ status }}</div>
      </div>
      <div class="click-wheel">
        <button class="wheel-menu" type="button" aria-label="Change timer duration" title="Switch between 45, 25 and 15 minutes" @click="changeDuration">MENU</button>
        <button class="wheel-back" type="button" aria-label="Reset focus timer" @click="reset"><svg viewBox="0 0 24 16" aria-hidden="true"><path d="M3 2v12M12 2 4 8l8 6V2Zm9 0-8 6 8 6V2Z" /></svg></button>
        <button class="wheel-forward" type="button" aria-label="Next timer duration" @click="changeDuration"><svg viewBox="0 0 24 16" aria-hidden="true"><path d="M21 2v12M12 2l8 6-8 6V2ZM3 2l8 6-8 6V2Z" /></svg></button>
        <button class="wheel-center" type="button" :aria-label="running ? 'Pause focus timer' : 'Start focus timer'" @click="toggle"><span class="sr-only">{{ running ? 'Pause' : 'Start' }}</span></button>
        <button class="wheel-play" type="button" :aria-label="running ? 'Pause timer' : 'Play timer'" @click="toggle"><svg viewBox="0 0 24 16" aria-hidden="true"><path d="m3 2 8 6-8 6V2Zm13 0v12m5-12v12" /></svg></button>
      </div>
    </div>
  </div>
</template>
