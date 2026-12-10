<script setup lang="ts">
import { withBase } from 'ufo'
interface Article {
  title: string
  intro: string
  paragraphs: (string | { strong: string; text: string })[]
  principles?: { title: string; items: { title: string; text: string }[] }
  closing?: string
  signoff?: { text: string; attribution: string }
  image?: string
  imageAlt?: string
  gallery?: string[]
}
const props = defineProps<{ article: Article | null }>()
const emit = defineEmits<{ close: [] }>()
const dialog = ref<HTMLDialogElement | null>(null)
const config = useRuntimeConfig()
const asset = (name: string) => withBase(`/images/journal/${name}`, config.app.baseURL)
let previousOverflow = ''
watch(() => props.article, async (article) => {
  await nextTick()
  if (article) {
    previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.value?.showModal()
  } else {
    dialog.value?.close()
    document.body.style.overflow = previousOverflow
  }
})
onBeforeUnmount(() => { if (props.article) document.body.style.overflow = previousOverflow })
</script>

<template>
  <dialog ref="dialog" class="article-dialog" aria-labelledby="article-title" @cancel.prevent="emit('close')" @click="(event) => { if (event.target === dialog) emit('close') }">
    <div v-if="article" class="article-dialog__inner">
      <div class="article-dialog__top"><span class="footer-wordmark">ZENWARE</span><button class="dialog-close" type="button" autofocus aria-label="Close article" @click="emit('close')">Close <span aria-hidden="true">×</span></button></div>
      <div class="article-body">
        <h2 id="article-title">{{ article.title }}</h2>
        <img v-if="article.image" class="article-image" :class="{ 'article-image--collage': article.image === 'limitless.png' }" :src="asset(article.image)" :alt="article.imageAlt">
        <p class="article-intro">{{ article.intro }}</p>
        <p v-for="(paragraph, index) in article.paragraphs" :key="index">
          <template v-if="typeof paragraph === 'string'">{{ paragraph }}</template>
          <template v-else><strong>{{ paragraph.strong }}</strong>{{ paragraph.text }}</template>
        </p>
        <section v-if="article.principles" class="article-principles" aria-labelledby="principles-title">
          <h3 id="principles-title">{{ article.principles.title }}</h3>
          <ul role="list">
            <li v-for="principle in article.principles.items" :key="principle.title"><strong>{{ principle.title }}</strong> {{ principle.text }}</li>
          </ul>
        </section>
        <p v-if="article.closing">{{ article.closing }}</p>
        <p v-if="article.signoff" class="article-signoff"><strong>{{ article.signoff.text }}</strong><em>{{ article.signoff.attribution }}</em></p>
        <div v-if="article.gallery" class="archive-gallery"><img v-for="(item, index) in article.gallery" :key="item" :src="asset(item)" :alt="['Be different: Steve Jobs with the original Macintosh', 'Newsweek cover featuring Steve Jobs and the iPod', 'Swag for life: a quiet Buddha portrait'][index]" loading="lazy"></div>
        <span class="article-end" aria-hidden="true">✳</span>
      </div>
    </div>
  </dialog>
</template>
