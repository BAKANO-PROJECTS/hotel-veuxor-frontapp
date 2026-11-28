<script setup lang="ts">
// Redibujo vectorial del emblema de alas del logo (el PNG original es de 200×50 px).
// PENDIENTE: reemplazar por el vector oficial cuando el hotel lo envíe.
defineProps<{ compact?: boolean }>()

const bars = [
  { x: 4, ys: 3.6, ye: 30 },
  { x: 14, ys: 22.6, ye: 43 },
  { x: 24, ys: 41.6, ye: 56 },
]
const t = 7.5
const left = bars.map((b) => `${b.x + 3},${b.ys} 46,${b.ye} 46,${b.ye + t} ${b.x},${b.ys + t}`)
const right = bars.map(
  (b) => `${96 - b.x - 3},${b.ys} 50,${b.ye} 50,${b.ye + t} ${96 - b.x},${b.ys + t}`,
)
</script>

<template>
  <span class="brand" :class="{ 'brand--compact': compact }">
    <svg class="brand__emblem" viewBox="0 0 96 64" aria-hidden="true" focusable="false">
      <polygon v-for="p in left" :key="'l' + p" :points="p" />
      <polygon v-for="p in right" :key="'r' + p" :points="p" />
    </svg>
    <span class="brand__word">
      <span class="brand__name">Veuxor</span>
      <span class="brand__sub">Executive Hotel</span>
    </span>
  </span>
</template>

<style scoped lang="scss">
.brand {
  @include flex(row, center, flex-start, 0.7rem);
  color: currentColor;
  line-height: 1;

  &__emblem {
    width: 2.6rem;
    height: auto;
    fill: currentColor;
    flex-shrink: 0;
  }

  &__word {
    @include flex(column, center, center, 0.28rem);
  }

  &__name {
    font-family: $font-display;
    font-size: 1.55rem;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    // El tracking agrega aire a la derecha; se compensa para que quede centrado.
    margin-right: -0.16em;
  }

  &__sub {
    font-family: $font-display;
    font-size: 0.58rem;
    font-weight: 600;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    margin-right: -0.32em;
  }

  &--compact &__emblem {
    width: 2.1rem;
  }

  &--compact &__name {
    font-size: 1.3rem;
  }

  &--compact &__sub {
    font-size: 0.5rem;
  }
}
</style>
