<script setup lang="ts">
import { site } from '@/config/site'
import { vReveal } from '@/directives/reveal'
import AppImage from '@/components/ui/AppImage.vue'
import SectionHead from './SectionHead.vue'
</script>

<template>
  <section id="hotel" class="intro" aria-labelledby="intro-title">
    <div class="intro__inner">
      <div class="intro__copy">
        <SectionHead
          id="intro-title"
          :eyebrow="site.intro.eyebrow"
          :title="site.intro.title"
          :text="site.intro.text"
        />

        <dl class="intro__stats">
          <div
            v-for="(s, i) in site.intro.stats"
            :key="s.label"
            v-reveal="i + 2"
            class="intro__stat"
          >
            <dt>{{ s.label }}</dt>
            <dd>{{ s.value }}</dd>
          </div>
        </dl>
      </div>

      <div class="intro__visual">
        <figure v-reveal:img class="intro__img intro__img--main">
          <AppImage
            name="terraza-4"
            alt="Huéspedes brindando en la terraza"
            sizes="(min-width: 1024px) 34vw, 70vw"
            :width="900"
            :height="1600"
          />
        </figure>
        <figure v-reveal:img="2" class="intro__img intro__img--side">
          <AppImage
            name="rest-entrada"
            alt="Entrada de camarones servida en copa"
            sizes="(min-width: 1024px) 18vw, 40vw"
          />
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.intro {
  padding-block: $space-section;

  &__inner {
    @include container(1320px);
    @include flex(column, stretch, flex-start, 3.5rem);

    @include from('lg') {
      flex-direction: row;
      align-items: center;
      gap: 6rem;
    }
  }

  &__copy {
    flex: 1 1 0;
    @include flex(column, flex-start, flex-start, 3rem);
  }

  &__stats {
    width: 100%;
    @include flex(row, stretch, flex-start);
    border-top: 1px solid $line;
  }

  &__stat {
    flex: 1 1 0;
    padding: 1.25rem 0.75rem 0 0;
    @include flex(column-reverse, flex-start, flex-end, 0.25rem);

    & + & {
      padding-left: 1rem;
      border-left: 1px solid $line;
    }

    dd {
      @include display($display-sm, 500);
    }

    dt {
      font-size: $text-xs;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: $ink-muted;
    }
  }

  &__visual {
    position: relative;
    flex: 0 0 auto;
    width: 100%;
    padding-right: 28%;

    @include from('lg') {
      width: 44%;
      padding-right: 22%;
    }
  }

  &__img {
    border-radius: $radius-md;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    &--main {
      aspect-ratio: 3 / 4;
    }

    &--side {
      position: absolute;
      right: 0;
      bottom: -2.5rem;
      width: 46%;
      aspect-ratio: 1;
      border: 6px solid $paper;
      border-radius: $radius-md;
    }
  }
}
</style>
