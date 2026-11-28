<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useBooking } from '@/composables/useBooking'
import BrandMark from '@/components/brand/BrandMark.vue'
import TheMenu from './TheMenu.vue'

const route = useRoute()
const { abrir } = useBooking()
const menu = ref(false)
const scrolled = ref(false)
const hidden = ref(false)

// Sobre el hero el header es transparente; fuera de la home, sólido de entrada.
const solid = computed(() => scrolled.value || route.name !== 'Home')

// Se esconde al bajar (deja la pantalla para el contenido) y vuelve al subir.
let lastY = 0
let ticking = false
function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    const y = window.scrollY
    scrolled.value = y > 40
    hidden.value = y > 480 && y > lastY + 4
    if (y < lastY - 4 || y < 480) hidden.value = false
    lastY = y
    ticking = false
  })
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="header" :class="{ 'is-solid': solid, 'is-hidden': hidden && !menu }">
    <div class="header__inner">
      <RouterLink to="/" class="header__logo" aria-label="Veuxor Executive Hotel, inicio">
        <BrandMark compact />
      </RouterLink>

      <div class="header__actions">
        <button type="button" class="btn btn--light header__book" @click="abrir()">Reservar</button>
        <button
          type="button"
          class="header__burger"
          aria-haspopup="dialog"
          :aria-expanded="menu"
          @click="menu = true"
        >
          <span class="header__burger-label">Menú</span>
          <span class="header__burger-lines" aria-hidden="true"><span></span><span></span></span>
        </button>
      </div>
    </div>
  </header>
  <TheMenu v-model:open="menu" />
</template>

<style scoped lang="scss">
.header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  color: $on-night;
  padding-top: env(safe-area-inset-top);
  transition:
    background-color 0.5s ease,
    backdrop-filter 0.5s ease,
    box-shadow 0.5s ease,
    translate 0.5s $ease;

  // Velo suave para que el logo se lea sobre cualquier foto.
  &::before {
    content: '';
    position: absolute;
    inset: 0 0 -2.5rem;
    background: linear-gradient(rgba($night, 0.55), transparent);
    pointer-events: none;
    transition: opacity 0.5s ease;
  }

  &.is-solid {
    background: rgba($night, 0.82);
    backdrop-filter: blur(14px) saturate(1.2);
    box-shadow: 0 1px 0 $night-line;

    &::before {
      opacity: 0;
    }
  }

  &.is-hidden {
    translate: 0 -100%;
  }

  @include reduced-motion {
    &.is-hidden {
      translate: 0 0;
    }
  }

  &__inner {
    position: relative;
    @include container(1320px);
    @include flex(row, center, space-between, 1rem);
    min-height: 4.75rem;
  }

  &__logo {
    border-radius: $radius-sm;
  }

  &__actions {
    @include flex(row, center, flex-end, 0.5rem);
  }

  &__book {
    display: none;
    padding: 0.7rem 1.4rem;

    @include from('sm') {
      display: inline-flex;
    }
  }

  &__burger {
    @include flex(row, center, center, 0.75rem);
    height: 3rem;
    padding: 0 0.4rem 0 1rem;
    border-radius: $radius-pill;
    font-size: $text-sm;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;

    &:hover .header__burger-lines span:last-child {
      width: 100%;
    }
  }

  &__burger-label {
    display: none;

    @include from('md') {
      display: inline;
    }
  }

  &__burger-lines {
    position: relative;
    width: 2.3rem;
    height: 2.3rem;
    border-radius: 50%;
    border: 1px solid rgba($on-night, 0.35);
    @include flex(column, flex-end, center, 5px);
    padding-inline: 0.6rem;

    span {
      display: block;
      height: 1.5px;
      width: 100%;
      background: currentColor;
      transition: width 0.4s $ease;

      &:last-child {
        width: 62%;
      }
    }
  }
}
</style>
