<script setup lang="ts">
import { withBase } from 'ufo'

const config = useRuntimeConfig()
const asset = (name: string) => withBase(`/images/journal/${name}`, config.app.baseURL)
const menuOpen = ref(false)
const activeArticle = ref<string | null>(null)
const articles = {
  manifesto: {
    title: 'Clear Heads in a Loud Web',
    intro: 'Most of the modern internet is built to make you frantic.',
    paragraphs: [
      'Even the corners dedicated to “self-improvement” have turned into loud, breathless factories of pressure—impossible morning routines, ten-step optimization hacks, and algorithms selling you a new reason to feel behind.',
      { strong: 'Zenware', text: ' is an antidote to that noise.' },
      'We look back to a brief, lucid era of technology—when a device did one thing well, sat quietly in your pocket, and left you alone—and pair it with an older truth: real growth doesn’t require force. A sharp mind doesn’t sprint in circles. It clears the static, locks onto a single signal, and moves without panic.',
      'We don’t treat human attention as a resource to be mined, and we don’t treat ambition as a reason to burn out. To us, self-improvement is simply better software for everyday life—lighter, calmer, and stripped of everything unnecessary.',
    ],
    principles: {
      title: 'Operating Principles',
      items: [
        { title: '01 / Mono-Mode Over Multitasking.', text: 'One tab, one task, one clean hour of deep work beats a full day of fragmented focus.' },
        { title: '02 / Unforced Mastery.', text: 'Intensity doesn’t have to look stressed. Lock in completely when it’s time to build; drop the tension the second you’re done.' },
        { title: '03 / Idle Is a Feature, Not a Bug.', text: 'Stillness isn’t wasted time—it’s how the system cools down. Sometimes the smartest productivity hack is to step outside, lie in the grass, and look at the sky.' },
        { title: '04 / Found, Not Fed.', text: 'No infinite scroll, no notifications, no rage-bait. Just a quiet needle in the haystack of the web for people who still like to think for themselves.' },
      ],
    },
    closing: 'We aren’t here to keep you on this page. Read an essay, pick a protocol, clear your head—and then close the browser.',
    signoff: { text: 'Think different.', attribution: '— Zenware, Issue 01 / 2026' },
  },
  stillness: {
    title: 'The fine art of doing nothing.',
    image: 'stillness.png', imageAlt: 'A ginger cat resting in the grass beneath the mountains',
    intro: 'The cat has no morning routine. Somehow, it seems to be doing alright.',
    paragraphs: [
      'Somewhere along the way, even rest became something to get better at. We began measuring our sleep, scheduling our downtime, and turning a walk into another number. It is possible to put all of that down for a moment.',
      'Doing nothing does not need to earn its place on your calendar. You can sit in the grass simply because the grass is there. You can listen to an entire record without preparing an opinion about it.',
      'Try this: leave your phone inside. Find a patch of daylight. Stay until you stop wondering whether you are using the time well. There is no correct duration, and nothing to report afterwards.',
    ],
  },
  vault: {
    title: 'Productivity Framework',
    intro: 'A few things worth keeping. A little less to keep up with.',
    paragraphs: [
      '01. The analog anchor. Keep one small part of your day offline: a paper notebook, an old music player, or a book with a folded corner. An object that has no other plans for your attention.',
      '02. The focus chamber. Choose one task. Close the extra tabs. Put on an album and give the work a little uninterrupted space. Our click-wheel timer is here when a beginning and an ending help.',
      '03. The zero-input morning. Before you open a feed, open a window. Make something warm. Let your own thoughts be the first ones you hear.',
    ],
  },
  about: {
    title: 'Sharp mind. Zero rush.',
    intro: 'An independent journal for clear heads, curious minds, and people who would quite like a moment to breathe.',
    paragraphs: [
      'We explore the space between focus and stillness: thoughtful technology, everyday movement, and the pleasure of paying attention. Our influences live somewhere between an early-2000s magazine, a well-loved iPod, and a cat asleep in the mountains.',
      'ZENWARE is an editorial concept made for an English class, with imagery from a personal moodboard. Settle in. There is no algorithm here.',
    ],
  },
}
type ArticleKey = keyof typeof articles
const selectedArticle = computed(() => activeArticle.value ? articles[activeArticle.value as ArticleKey] : null)
function openArticle(key: ArticleKey) { activeArticle.value = key; menuOpen.value = false }

