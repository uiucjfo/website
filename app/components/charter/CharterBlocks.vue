<script setup lang="ts">
import type { Block } from '~/utils/charter'

defineProps<{ blocks: Block[] }>()
</script>

<template>
  <template v-for="(block, i) in blocks" :key="i">
    <p v-if="block.type === 'text'">{{ block.text }}</p>
    <CharterList v-else :items="block.items" :ordered="block.ordered" />
  </template>
</template>

<style scoped>
p + p { margin-top: 0.9rem; }
</style>
