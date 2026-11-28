<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { site } from '@/config/site'
import { useBooking } from '@/composables/useBooking'
import { useTopLayer } from '@/composables/useTopLayer'
import BookingStepWhen from './BookingStepWhen.vue'
import BookingStepWho from './BookingStepWho.vue'
import BookingStepDetails from './BookingStepDetails.vue'
import BookingSheetHead from './BookingSheetHead.vue'

const { abierto, paso, faltantes, resumenCorto, enviar } = useBooking()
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
    <BookingSheetHead :paso="paso" @go="ir" @close="abierto = false" />

    <div ref="body" class="sheet__body">
      <Transition :name="`slide-${dir}`" mode="out-in">
        <component :is="steps[paso]" :key="paso" @go="ir" />
      </Transition>
    </div>

    <footer class="sheet__foot">
      <!-- Siempre dice algo: lo elegido hasta ahora, o qué falta para seguir. -->
      <p class="sheet__status" :class="{ 'is-error': aviso }" role="status">
        <i v-if="aviso" class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
        <span>{{ aviso || resumenCorto }}</span>
      </p>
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

  &__body {
    flex: 1;
    overflow-y: auto;
    overscroll-behavior: contain;
    // Lo que sigue abajo se desvanece en vez de cortarse en seco contra el pie.
    mask-image: linear-gradient(to bottom, #000 calc(100% - 2rem), transparent);
    padding: 1.5rem 1.25rem 2rem;

    @include from('md') {
      padding: 1.75rem 2rem 2rem;
    }
  }

  &__foot {
    @include flex(column, stretch, flex-start, 0.7rem);
    padding: 0.85rem 1.25rem calc(0.9rem + env(safe-area-inset-bottom));
    border-top: 1px solid $line;

    @include from('md') {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
      padding: 1rem 2rem;
    }
  }

  &__status {
    flex: 1;
    min-width: 0;
    @include flex(row, baseline, flex-start, 0.45rem);
    font-size: $text-sm;
    font-weight: 600;
    color: $ink-soft;
    transition: color 0.25s ease;

    span::first-letter {
      text-transform: uppercase;
    }

    &.is-error {
      color: $danger;
    }
  }

  &__actions {
    @include flex(row, center, flex-end, 0.6rem);
    flex-shrink: 0;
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
