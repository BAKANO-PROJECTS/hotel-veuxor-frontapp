<script setup lang="ts">
import { site } from '@/config/site'
import { useBooking } from '@/composables/useBooking'
import { vReveal } from '@/directives/reveal'
import AppImage from '@/components/ui/AppImage.vue'
import SectionHead from './SectionHead.vue'

const { abrir } = useBooking()
</script>

<template>
  <section id="restaurante" class="rest" aria-labelledby="rest-title">
    <div class="rest__inner">
      <div class="rest__copy">
        <SectionHead
          id="rest-title"
          dark
          :eyebrow="site.restaurant.eyebrow"
          :title="site.restaurant.title"
          :text="site.restaurant.text"
        />
        <div v-reveal="3" class="rest__cta">
          <button
            type="button"
            class="btn btn--light btn--lg"
            @click="abrir({ motivo: 'restaurante' })"
          >
            <i class="fa-solid fa-utensils"></i> {{ site.restaurant.cta }}
          </button>
        </div>
        <figure v-reveal:img="2" class="rest__img rest__img--wide">
          <AppImage
            name="rest-corte"
            alt="Corte a la piedra con chimichurri"
            sizes="(min-width: 1024px) 36vw, 90vw"
          />
        </figure>
      </div>

      <div class="rest__mosaic">
        <figure v-reveal:img class="rest__img rest__img--tall">
          <AppImage
            name="rest-brindis"
            alt="Copa de sangría de la casa en la terraza"
            sizes="(min-width: 1024px) 26vw, 55vw"
            :width="1067"
            :height="1600"
          />
        </figure>
        <div class="rest__stack">
          <figure v-reveal:img="1" class="rest__img">
            <AppImage
              name="rest-plato"
              alt="Pechuga en salsa con vegetales salteados"
              sizes="(min-width: 1024px) 20vw, 40vw"
            />
          </figure>
          <figure v-reveal:img="2" class="rest__img">
            <AppImage
              name="rest-postre"
              alt="Volcán de chocolate con helado de vainilla"
              sizes="(min-width: 1024px) 20vw, 40vw"
              :height="1165"
            />
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.rest {
  padding-block: $space-section;
  background: $night;
  color: $on-night;

  &__inner {
    @include container(1320px);
    @include flex(column, stretch, flex-start, 3rem);

    @include from('lg') {
      flex-direction: row;
      align-items: flex-start;
      gap: 4rem;
    }
  }

  &__copy {
    flex: 1 1 0;
    @include flex(column, flex-start, flex-start, 2rem);
  }

  &__cta {
    width: 100%;

    .btn {
      width: 100%;

      @include from('sm') {
        width: auto;
      }
    }
  }

  &__mosaic {
    flex: 1.15 1 0;
    @include flex(row, stretch, flex-start, 0.75rem);

    @include from('lg') {
      gap: 1rem;
      padding-top: 4rem;
    }
  }

  &__stack {
    flex: 1 1 0;
    @include flex(column, stretch, flex-start, 0.75rem);

    @include from('lg') {
      gap: 1rem;
      padding-top: 5rem;
    }

    .rest__img {
      flex: 1;
      aspect-ratio: 1;
    }
  }

  &__img {
    border-radius: $radius-md;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    &--tall {
      flex: 1.2 1 0;
      aspect-ratio: 2 / 3;
    }

    &--wide {
      width: 100%;
      aspect-ratio: 3 / 2;
      display: none;

      @include from('lg') {
        display: block;
      }
    }
  }
}
</style>
