<script setup lang="ts">
/** A plain text in which email addresses are links. */
const props = defineProps<{ text: string }>()
const parts = computed(() => props.text.split(/([\w.]+@[\w-]+\.[a-z]+)/))
</script>

<template>
  <template v-for="(part, i) in parts" :key="i"><a v-if="i % 2" :href="`mailto:${part}`">{{ part }}</a><template v-else>{{ part }}</template></template>
</template>
