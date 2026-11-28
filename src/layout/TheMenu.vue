<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { useRouter } from 'vue-router'
import { site, whatsappLink } from '@/config/site'
import { useTopLayer } from '@/composables/useTopLayer'
import { useBooking } from '@/composables/useBooking'
import BrandMark from '@/components/brand/BrandMark.vue'
import AppImage from '@/components/ui/AppImage.vue'

const open = defineModel<boolean>('open', { required: true })
const dialog = ref<HTMLDialogElement | null>(null)
const active = ref(0)
const router = useRouter()
const { abrir } = useBooking()

useTopLayer(dialog, open)

// Primero se suelta el candado de scroll, después se navega: si no, el
// scroll suave hacia la sección no tiene a dónde moverse.
async function go(to: string) {
  open.value = false
  await nextTick()
  router.push(to)
}

function reservar() {
  open.value = false
  abrir()
}
</script>

<template>
  <dialog ref="dialog" class="menu" aria-label="Menú">
    <div class="menu__bar">
      <a href="/" class="menu__logo" @click.prevent="go('/')"><BrandMark compact /></a>
      <button
        type="button"
        class="menu__close"
        autofocus
        aria-label="Cerrar menú"
        @click="open = false"
      >
        <span></span><span></span>
      </button>
    </div>

    <div class="menu__body">
      <nav class="menu__nav" aria-label="Secciones">
        <ol>
          <li v-for="(link, i) in site.nav" :key="link.to" :style="{ '--i': i }">
            <a
              :href="link.to"
              class="menu__link"
              :class="{ 'is-active': active === i }"
              @click.prevent="go(link.to)"
              @pointerenter="active = i"
              @focus="active = i"
            >
              <small>{{ String(i + 1).padStart(2, '0') }}</small>
              <span>{{ link.label }}</span>
            </a>
          </li>
        </ol>
      </nav>

      <div class="menu__visual" aria-hidden="true">
        <AppImage
          v-for="(link, i) in site.nav"
          :key="link.image"
          :name="link.image"
          alt=""
          sizes="45vw"
          class="menu__img"
          :class="{ 'is-active': active === i }"
          fetchpriority="low"
        />
      </div>
    </div>

    <div class="menu__foot">
      <div class="menu__contact">
        <a :href="site.phone.href"><i class="fa-solid fa-phone"></i> {{ site.phone.label }}</a>
        <a :href="whatsappLink()" target="_blank" rel="noopener"
          ><i class="fa-brands fa-whatsapp"></i> {{ site.mobile.label }}</a
        >
        <a :href="`mailto:${site.email}`"
          ><i class="fa-regular fa-envelope"></i> {{ site.email }}</a
        >
        <span><i class="fa-solid fa-location-dot"></i> {{ site.address }}, Machala</span>
      </div>
      <button type="button" class="btn btn--light btn--lg menu__cta" @click="reservar">
        Reservar estadía
      </button>
    </div>
  </dialog>
</template>

<style scoped lang="scss" src="./TheMenu.scss"></style>
