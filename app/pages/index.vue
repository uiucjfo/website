<script setup lang="ts">
const { t } = useI18n()
usePage({ title: () => t('home.title'), description: () => t('nuxtSiteConfig.description'), share: 'home', plain: true })
</script>

<template>
  <div>
    <HomeStage />
    <LazyHomePosters :hydrate-on-visible="{ rootMargin: '150% 0px' }" />
    <LazyHomePress hydrate-never />
  </div>
</template>