useSeoMeta({
  title: 'ZENWARE — Welcome to a calmer internet.',
  description: 'An independent journal for clear heads. Essays on focus, stillness, and a life with a little less noise. Issue 01 — Sharp mind. Zero rush.',
  ogTitle: 'ZENWARE — Welcome to a calmer internet.', ogDescription: 'Issue 01. An antidote to the digital noise.', ogType: 'website', twitterCard: 'summary_large_image',
})
</script>

<template>
  <div class="journal">
    <a class="skip-link" href="#issue">Skip to this issue</a>
    <section id="top" class="cover" aria-labelledby="cover-title">
      <img class="cover__image cover__image--night" :src="asset('nocturnal-prism.webp')" alt="" fetchpriority="high" width="1672" height="941">
      <img class="cover__image cover__image--day" :src="asset('daylight-prism.webp')" alt="" fetchpriority="high" width="1672" height="941">
      <div class="cover__shade" />
      <header class="masthead page-width">
        <a href="#top" class="brand" aria-label="ZENWARE home" @click="menuOpen = false">
          <span class="brand__name">ZENWARE</span>
        </a>
        <nav class="desktop-nav" aria-label="Main navigation">
          <a class="is-current" href="#issue">Issue 01</a><a href="#essays">Essays</a><a href="#vault">The Vault</a><a href="#focus">Focus</a><button type="button" @click="openArticle('about')">About</button>
        </nav>
        <div class="masthead__controls">
          <ThemeToggle />
          <button class="menu-toggle" type="button" :aria-expanded="menuOpen" aria-controls="mobile-navigation" @click="menuOpen = !menuOpen">{{ menuOpen ? 'Close' : 'Menu' }}</button>
        </div>
        <nav v-if="menuOpen" id="mobile-navigation" class="mobile-nav" aria-label="Mobile navigation">
          <a href="#issue" @click="menuOpen = false">Issue 01</a><a href="#essays" @click="menuOpen = false">Essays</a><a href="#vault" @click="menuOpen = false">The Vault</a><a href="#focus" @click="menuOpen = false">Focus</a><button type="button" @click="openArticle('about')">About the journal</button>
        </nav>
      </header>
      <div class="cover__content">
        <h1 id="cover-title">
          <span>welcome to</span>
          <span>a calmer internet</span>
        </h1>
        <p class="cover__intro">Issue 01 — Self-improvement the right way.</p>
        <button class="glass-button" type="button" @click="openArticle('manifesto')">Read Opening Manifesto</button>
      </div>
    </section>

    <main id="issue" class="issue page-width" aria-label="Inside this issue">
      <div class="editorial-grid">
        <section id="focus" class="editorial-card focus-card" aria-labelledby="focus-title">
          <h2 class="card-label">Focus</h2>
          <FocusPlayer />
          <div class="card-copy"><h3 id="focus-title">The Click-Wheel Protocol</h3><p>Single-task focus for clear heads.</p></div>
        </section>
        <article id="essays" class="editorial-card essay-card">
          <h2 class="card-label">Essay</h2>
          <button class="image-link" type="button" aria-label="Read The fine art of doing nothing" @click="openArticle('stillness')"><img class="essay-image" :src="asset('stillness.png')" alt="A ginger cat taking it easy in an alpine meadow" width="736" height="723"></button>
          <div class="card-copy"><h3><button type="button" @click="openArticle('stillness')">The Fine Art of Doing Nothing</button></h3><p>Why the ultimate self-mastery is knowing when to lie in the grass.</p></div>
        </article>
        <article id="vault" class="editorial-card vault-card">
          <h2 class="card-label">The Vault</h2>
          <button class="image-link vault-image" type="button" aria-label="Explore Productivity Framework" @click="openArticle('vault')"><img :src="asset('productivity-framework.png')" alt="An overhead view of a desk with a laptop, newspapers, and notes" width="1200" height="503"></button>
          <div class="card-copy"><h3><button type="button" @click="openArticle('vault')">Productivity Framework</button></h3><p>Three simple protocols to protect attention from algorithm fatigue.</p>
            <div class="vault-links">
              <button class="vault-entry" type="button" @click="openArticle('vault')">The Analog Anchor</button>
              <button class="vault-entry" type="button" @click="openArticle('vault')">The Focus Chamber</button>
              <button class="vault-entry" type="button" @click="openArticle('vault')">Zero-Input Mornings</button>
            </div>
          </div>
        </article>
      </div>
    </main>
    <JournalDialog :article="selectedArticle" @close="activeArticle = null" />
  </div>
</template>
