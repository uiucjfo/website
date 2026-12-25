<script setup lang="ts">
import type { Item } from '~/utils/charter'

defineProps<{ items: Item[], ordered: boolean }>()
const { locale } = useI18n()
</script>

<template>
  <component :is="ordered ? 'ol' : 'ul'">
    <li v-for="(item, i) in items" :key="i">
      <strong v-if="item.term">{{ item.term }}{{ locale === 'zh' ? '：' : ': ' }}</strong>{{ item.text }}
      <CharterList v-if="item.items.length" :items="item.items" :ordered="item.ordered" />
    </li>
  </component>
</template>

<style scoped>
ul, ol { display: grid; gap: 0.55rem; margin-top: 0.7rem; padding-left: 1.35rem; }
ul { list-style: disc; }
ol { list-style: decimal; }
li::marker { color: var(--color-dim); }
strong { font-weight: 600; }
</style>
