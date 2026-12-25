<script setup lang="ts">
const base = useRuntimeConfig().app.baseURL
</script>

<template>
  <img :src="`${base}media/logo/jfo-on-dark.svg`" alt="Jasmine Field Orchestra" width="764" height="382">
</template>
