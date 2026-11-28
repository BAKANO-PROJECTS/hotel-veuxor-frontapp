<script setup lang="ts">
import { site } from '@/config/site'
import { vReveal } from '@/directives/reveal'
import AppImage from '@/components/ui/AppImage.vue'
import SectionHead from './SectionHead.vue'
</script>

<template>
  <section id="bienestar" class="well" aria-labelledby="well-title">
    <div class="well__media">
      <AppImage name="piscina" alt="Piscina del hotel iluminada al atardecer" sizes="100vw" />
    </div>

    <div class="well__inner">
      <SectionHead
        id="well-title"
        dark
        :eyebrow="site.wellness.eyebrow"
        :title="site.wellness.title"
        :text="site.wellness.text"
      />

      <ul class="well__list">
        <li
          v-for="(item, i) in site.wellness.items"
          :key="item.name"
          v-reveal="i"
          class="well__item"
        >
          <i :class="item.icon" aria-hidden="true"></i>
          <div>
            <h3>{{ item.name }}</h3>
            <p>{{ item.text }}</p>
          </div>
        </li>
      </ul>

      <figure v-reveal:img="2" class="well__gym">
        <AppImage
          name="gimnasio"
          alt="Gimnasio con máquinas de cardio"
          sizes="(min-width: 1024px) 28vw, 90vw"
        />
      </figure>
    </div>
  </section>
</template>

<style scoped lang="scss">
.well {
  position: relative;
  padding-block: $space-section;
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
    }

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(
        0deg,
        rgba($night, 0.94) 10%,
        rgba($night, 0.5) 60%,
        rgba($night, 0.3)
      );
    }
  }

  // Parallax inverso suave del fondo mientras la sección cruza la pantalla.
  @media (prefers-reduced-motion: no-preference) {
    @supports ((animation-timeline: view()) and (animation-range: entry)) {
      &__media img {
        animation: well-drift linear both;
        animation-timeline: view();
        animation-range: cover;
        // shortcut: la imagen se escala 1.15 para que el desplazamiento no muestre bordes.
        scale: 1.15;
      }
    }
  }

  &__inner {
    position: relative;
    @include container(1320px);
    @include flex(column, flex-start, flex-start, 2.5rem);
    min-height: 80svh;
    justify-content: flex-end;

    @include from('lg') {
      flex-direction: row;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
    }
  }

  &__list {
    list-style: none;
    width: 100%;
    @include flex-cards(220px, 0.75rem);

    @include from('lg') {
      order: 3;
    }
  }

  &__item {
    @include flex(row, flex-start, flex-start, 0.9rem);
    padding: 1.2rem;
    border: 1px solid $night-line;
    border-radius: $radius-md;
    background: rgba($night, 0.45);
    backdrop-filter: blur(10px);

    i {
      font-size: 1.25rem;
      color: $accent-light;
      padding-top: 0.2rem;
    }

    h3 {
      font-family: $font-display;
      font-size: 1.45rem;
      font-weight: 500;
    }

    p {
      font-size: $text-sm;
      color: $on-night-soft;
    }
  }

  &__gym {
    width: 100%;
    aspect-ratio: 16 / 10;
    border-radius: $radius-md;

    @include from('lg') {
      width: 30%;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
}

@keyframes well-drift {
  from {
    translate: 0 -6%;
  }
  to {
    translate: 0 6%;
  }
}
</style>
