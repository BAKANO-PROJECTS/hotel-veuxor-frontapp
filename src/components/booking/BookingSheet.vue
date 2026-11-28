<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { site } from '@/config/site'
import { useBooking } from '@/composables/useBooking'
import { useTopLayer } from '@/composables/useTopLayer'
import BookingStepWhen from './BookingStepWhen.vue'
import BookingStepWho from './BookingStepWho.vue'
import BookingStepDetails from './BookingStepDetails.vue'

const { abierto, paso, faltantes, enviar } = useBooking()
const dialog = ref<HTMLDialogElement | null>(null)
const body = ref<HTMLElement | null>(null)
const dir = ref<'next' | 'prev'>('next')
const aviso = ref('')

useTopLayer(dialog, abierto)

const steps = [BookingStepWhen, BookingStepWho, BookingStepDetails]
const ultimo = computed(() => paso.value === steps.length - 1)

// El aviso de "falta X" se borra apenas el usuario completa lo que faltaba.
watch(faltantes, (f) => {
  if (aviso.value && !f[paso.value]?.length) aviso.value = ''
})

async function ir(n: number) {
  dir.value = n > paso.value ? 'next' : 'prev'
  aviso.value = ''
  paso.value = n
  await nextTick()
  body.value?.scrollTo({ top: 0 })
}

function continuar() {
  const falta = faltantes.value[paso.value] ?? []
  if (falta.length) {
    aviso.value = `Falta ${falta.join(' y ')}.`
    return
  }
  if (ultimo.value) {
    enviar()
    abierto.value = false
  } else {
    ir(paso.value + 1)
  }
}
</script>

<template>
  <dialog ref="dialog" class="sheet" aria-labelledby="sheet-title">
    <header class="sheet__head">
      <div>
        <h1 id="sheet-title" class="sheet__title">{{ site.booking.title }}</h1>
        <ol class="sheet__steps" aria-label="Pasos">
          <li
            v-for="(s, i) in site.booking.steps"
            :key="s"
            :class="{ 'is-done': i < paso, 'is-current': i === paso }"
            :aria-current="i === paso ? 'step' : undefined"
          >
            <span>{{ i + 1 }}</span> {{ s }}
          </li>
        </ol>
      </div>
      <button type="button" class="sheet__close" aria-label="Cerrar" @click="abierto = false">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </header>

    <div ref="body" class="sheet__body">
      <Transition :name="`slide-${dir}`" mode="out-in">
        <component :is="steps[paso]" :key="paso" />
      </Transition>
    </div>

    <footer class="sheet__foot">
      <p class="sheet__aviso" role="status">{{ aviso }}</p>
      <div class="sheet__actions">
        <button v-if="paso > 0" type="button" class="btn btn--ghost" @click="ir(paso - 1)">
          <i class="fa-solid fa-arrow-left-long"></i> Atrás
        </button>
        <button type="button" class="btn btn--dark btn--lg sheet__next" @click="continuar">
          <template v-if="ultimo"
            ><i class="fa-brands fa-whatsapp"></i> {{ site.booking.send }}</template
          >
          <template v-else>Continuar <i class="fa-solid fa-arrow-right-long"></i></template>
        </button>
      </div>
    </footer>
  </dialog>
</template>

<style scoped lang="scss">
.sheet {
  // Móvil: hoja a pantalla casi completa que sube desde abajo.
  inset: auto 0 0 0;
  width: 100%;
  height: calc(100dvh - 1.25rem);
  border-radius: $radius-lg $radius-lg 0 0;
  background: $paper;
  color: $ink;
  box-shadow: $shadow-lg;
  overflow: hidden;

  &[open] {
    @include flex(column, stretch, flex-start);
  }

  @include from('md') {
    inset: 0;
    margin: auto;
    width: min(860px, calc(100% - 3rem));
    height: min(760px, calc(100dvh - 3rem));
    border-radius: $radius-lg;
  }

  // Entrada y salida (ver useTopLayer para el caso Safari/Firefox).
  opacity: 0;
  transition-property: opacity, translate, display, overlay;
  transition-duration: 0.45s;
  transition-timing-function: $ease;
  transition-behavior: allow-discrete;

  @media (prefers-reduced-motion: no-preference) {
    translate: 0 100%;

    @include from('md') {
      translate: 0 24px;
    }
  }

  &:is([open]):where(:not([data-closing])) {
    opacity: 1;
    translate: 0 0;

    @starting-style {
      opacity: 0;

      @media (prefers-reduced-motion: no-preference) {
        translate: 0 100%;

        @include from('md') {
          translate: 0 24px;
        }
      }
    }
  }

  &::backdrop {
    background: rgba($night, 0);
    backdrop-filter: blur(0);
    transition-property: background-color, backdrop-filter, display, overlay;
    transition-duration: 0.45s;
    transition-behavior: allow-discrete;
  }

  &:is([open]):where(:not([data-closing]))::backdrop {
    background: rgba($night, 0.6);
    backdrop-filter: blur(6px);

    @starting-style {
      background: rgba($night, 0);
      backdrop-filter: blur(0);
    }
  }

  &__head {
    @include flex(row, flex-start, space-between, 1rem);
    padding: 1.25rem 1.25rem 1rem;
    border-bottom: 1px solid $line;

    @include from('md') {
      padding: 1.6rem 2rem 1.2rem;
    }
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
      @include flex(row, center, flex-start, 0.4rem);
      white-space: nowrap;
      transition: color 0.3s ease;
    }

    span {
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

    .is-current,
    .is-done {
      color: $ink;
    }

    .is-done span {
      background: $ink;
      color: $paper;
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

  &__body {
    flex: 1;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 1.5rem 1.25rem 2rem;

    @include from('md') {
      padding: 1.75rem 2rem 2rem;
    }
  }

  &__foot {
    padding: 0.75rem 1.25rem calc(0.9rem + env(safe-area-inset-bottom));
    border-top: 1px solid $line;
    background: $surface;

    @include from('md') {
      padding: 1rem 2rem 1.25rem;
    }
  }

  &__aviso {
    min-height: 1.3em;
    font-size: $text-sm;
    font-weight: 600;
    color: $danger;
    margin-bottom: 0.4rem;
  }

  &__actions {
    @include flex(row, center, flex-end, 0.6rem);
  }

  &__next {
    flex: 1;
    white-space: nowrap;
    padding-inline: 1.2rem;

    @include from('md') {
      flex: 0 0 auto;
    }
  }
}
</style>
