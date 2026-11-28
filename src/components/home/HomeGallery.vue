<script setup lang="ts">
import { site } from '@/config/site'
import AppImage from '@/components/ui/AppImage.vue'
import SectionHead from './SectionHead.vue'
</script>

<template>
  <section id="terraza" class="gal" aria-labelledby="gal-title">
    <div class="gal__head">
      <SectionHead
        id="gal-title"
        :eyebrow="site.terrace.eyebrow"
        :title="site.terrace.title"
        :text="site.terrace.text"
      />
    </div>

    <!-- Tira con scroll horizontal nativo: se desliza con el dedo, la rueda o el teclado. -->
    <ul class="gal__strip" tabindex="0" aria-label="Fotos de la terraza">
      <li
        v-for="img in site.terrace.images"
        :key="img.name"
        class="gal__item"
        :class="{ 'gal__item--tall': img.tall }"
      >
        <AppImage
          :name="img.name"
          :alt="img.alt"
          :width="img.tall ? 1067 : 1600"
          :height="img.tall ? 1600 : 1067"
          sizes="(min-width: 768px) 40vw, 80vw"
        />
      </li>
    </ul>
  </section>
</template>

<style scoped lang="scss">
.gal {
  padding-block: $space-section;
  overflow: clip;

  &__head {
    @include container(1320px);
    margin-bottom: $space-lg;
  }

  &__strip {
    list-style: none;
    @include flex(row, center, flex-start, 0.75rem);
    overflow-x: auto;
    scroll-snap-type: x proximity;
    scroll-padding-inline: 1.25rem;
    padding: 0.5rem 1.25rem 1.25rem;
    scrollbar-width: thin;
    scrollbar-color: $line transparent;
    border-radius: $radius-sm;

    @include from('md') {
      gap: 1rem;
      padding-inline: 2rem;
      scroll-padding-inline: 2rem;
    }
  }

  &__item {
    flex: 0 0 auto;
    height: clamp(15rem, 46vw, 30rem);
    aspect-ratio: 3 / 2;
    scroll-snap-align: start;
    border-radius: $radius-md;
    overflow: hidden;

    &--tall {
      aspect-ratio: 2 / 3;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  // Las fotos crecen levemente al entrar desde el borde: decorativo, solo si hay soporte.
  @media (prefers-reduced-motion: no-preference) {
    @supports ((animation-timeline: view()) and (animation-range: entry)) {
      &__item img {
        animation: gal-in linear both;
        animation-timeline: view(inline);
        animation-range: entry 0% entry 100%;
      }
    }
  }
}

@keyframes gal-in {
  from {
    scale: 1.18;
    opacity: 0.4;
  }
}
</style>
