<script setup lang="ts">
import { vReveal } from '@/directives/reveal'

defineProps<{ eyebrow: string; title: string; text?: string; id?: string; dark?: boolean }>()
</script>

<template>
  <header class="head" :class="{ 'head--dark': dark }">
    <p v-reveal class="head__eyebrow">{{ eyebrow }}</p>
    <h2 :id="id" v-reveal="1" class="head__title">{{ title }}</h2>
    <p v-if="text" v-reveal="2" class="head__text">{{ text }}</p>
  </header>
</template>

<style scoped lang="scss">
.head {
  @include flex(column, flex-start, flex-start, 1rem);
  max-width: 44rem;

  &__eyebrow {
    @include eyebrow;
    @include flex(row, center, flex-start, 0.75rem);

    &::before {
      content: '';
      width: 2rem;
      height: 1px;
      background: currentColor;
    }
  }

  &__title {
    @include display($display-md, 500);
  }

  &__text {
    color: $ink-soft;
    font-size: $text-lg;
    max-width: 36rem;
  }

  &--dark &__eyebrow {
    color: $accent-light;
  }

  &--dark &__text {
    color: $on-night-soft;
  }
}
</style>
