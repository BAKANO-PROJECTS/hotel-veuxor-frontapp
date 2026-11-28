<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { whatsappLink } from '@/config/site'
import { useBooking } from '@/composables/useBooking'

// Barra fija de reserva en móvil: aparece cuando el botón del hero sale de pantalla.
const { abrir } = useBooking()
const visible = ref(false)
let io: IntersectionObserver | null = null

onMounted(() => {
  const target = document.querySelector('[data-book-anchor]')
  if (!target) return (visible.value = true)
  io = new IntersectionObserver(([e]) => (visible.value = !e?.isIntersecting))
  io.observe(target)
})
onUnmounted(() => io?.disconnect())
</script>

<template>
  <div class="bar" :class="{ 'is-visible': visible }" :inert="!visible">
    <a
      :href="whatsappLink()"
      class="bar__wa"
      target="_blank"
      rel="noopener"
      aria-label="Escribir por WhatsApp"
    >
      <i class="fa-brands fa-whatsapp"></i>
    </a>
    <button type="button" class="btn btn--dark bar__book" @click="abrir()">
      Reservar estadía <i class="fa-solid fa-arrow-right-long"></i>
    </button>
  </div>
</template>

<style scoped lang="scss">
.bar {
  position: fixed;
  inset: auto 0.75rem calc(0.75rem + env(safe-area-inset-bottom));
  z-index: 40;
  @include flex(row, center, stretch, 0.5rem);
  padding: 0.45rem;
  border-radius: $radius-pill;
  background: rgba($surface, 0.88);
  backdrop-filter: blur(14px);
  box-shadow: $shadow-md;
  opacity: 0;
  translate: 0 0;
  pointer-events: none;
  transition:
    opacity 0.4s ease,
    translate 0.5s $ease;

  @media (prefers-reduced-motion: no-preference) {
    translate: 0 140%;
  }

  &.is-visible {
    opacity: 1;
    translate: 0 0;
    pointer-events: auto;
  }

  @include from('md') {
    display: none;
  }

  &__wa {
    width: 3rem;
    height: 3rem;
    flex-shrink: 0;
    border-radius: 50%;
    background: #25d366;
    color: #fff;
    font-size: 1.35rem;
    @include flex(row, center, center);
  }

  &__book {
    flex: 1;
  }
}
</style>
