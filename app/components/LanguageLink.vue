<script setup lang="ts">
/** Leads to the same page in the other language. */
const { locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const localePath = useLocalePath()
const other = computed(() => locales.value.find(one => one.code !== locale.value)!)
const target = computed(() => switchLocalePath(other.value.code) || localePath('/', other.value.code))
</script>

<template>
  <NuxtLink :to="target" :hreflang="other.language" :lang="other.language">{{ other.name }}</NuxtLink>
</template>
