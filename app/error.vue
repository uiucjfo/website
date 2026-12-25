<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
const { t, locale } = useI18n()
const base = useRuntimeConfig().app.baseURL
useHead({ title: () => t('missing.title'), titleTemplate: '%s | JFO', meta: [{ name: 'robots', content: 'noindex' }] })

// GitHub Pages answers every unknown address with the same page, written in English. Below /zh it is drawn once more.
const drawn = ref(0)
onMounted(() => { if (locale.value !== 'en') drawn.value++ })
</script>

<template>
  <SiteFrame :key="drawn">
    <PhotoStage id="empty-stage" :haze="0.3">
      <div class="missing">
        <h1>{{ t('missing.heading') }}</h1>
        <p class="lead">{{ t('missing.text') }}</p>
        <!-- GitHub Pages has one page for everything that is missing, so it speaks both languages. -->
        <p class="lead" lang="zh-Hans">这个页面不存在，或者已经移走了。</p>
        <div class="actions">
          <ActionLink to="/" main>{{ t('missing.home') }}</ActionLink>
          <a class="chinese" :href="`${base}zh`" lang="zh-Hans" hreflang="zh-Hans">中文首页</a>
        </div>
      </div>
    </PhotoStage>
  </SiteFrame>
</template>

<style scoped>
.missing { display: grid; gap: 0.6rem; align-content: end; justify-items: start; height: 100%; }
.missing::before { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(to top, #000000e6, #00000000 80%); }
h1 { margin-bottom: 0.6rem; font-size: clamp(3.9rem, 12vw, 11rem); }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem 1.6rem; margin-top: 1.4rem; }
.chinese { padding-block: 0.8rem; font-weight: 600; text-underline-offset: 0.3em; }
</style>
