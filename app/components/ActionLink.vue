<script setup lang="ts">
const props = withDefaults(defineProps<{
  /** A page of this site, such as /shows, or an address outside of it. */
  to: string
  /** The one thing we want somebody to do. Use it once per screen. */
  main?: boolean
}>(), { main: false })

const localePath = useLocalePath()
const target = computed(() => (props.to.startsWith('/') ? localePath(props.to) : props.to))
</script>

<template>
  <NuxtLink :to="target" :external="/^(mailto|https?):/.test(to)" class="action" :class="{ main }">
    <slot />
  </NuxtLink>
</template>

<style scoped>
.action {
  display: inline-flex;
  align-items: center;
  min-height: 3.25rem;
  padding: 0.5rem 1.6rem;
  border: 1.5px solid currentColor;
  color: var(--color-lit);
  font-weight: 600;
  line-height: 1.2;
  text-decoration: none;
  transition: background-color 0.18s, color 0.18s, border-color 0.18s;
}
.action:hover { background: var(--color-lit); border-color: var(--color-lit); color: var(--color-stage); }
.main { background: var(--color-ember); border-color: var(--color-ember); color: #0c0302; }
.main:hover { background: var(--color-gold); border-color: var(--color-gold); }
</style>
