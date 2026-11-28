<script setup lang="ts" generic="O extends { value: string }">
/**
 * Grupo de opciones propio (radiogroup) en lugar de <select>.
 * Roving tabindex: una sola parada de Tab; flechas mueven y eligen, como un radio nativo.
 * El contenido de cada opción va por el slot (chips con icono o tarjetas con foto).
 */
const props = defineProps<{ label: string; options: O[]; variant?: 'chips' | 'cards' }>()
const value = defineModel<O['value']>({ required: true })

function onKey(e: KeyboardEvent, i: number) {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
  if (!step) return
  e.preventDefault()
  const n = props.options.length
  const next = (i + step + n) % n
  value.value = props.options[next]!.value
  const group = (e.currentTarget as HTMLElement).parentElement
  ;(group?.children[next] as HTMLElement | undefined)?.focus()
}
</script>

<template>
  <div
    class="choice"
    :class="`choice--${variant ?? 'chips'}`"
    role="radiogroup"
    :aria-label="label"
  >
    <button
      v-for="(opt, i) in options"
      :key="opt.value"
      type="button"
      role="radio"
      class="choice__opt"
      :aria-checked="opt.value === value"
      :tabindex="opt.value === value ? 0 : -1"
      @click="value = opt.value"
      @keydown="onKey($event, i)"
    >
      <slot :option="opt" :selected="opt.value === value" />
    </button>
  </div>
</template>

<style scoped lang="scss">
.choice {
  &--chips {
    @include flex(row, center, flex-start, 0.5rem);
    flex-wrap: wrap;
  }

  &--cards {
    @include flex(column, stretch, flex-start, 0.65rem);
  }

  &__opt {
    text-align: left;
    border: 1px solid $line;
    background: $surface;
    transition:
      border-color 0.3s ease,
      background-color 0.3s ease,
      color 0.3s ease,
      box-shadow 0.3s ease;

    &:hover {
      border-color: rgba($ink, 0.4);
    }

    &[aria-checked='true'] {
      border-color: $ink;
      box-shadow: inset 0 0 0 1px $ink;
    }
  }

  &--chips &__opt {
    @include flex(row, center, center, 0.5rem);
    padding: 0.65rem 1rem;
    border-radius: $radius-pill;
    font-size: $text-sm;
    font-weight: 600;

    &[aria-checked='true'] {
      background: $ink;
      color: $surface;
    }
  }

  &--cards &__opt {
    border-radius: $radius-md;
    padding: 0.6rem;
  }
}
</style>
