<script setup lang="ts">
const { t } = useI18n()
usePage({ title: () => t('home.title'), description: () => t('nuxtSiteConfig.description'), share: 'home', plain: true })
</script>

<template>
  <div>
    <HomeStage />
    <HomePosters />
    <HomePress />
  </div>
</template>
