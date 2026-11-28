<script setup lang="ts">
import { site } from '@/config/site'
import { useBooking } from '@/composables/useBooking'
import HeroSearch from './HeroSearch.vue'

const { abrir } = useBooking()
</script>

<template>
  <section class="hero">
    <div class="hero__media">
      <picture>
        <source
          media="(min-width: 768px)"
          srcset="/img/hero-800.webp 800w, /img/hero-1600.webp 1600w"
          sizes="100vw"
        />
        <img
          src="/img/hero-m-800.webp"
          srcset="/img/hero-m-800.webp 533w, /img/hero-m-1600.webp 1067w"
          sizes="100vw"
          alt="Cena en la terraza de Veuxor con las luces de Machala de fondo"
          width="1067"
          height="1600"
          fetchpriority="high"
          decoding="async"
        />
      </picture>
    </div>

    <div class="hero__content">
      <p class="hero__eyebrow hero__in" style="--d: 0">{{ site.hero.eyebrow }}</p>
      <h1 class="hero__title">
        <span v-for="(line, i) in site.hero.title" :key="line" class="hero__line">
          <span class="hero__in" :style="{ '--d': i + 1 }">{{ line }}</span>
        </span>
      </h1>
      <p class="hero__text hero__in" style="--d: 3">{{ site.hero.text }}</p>

      <div class="hero__ctas hero__in" style="--d: 4">
        <button type="button" class="btn btn--light btn--lg" data-book-anchor @click="abrir()">
          {{ site.hero.cta }}
        </button>
        <a href="#habitaciones" class="btn btn--outline-light btn--lg">{{ site.hero.secondary }}</a>
      </div>

      <!-- Desde tablet: barra de búsqueda que abre la misma hoja de reserva -->
      <HeroSearch class="hero__in" style="--d: 5" />
    </div>

    <a href="#hotel" class="hero__scroll" aria-label="Bajar a conocer el hotel">
      <span></span>
    </a>
  </section>
</template>

<style scoped lang="scss">
.hero {
  position: relative;
  min-height: 100svh;
  @include flex(column, stretch, flex-end);
  color: $on-night;
  background: $night;
  overflow: clip;

  &__media {
    position: absolute;
    inset: 0;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: 50% 70%;

      @media (prefers-reduced-motion: no-preference) {
        animation: hero-settle 2.8s $ease both;
      }
    }

    // Degradado: la parte baja de la foto oscurece para que el texto se lea siempre.
    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background:
        linear-gradient(180deg, rgba($night, 0.35) 0%, transparent 30%),
        linear-gradient(0deg, rgba($night, 0.92) 0%, rgba($night, 0.7) 45%, transparent 70%);
    }
  }

  &__content {
    position: relative;
    @include container(1320px);
    padding-block: 7rem 4.5rem;

    @include from('md') {
      padding-bottom: 3.5rem;
    }
  }

  &__eyebrow {
    @include eyebrow;
    color: $accent-light;
    margin-bottom: 1rem;
  }

  &__title {
    @include display(clamp(2.6rem, 1.5rem + 5.4vw, 5.6rem), 500);
    max-width: 15ch;

    // Desde tablet cada frase entra en una sola línea: deja aire para el buscador.
    @include from('md') {
      max-width: none;
    }
  }

  &__line {
    display: block;
    overflow: hidden;
    padding-bottom: 0.08em;

    &:last-child {
      font-style: italic;
      color: $accent-light;
    }
  }

  &__text {
    max-width: 34rem;
    margin-top: 1.25rem;
    color: $on-night-soft;
    font-size: $text-lg;
  }

  &__ctas {
    @include flex(row, center, flex-start, 0.75rem);
    flex-wrap: wrap;
    margin-top: 2rem;

    .btn {
      flex: 1 1 12rem;

      @include from('sm') {
        flex: 0 0 auto;
      }
    }
  }

  &__scroll {
    display: none;
    position: absolute;
    right: 2rem;
    bottom: 3.5rem;
    width: 1px;
    height: 4.5rem;
    background: rgba($on-night, 0.25);
    overflow: hidden;

    @include from('lg') {
      display: block;
    }

    span {
      display: block;
      width: 100%;
      height: 40%;
      background: $on-night;

      @media (prefers-reduced-motion: no-preference) {
        // Solo 3 vueltas: una pista, no algo que se mueva para siempre.
        animation: hero-scroll 2.4s $ease 3 both;
      }
    }
  }

  // Entrada escalonada al cargar.
  &__in {
    @media (prefers-reduced-motion: no-preference) {
      animation: hero-rise 1.2s $ease both;
      animation-delay: calc(0.25s + var(--d) * 0.12s);
    }
  }

  &__line &__in {
    display: block;

    @media (prefers-reduced-motion: no-preference) {
      animation-name: hero-line;
    }
  }
}

// Parallax suave: progresivo, solo donde hay scroll-driven animations.
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: scroll()) {
    .hero__media {
      animation: hero-parallax linear both;
      animation-timeline: scroll();
      animation-range: 0 100svh;
    }
  }
}

@keyframes hero-settle {
  from {
    scale: 1.14;
    opacity: 0.4;
  }
}

@keyframes hero-rise {
  from {
    opacity: 0;
    translate: 0 26px;
  }
}

@keyframes hero-line {
  from {
    translate: 0 105%;
  }
}

@keyframes hero-parallax {
  to {
    translate: 0 18%;
  }
}

@keyframes hero-scroll {
  0% {
    translate: 0 -100%;
  }
  100% {
    translate: 0 250%;
  }
}
</style>
