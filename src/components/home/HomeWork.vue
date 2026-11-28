<script setup lang="ts">
import { site } from '@/config/site'
import { useBooking } from '@/composables/useBooking'
import { vReveal } from '@/directives/reveal'
import AppImage from '@/components/ui/AppImage.vue'
import SectionHead from './SectionHead.vue'

const { abrir } = useBooking()
</script>

<template>
  <section id="trabajo" class="work" aria-labelledby="work-title">
    <div class="work__inner">
      <SectionHead id="work-title" :eyebrow="site.work.eyebrow" :title="site.work.title" />

      <ul class="work__list">
        <li v-for="(item, i) in site.work.items" :key="item.name" v-reveal="i">
          <article class="space">
            <div class="space__media">
              <AppImage
                :name="item.image"
                :alt="item.name"
                sizes="(min-width: 1024px) 30vw, 90vw"
              />
              <span class="space__tag">{{ item.tag }}</span>
            </div>
            <div class="space__body">
              <span class="space__num">{{ String(i + 1).padStart(2, '0') }}</span>
              <h3 class="space__name">{{ item.name }}</h3>
              <p class="space__text">{{ item.text }}</p>
              <button type="button" class="space__cta" @click="abrir({ motivo: item.motivo })">
                {{ item.cta }} <i class="fa-solid fa-arrow-right-long"></i>
              </button>
            </div>
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="scss">
.work {
  padding-block: $space-section;

  &__inner {
    @include container(1320px);
    @include flex(column, stretch, flex-start, $space-lg);
  }

  &__list {
    list-style: none;
    @include flex-cards(300px, 1.5rem);
  }
}

.space {
  height: 100%;
  @include flex(column, stretch, flex-start);

  &__media {
    position: relative;
    aspect-ratio: 4 / 3;
    border-radius: $radius-md;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: scale 1.2s $ease;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    &:hover &__media img {
      scale: 1.05;
    }
  }

  &__tag {
    position: absolute;
    left: 0.9rem;
    bottom: 0.9rem;
    padding: 0.4rem 0.85rem;
    border-radius: $radius-pill;
    background: rgba($paper, 0.92);
    font-size: $text-xs;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  &__body {
    flex: 1;
    @include flex(column, flex-start, flex-start, 0.6rem);
    padding: 1.4rem 0.25rem 0;
  }

  &__num {
    font-size: $text-xs;
    font-weight: 700;
    letter-spacing: 0.12em;
    color: $accent-deep;
  }

  &__name {
    @include display($display-sm, 500);
  }

  &__text {
    color: $ink-soft;
  }

  &__cta {
    margin-top: auto;
    padding-top: 0.6rem;
    @include flex(row, center, flex-start, 0.6rem);
    font-size: $text-sm;
    font-weight: 700;
    letter-spacing: 0.04em;
    border-bottom: 1px solid $ink;
    padding-bottom: 0.2rem;

    i {
      transition: translate 0.4s $ease;
    }

    &:hover i {
      translate: 0.3rem 0;
    }
  }
}
</style>
