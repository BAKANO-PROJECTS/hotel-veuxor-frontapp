<script setup lang="ts">
import { site } from '@/config/site'

// Encabezado de la hoja: título, pasos (los ya hechos se pueden tocar para volver) y cerrar.
defineProps<{ paso: number }>()
const emit = defineEmits<{ go: [paso: number]; close: [] }>()
</script>

<template>
  <header class="head">
    <div>
      <h1 id="sheet-title" class="head__title">{{ site.booking.title }}</h1>
      <ol class="head__steps" aria-label="Pasos">
        <li
          v-for="(s, i) in site.booking.steps"
          :key="s"
          :class="{ 'is-done': i < paso, 'is-current': i === paso }"
          :aria-current="i === paso ? 'step' : undefined"
        >
          <button v-if="i < paso" type="button" class="head__step" @click="emit('go', i)">
            <span><i class="fa-solid fa-check" aria-hidden="true"></i></span> {{ s }}
          </button>
          <span v-else class="head__step"
            ><span>{{ i + 1 }}</span> {{ s }}</span
          >
        </li>
      </ol>
      <div class="head__bar" aria-hidden="true">
        <span :style="{ scale: `${(paso + 1) / site.booking.steps.length} 1` }"></span>
      </div>
    </div>
    <button type="button" class="head__close" aria-label="Cerrar" @click="emit('close')">
      <i class="fa-solid fa-xmark"></i>
    </button>
  </header>
</template>

<style scoped lang="scss">
.head {
  @include flex(row, flex-start, space-between, 1rem);
  padding: 1.25rem 1.25rem 1rem;
  border-bottom: 1px solid $line;

  @include from('md') {
    padding: 1.6rem 2rem 1.2rem;
  }

  > div {
    flex: 1;
    min-width: 0;
  }

  &__title {
    @include display($display-sm, 500);
  }

  &__steps {
    list-style: none;
    @include flex(row, center, flex-start, 0.7rem);
    margin-top: 0.55rem;
    font-size: $text-xs;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: $ink-muted;

    li {
      white-space: nowrap;
      transition: color 0.3s ease;
    }

    .is-current,
    .is-done {
      color: $ink;
    }
  }

  &__step {
    @include flex(row, center, flex-start, 0.4rem);
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    color: inherit;

    > span {
      width: 1.35rem;
      height: 1.35rem;
      border-radius: 50%;
      border: 1px solid currentColor;
      @include flex(row, center, center);
      font-size: 0.62rem;
      transition:
        background-color 0.3s ease,
        color 0.3s ease;
    }
  }

  button.head__step {
    border-radius: $radius-pill;

    > span {
      background: $ink;
      border-color: $ink;
      color: $accent-light;
    }

    &:hover {
      color: $accent-deep;
    }
  }

  // Barra de progreso fina: crece con cada paso.
  &__bar {
    margin-top: 0.85rem;
    height: 2px;
    border-radius: 2px;
    background: $line;
    overflow: hidden;

    span {
      display: block;
      height: 100%;
      background: $accent;
      transform-origin: left;
      transition: scale 0.6s $ease;
    }
  }

  &__close {
    width: 2.75rem;
    height: 2.75rem;
    border-radius: 50%;
    border: 1px solid $line;
    @include flex(row, center, center);
    flex-shrink: 0;
    transition:
      background-color 0.25s ease,
      rotate 0.4s $ease;

    &:hover {
      background: $sand;

      @media (prefers-reduced-motion: no-preference) {
        rotate: 90deg;
      }
    }
  }
}
</style>
