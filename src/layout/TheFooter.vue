<script setup lang="ts">
import { site, whatsappLink } from '@/config/site'
import BrandMark from '@/components/brand/BrandMark.vue'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer__inner">
      <div class="footer__brand">
        <BrandMark />
        <p>{{ site.tagline }}. {{ site.reception }}.</p>
      </div>

      <nav class="footer__col" aria-label="Secciones">
        <h2 class="footer__heading">Hotel</h2>
        <RouterLink v-for="link in site.nav" :key="link.to" :to="link.to">{{
          link.label
        }}</RouterLink>
      </nav>

      <div class="footer__col">
        <h2 class="footer__heading">Contacto</h2>
        <a :href="site.phone.href">{{ site.phone.label }}</a>
        <a :href="whatsappLink()" target="_blank" rel="noopener"
          >WhatsApp {{ site.mobile.label }}</a
        >
        <a :href="`mailto:${site.email}`">{{ site.email }}</a>
        <a :href="site.mapsUrl" target="_blank" rel="noopener"
          >{{ site.address }}<br />{{ site.city }}</a
        >
      </div>
    </div>

    <div class="footer__legal">
      <span>© {{ year }} {{ site.name }}</span>
      <span>Machala, Ecuador</span>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  background: $night;
  color: $on-night-soft;
  padding-block: $space-xl 1.5rem;
  padding-bottom: calc(6rem + env(safe-area-inset-bottom));

  @include from('md') {
    padding-bottom: 1.5rem;
  }

  &__inner {
    @include container(1320px);
    @include flex(column, flex-start, flex-start, 2.5rem);

    @include from('md') {
      flex-direction: row;
      justify-content: space-between;
    }
  }

  &__brand {
    max-width: 22rem;
    color: $on-night;
    @include flex(column, flex-start, flex-start, 1.25rem);

    p {
      color: $on-night-soft;
      font-size: $text-sm;
    }
  }

  &__col {
    @include flex(column, flex-start, flex-start, 0.6rem);
    font-size: $text-sm;

    a {
      transition: color 0.25s ease;

      &:hover {
        color: $accent-light;
      }
    }
  }

  &__heading {
    font-family: $font-principal;
    font-size: $text-xs;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: $accent-light;
    margin-bottom: 0.4rem;
  }

  &__legal {
    @include container(1320px);
    @include flex(row, center, space-between, 1rem);
    flex-wrap: wrap;
    margin-top: $space-lg;
    padding-top: 1.25rem;
    border-top: 1px solid $night-line;
    font-size: $text-xs;
  }
}
</style>
