<script setup lang="ts">
import TheHeader from '@/layout/TheHeader.vue'
import TheFooter from '@/layout/TheFooter.vue'
import ToastList from '@/components/ui/ToastList.vue'
import BookingSheet from '@/components/booking/BookingSheet.vue'
</script>

<template>
  <div class="app">
    <a href="#contenido" class="app__skip">Saltar al contenido</a>
    <TheHeader />
    <main id="contenido" class="app__main">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    <TheFooter />
    <BookingSheet />
    <ToastList />
  </div>
</template>

<style scoped lang="scss">
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  &__main {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  &__skip {
    position: fixed;
    left: 1rem;
    top: 1rem;
    z-index: 100;
    padding: 0.7rem 1.2rem;
    border-radius: $radius-pill;
    background: $ink;
    color: $surface;
    translate: 0 -200%;
    transition: translate 0.3s $ease;

    &:focus-visible {
      translate: 0 0;
    }
  }
}
</style>
