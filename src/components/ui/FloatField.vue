<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * Campo de texto con etiqueta flotante: la etiqueta vive dentro del campo y
 * sube al enfocar o al tener valor (truco de placeholder=" " + :placeholder-shown,
 * sin JS). `valid`: true muestra el check, false marca el error, null no marca nada.
 * El error recién se muestra al salir del campo: no se regaña a quien está escribiendo.
 */
const props = withDefaults(
  defineProps<{
    id: string
    label: string
    icon: string
    type?: string
    inputmode?: 'text' | 'tel' | 'email'
    autocomplete?: string
    valid?: boolean | null
    error?: string
    multiline?: boolean
  }>(),
  {
    type: 'text',
    inputmode: 'text',
    autocomplete: 'off',
    valid: null,
    error: '',
    multiline: false,
  },
)
const value = defineModel<string>({ required: true })
const touched = ref(false)
const invalid = computed(() => props.valid === false && touched.value)
</script>

<template>
  <div class="field" :class="{ 'is-valid': valid === true, 'is-invalid': invalid }">
    <i class="field__icon" :class="icon" aria-hidden="true"></i>
    <textarea
      v-if="multiline"
      :id="id"
      v-model="value"
      class="field__control"
      rows="2"
      placeholder=" "
    ></textarea>
    <input
      v-else
      :id="id"
      v-model="value"
      class="field__control"
      :type="type"
      :inputmode="inputmode"
      :autocomplete="autocomplete"
      enterkeyhint="next"
      placeholder=" "
      :aria-invalid="invalid"
      :aria-describedby="invalid && error ? `${id}-error` : undefined"
      @blur="touched = true"
    />
    <label :for="id" class="field__label">{{ label }}</label>
    <i class="field__check fa-solid fa-check" aria-hidden="true"></i>
    <Transition name="fade">
      <p v-if="invalid && error" :id="`${id}-error`" class="field__error">{{ error }}</p>
    </Transition>
  </div>
</template>

<style scoped lang="scss">
.field {
  position: relative;

  &__control {
    display: block;
    min-height: 3.6rem;
    padding: 1.45rem 3rem 0.5rem 2.9rem;
    border-radius: $radius-md;
    background: $surface;
    transition:
      border-color 0.3s ease,
      box-shadow 0.3s ease,
      background-color 0.3s ease;

    &:focus {
      background: #fff;
    }
  }

  textarea.field__control {
    resize: none;
    padding-top: 1.7rem;
    // Crece con lo que se escribe; donde no hay soporte queda en 2 filas con scroll.
    field-sizing: content;
    min-height: 5.5rem;
    max-height: 12rem;
  }

  &__icon {
    position: absolute;
    left: 1.05rem;
    top: 1.3rem;
    width: 1rem;
    text-align: center;
    color: $ink-muted;
    pointer-events: none;
    transition: color 0.3s ease;
  }

  &__label {
    position: absolute;
    left: 2.9rem;
    top: 1.15rem;
    margin: 0;
    font-size: 1rem;
    font-weight: 500;
    color: $ink-muted;
    pointer-events: none;
    transform-origin: left top;
    transition:
      translate 0.3s $ease,
      scale 0.3s $ease,
      color 0.3s ease;
  }

  // Etiqueta arriba cuando hay foco o valor.
  &__control:focus ~ &__label,
  &__control:not(:placeholder-shown) ~ &__label {
    translate: 0 -0.6rem;
    scale: 0.76;
    color: $ink-soft;
  }

  &__control:focus ~ &__label {
    color: $accent-deep;
  }

  &:focus-within &__icon {
    color: $accent;
  }

  &__check {
    position: absolute;
    right: 1rem;
    top: 1.2rem;
    width: 1.35rem;
    height: 1.35rem;
    border-radius: 50%;
    @include flex(row, center, center);
    font-size: 0.65rem;
    background: $success;
    color: #fff;
    opacity: 0;
    scale: 0.4;
    transition:
      opacity 0.25s ease,
      scale 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  &.is-valid &__check {
    opacity: 1;
    scale: 1;
  }

  &.is-valid &__icon {
    color: $success;
  }

  &.is-invalid &__control:not(:focus) {
    border-color: $danger;
  }

  &__error {
    margin-top: 0.35rem;
    padding-left: 0.25rem;
    font-size: $text-xs;
    font-weight: 600;
    color: $danger;
  }
}
</style>
