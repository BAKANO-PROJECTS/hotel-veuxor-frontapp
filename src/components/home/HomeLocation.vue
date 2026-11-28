<script setup lang="ts">
import { site, whatsappLink } from '@/config/site'
import { vReveal } from '@/directives/reveal'
import SectionHead from './SectionHead.vue'
</script>

<template>
  <section id="ubicacion" class="loc" aria-labelledby="loc-title">
    <div class="loc__inner">
      <div class="loc__info">
        <SectionHead id="loc-title" :eyebrow="site.location.eyebrow" :title="site.location.title" />

        <ul class="loc__list">
          <li v-reveal="1">
            <i class="fa-solid fa-location-dot"></i>
            <div>
              <strong>{{ site.address }}</strong>
              <span>{{ site.city }}</span>
            </div>
          </li>
          <li v-reveal="2">
            <i class="fa-solid fa-bell-concierge"></i>
            <div>
              <strong>{{ site.reception }}</strong>
              <span>{{ site.location.receptionNote }}</span>
            </div>
          </li>
          <li v-reveal="3">
            <i class="fa-solid fa-phone"></i>
            <div>
              <a :href="site.phone.href"
                ><strong>{{ site.phone.label }}</strong></a
              >
              <a :href="whatsappLink()" target="_blank" rel="noopener"
                >WhatsApp {{ site.mobile.label }}</a
              >
            </div>
          </li>
          <li v-reveal="4">
            <i class="fa-regular fa-envelope"></i>
            <div>
              <a :href="`mailto:${site.email}`"
                ><strong>{{ site.email }}</strong></a
              >
              <span>{{ site.location.emailNote }}</span>
            </div>
          </li>
        </ul>

        <div v-reveal="5">
          <a :href="site.mapsUrl" class="btn btn--dark btn--lg" target="_blank" rel="noopener">
            <i class="fa-solid fa-diamond-turn-right"></i> {{ site.location.cta }}
          </a>
        </div>
      </div>

      <div v-reveal:img="1" class="loc__map">
        <iframe
          :src="site.mapEmbed"
          :title="site.location.mapTitle"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.loc {
  padding-block: $space-section;
  background: $sand;

  &__inner {
    @include container(1320px);
    @include flex(column, stretch, flex-start, 3rem);

    @include from('lg') {
      flex-direction: row;
      align-items: stretch;
      gap: 5rem;
    }
  }

  &__info {
    flex: 1 1 0;
    @include flex(column, flex-start, flex-start, 2rem);
  }

  &__list {
    list-style: none;
    width: 100%;
    @include flex(column, stretch, flex-start);

    li {
      @include flex(row, flex-start, flex-start, 1rem);
      padding-block: 1rem;
      border-bottom: 1px solid $line;
    }

    i {
      width: 1.25rem;
      padding-top: 0.25rem;
      color: $accent;
      text-align: center;
    }

    div {
      @include flex(column, flex-start, flex-start, 0.15rem);
    }

    span,
    a:not(:first-child) {
      font-size: $text-sm;
      color: $ink-soft;
    }

    a {
      transition: color 0.25s ease;

      &:hover {
        color: $accent-deep;
      }
    }
  }

  &__map {
    flex: 1.2 1 0;
    min-height: 22rem;
    border-radius: $radius-md;
    overflow: hidden;
    background: $line;

    iframe {
      width: 100%;
      height: 100%;
      min-height: 22rem;
      border: 0;
      display: block;
      filter: grayscale(0.35) contrast(1.05);
    }
  }
}
</style>
