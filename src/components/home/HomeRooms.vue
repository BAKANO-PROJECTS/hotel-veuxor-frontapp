<script setup lang="ts">
import { site } from '@/config/site'
import { useBooking } from '@/composables/useBooking'
import { formatMoney } from '@/utils/format'
import { vReveal } from '@/directives/reveal'
import AppImage from '@/components/ui/AppImage.vue'
import SectionHead from './SectionHead.vue'

const { abrir } = useBooking()
</script>

<template>
  <section id="habitaciones" class="rooms" aria-labelledby="rooms-title">
    <div class="rooms__head">
      <SectionHead
        id="rooms-title"
        :eyebrow="site.rooms.eyebrow"
        :title="site.rooms.title"
        :text="site.rooms.text"
      />
    </div>

    <!-- Móvil: carrusel con scroll-snap nativo. Desktop: fila de tres. -->
    <ul class="rooms__list">
      <li v-for="(room, i) in site.rooms.list" :key="room.id" v-reveal="i" class="rooms__item">
        <article class="room">
          <div class="room__media">
            <AppImage :name="room.image" :alt="room.name" sizes="(min-width: 1024px) 30vw, 82vw" />
            <span v-if="room.guests" class="room__guests"
              ><i class="fa-solid fa-user-group"></i> Hasta {{ room.guests }}</span
            >
          </div>
          <div class="room__body">
            <h3 class="room__name">{{ room.name }}</h3>
            <p class="room__desc">{{ room.description }}</p>
            <ul class="room__features">
              <li v-for="f in room.features" :key="f">{{ f }}</li>
            </ul>
            <div class="room__foot">
              <p class="room__price">
                <template v-if="room.price">
                  <strong>{{ formatMoney(room.price) }}</strong> {{ site.rooms.priceLabel }}
                </template>
                <template v-else>{{ site.rooms.noPrice }}</template>
              </p>
              <button
                type="button"
                class="btn btn--dark"
                :aria-label="`Reservar ${room.name}`"
                @click="abrir({ motivo: 'alojamiento', habitacion: room.id })"
              >
                Reservar
              </button>
            </div>
          </div>
        </article>
      </li>
    </ul>

    <p v-reveal class="rooms__corporate">
      <i class="fa-solid fa-building"></i> {{ site.rooms.corporate }}
    </p>
  </section>
</template>

<style scoped lang="scss">
.rooms {
  padding-block: $space-section;
  background: $sand;

  &__head {
    @include container(1320px);
    margin-bottom: $space-lg;
  }

  &__list {
    list-style: none;
    @include flex(row, stretch, flex-start, 1rem);
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding-inline: 1.25rem;
    padding: 0.25rem 1.25rem 1.5rem;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }

    @include from('lg') {
      max-width: 1320px;
      margin-inline: auto;
      padding-inline: 2rem;
      gap: 1.5rem;
      overflow: visible;
    }
  }

  &__corporate {
    @include container(1320px);
    @include flex(row, baseline, flex-start, 0.6rem);
    margin-top: 1rem;
    color: $ink-soft;
    font-size: $text-sm;

    i {
      color: $accent;
    }
  }
}

.rooms__item {
  flex: 0 0 min(82vw, 24rem);
  scroll-snap-align: start;
  @include flex(column, stretch, flex-start);

  @include from('lg') {
    flex: 1 1 0;
  }
}

.room {
  flex: 1;
  @include flex(column, stretch, flex-start);
  background: $surface;
  border-radius: $radius-md;
  overflow: hidden;
  box-shadow: $shadow-sm;
  transition: box-shadow 0.5s ease;

  &:hover {
    box-shadow: $shadow-md;
  }

  &__media {
    position: relative;
    aspect-ratio: 4 / 3;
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

  &__guests {
    position: absolute;
    left: 0.9rem;
    top: 0.9rem;
    @include flex(row, center, flex-start, 0.4rem);
    padding: 0.4rem 0.8rem;
    border-radius: $radius-pill;
    background: rgba($night, 0.7);
    backdrop-filter: blur(8px);
    color: $on-night;
    font-size: $text-xs;
    font-weight: 600;
  }

  &__body {
    flex: 1;
    @include flex(column, stretch, flex-start, 0.75rem);
    padding: 1.4rem 1.4rem 1.5rem;
  }

  &__name {
    @include display($display-sm, 500);
  }

  &__desc {
    color: $ink-soft;
    font-size: $text-sm;
  }

  &__features {
    list-style: none;
    @include flex(row, center, flex-start, 0.4rem);
    flex-wrap: wrap;

    li {
      padding: 0.3rem 0.7rem;
      border: 1px solid $line;
      border-radius: $radius-pill;
      font-size: $text-xs;
      font-weight: 600;
      color: $ink-soft;
    }
  }

  &__foot {
    margin-top: auto;
    padding-top: 1rem;
    @include flex(row, center, space-between, 1rem);
    border-top: 1px solid $line;
  }

  &__price {
    font-size: $text-sm;
    color: $ink-muted;

    strong {
      font-family: $font-display;
      font-size: 1.6rem;
      color: $ink;
    }
  }
}
</style>
