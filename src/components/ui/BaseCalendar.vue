<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { formatLong, formatMonth, monthMatrix, sameDay, startOfDay, WEEKDAYS } from '@/utils/dates'
import { useCalendar } from '@/composables/useCalendar'

/**
 * Calendario propio (nada de <input type="date">): un mes en móvil, dos desde
 * tablet. Teclado: flechas ±1 día / ±1 semana, Inicio/Fin de semana,
 * RePág/AvPág ±1 mes, Enter o espacio elige.
 */
const props = withDefaults(defineProps<{ range?: boolean; min?: Date }>(), {
  range: false,
  min: () => startOfDay(new Date()),
})
const start = defineModel<Date | null>('start', { default: null })
const end = defineModel<Date | null>('end', { default: null })

const grid = useTemplateRef<HTMLElement>('grid')
const { view, focused, hover, dir, months, canPrev, isDisabled, move, state, choose, onKey } =
  useCalendar({ range: () => props.range, min: () => props.min }, start, end, grid)
</script>

<template>
  <div class="cal">
    <div class="cal__nav">
      <button
        type="button"
        class="cal__arrow"
        :disabled="!canPrev"
        aria-label="Mes anterior"
        @click="move(-1)"
      >
        <i class="fa-solid fa-arrow-left-long"></i>
      </button>
      <button type="button" class="cal__arrow" aria-label="Mes siguiente" @click="move(1)">
        <i class="fa-solid fa-arrow-right-long"></i>
      </button>
    </div>

    <Transition :name="`slide-${dir}`" mode="out-in">
      <div
        :key="view.getTime()"
        ref="grid"
        class="cal__months"
        @keydown="onKey"
        @pointerleave="hover = null"
      >
        <div
          v-for="(m, i) in months"
          :key="m.getTime()"
          class="cal__month"
          :class="{ 'cal__month--second': i === 1 }"
        >
          <p :id="`cal-${m.getTime()}`" class="cal__title" aria-live="polite">
            {{ formatMonth(m) }}
          </p>
          <table class="cal__table" role="grid" :aria-labelledby="`cal-${m.getTime()}`">
            <thead>
              <tr>
                <th v-for="w in WEEKDAYS" :key="w" scope="col" :abbr="w">{{ w }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(week, wi) in monthMatrix(m)" :key="wi">
                <td v-for="(d, di) in week" :key="di" role="gridcell">
                  <button
                    v-if="d"
                    type="button"
                    class="cal__day"
                    :class="state(d)"
                    :data-day="d.getTime()"
                    :tabindex="sameDay(d, focused) ? 0 : -1"
                    :disabled="isDisabled(d)"
                    :aria-label="formatLong(d)"
                    :aria-pressed="sameDay(d, start) || sameDay(d, end)"
                    @click="choose(d)"
                    @pointerenter="hover = d"
                    @focus="focused = d"
                  >
                    {{ d.getDate() }}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped lang="scss">
.cal {
  position: relative;

  &__nav {
    position: absolute;
    inset: -0.35rem 0 auto auto;
    @include flex(row, center, flex-end, 0.25rem);
    z-index: 1;
  }

  &__arrow {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    @include flex(row, center, center);
    color: $ink;
    transition:
      background-color 0.25s ease,
      opacity 0.25s ease;

    &:hover {
      background: $sand;
    }

    &:disabled {
      opacity: 0.25;
      cursor: default;
    }
  }

  &__months {
    @include flex(row, flex-start, flex-start, 2rem);
  }

  &__month {
    flex: 1 1 0;
    min-width: 0;

    &--second {
      display: none;

      @include from('md') {
        display: block;
      }
    }
  }

  &__title {
    font-family: $font-display;
    font-size: 1.35rem;
    font-weight: 500;
    padding: 0.15rem 0 0.9rem;

    &::first-letter {
      text-transform: uppercase;
    }
  }

  &__table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0 3px;
    table-layout: fixed;

    th {
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: $ink-muted;
      padding-bottom: 0.4rem;
    }

    td {
      padding: 0;
      text-align: center;
    }
  }

  &__day {
    position: relative;
    // Alto fijo: con aspect-ratio las filas crecían con el ancho y en desktop
    // el calendario no entraba en la hoja.
    width: 100%;
    height: 2.75rem;
    font-size: 0.92rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    color: $ink;
    border-radius: 0;
    isolation: isolate;
    transition: color 0.2s ease;

    // El círculo de selección va en un pseudo para poder animarlo sin mover el texto.
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 50%;
      width: 2.75rem;
      height: 2.75rem;
      margin-left: -1.375rem;
      border-radius: 50%;
      background: $ink;
      opacity: 0;
      scale: 0.6;
      z-index: -1;
      transition:
        opacity 0.25s ease,
        scale 0.35s $ease;
    }

    &:hover:not(:disabled)::before {
      opacity: 0.08;
      scale: 1;
    }

    &:disabled {
      color: rgba($ink, 0.25);
      cursor: default;
    }

    &.is-today {
      text-decoration: underline;
      text-decoration-color: $accent;
      text-underline-offset: 4px;
    }

    &.is-range {
      background: $accent-soft;
    }

    &.is-preview {
      background: rgba($accent, 0.08);
    }

    &.is-start,
    &.is-end {
      color: $surface;

      &::before {
        opacity: 1;
        scale: 1;
      }
    }

    // Une visualmente el círculo con la franja del rango.
    &.is-start {
      background: linear-gradient(90deg, transparent 50%, var(--cal-join, transparent) 50%);
    }

    &.is-end {
      background: linear-gradient(90deg, $accent-soft 50%, transparent 50%);
    }

    // El foco se dibuja en el círculo, no en la celda (que es más ancha que alta).
    &:focus-visible {
      outline: none;

      &::before {
        opacity: 1;
        scale: 1;
        background: transparent;
        box-shadow: inset 0 0 0 2px $accent;
      }
    }

    &.is-start:focus-visible::before,
    &.is-end:focus-visible::before {
      background: $ink;
      box-shadow:
        0 0 0 2px $paper,
        0 0 0 4px $accent;
    }
  }
}

// Cuando hay rango, la llegada se une a la derecha.
.cal__months:has(.is-range) .is-start {
  --cal-join: #{$accent-soft};
}
</style>
