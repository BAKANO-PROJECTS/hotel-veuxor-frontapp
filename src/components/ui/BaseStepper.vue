<script setup lang="ts">
// Contador propio (+/−) en lugar de un <select> o <input type="number">.
const props = withDefaults(
  defineProps<{ label: string; hint?: string; min?: number; max?: number; step?: number }>(),
  { min: 0, max: 10, step: 1 },
)
const value = defineModel<number>({ required: true })

const set = (n: number) => (value.value = Math.min(props.max, Math.max(props.min, n)))
</script>

<template>
  <div class="stepper" role="group" :aria-label="label">
    <div class="stepper__text">
      <span class="stepper__label">{{ label }}</span>
      <span v-if="hint" class="stepper__hint">{{ hint }}</span>
    </div>
    <div class="stepper__controls">
      <button
        type="button"
        class="stepper__btn"
        :disabled="value <= min"
        :aria-label="`Quitar ${label.toLowerCase()}`"
        @click="set(value - step)"
      >
        <i class="fa-solid fa-minus"></i>
      </button>
      <output class="stepper__value" aria-live="polite">
        <Transition name="stepper" mode="out-in">
          <span :key="value">{{ value }}</span>
        </Transition>
      </output>
      <button
        type="button"
        class="stepper__btn"
        :disabled="value >= max"
        :aria-label="`Agregar ${label.toLowerCase()}`"
        @click="set(value + step)"
      >
        <i class="fa-solid fa-plus"></i>
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.stepper {
  @include flex(row, center, space-between, 1rem);
  padding: 1rem 0;
  border-bottom: 1px solid $line;

  &__text {
    @include flex(column, flex-start, center, 0.1rem);
  }

  &__label {
    font-weight: 600;
  }

  &__hint {
    font-size: $text-sm;
    color: $ink-muted;
  }

  &__controls {
    @include flex(row, center, flex-end, 0.35rem);
  }

  &__btn {
    width: 2.75rem;
    height: 2.75rem;
    border-radius: 50%;
    border: 1px solid $line;
    @include flex(row, center, center);
    font-size: 0.8rem;
    transition:
      border-color 0.25s ease,
      background-color 0.25s ease,
      opacity 0.25s ease;

    &:hover:not(:disabled) {
      border-color: $ink;
    }

    &:active:not(:disabled) {
      background: $sand;
    }

    &:disabled {
      opacity: 0.3;
      cursor: default;
    }
  }

  &__value {
    min-width: 2.2rem;
    text-align: center;
    font-size: 1.15rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
}

.stepper-enter-active,
.stepper-leave-active {
  display: inline-block;
  transition: opacity 0.15s ease;

  @media (prefers-reduced-motion: no-preference) {
    transition:
      opacity 0.15s ease,
      translate 0.2s $ease;
  }
}

.stepper-enter-from {
  opacity: 0;
  translate: 0 6px;
}

.stepper-leave-to {
  opacity: 0;
  translate: 0 -6px;
}
</style>
