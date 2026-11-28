<script setup lang="ts">
// Cada foto existe en public/img como <nombre>-800.webp y <nombre>-1600.webp.
withDefaults(
  defineProps<{
    name: string
    alt: string
    sizes?: string
    priority?: boolean
    width?: number
    height?: number
  }>(),
  { sizes: '100vw', priority: false, width: 1600, height: 1067 },
)
</script>

<template>
  <img
    :src="`/img/${name}-800.webp`"
    :srcset="`/img/${name}-800.webp 800w, /img/${name}-1600.webp 1600w`"
    :sizes="sizes"
    :alt="alt"
    :width="width"
    :height="height"
    :loading="priority ? undefined : 'lazy'"
    :fetchpriority="priority ? 'high' : undefined"
    decoding="async"
  />
</template>
