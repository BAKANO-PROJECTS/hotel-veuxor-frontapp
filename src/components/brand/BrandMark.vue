<script setup lang="ts">
// Logo oficial del hotel tal cual (PNG blanco sobre transparente, 200×50 px).
// shortcut: el PNG es chico y en pantallas 2x se ve algo suave; cambiar por el vector cuando el hotel lo envíe.
defineProps<{ compact?: boolean }>()
</script>

<template>
  <img
    class="brand"
    :class="{ 'brand--compact': compact }"
    src="/logo-veuxor.png"
    width="200"
    height="50"
    alt="Veuxor Executive Hotel"
  />
</template>

<style scoped lang="scss">
.brand {
  display: block;
  width: 12.5rem;
  height: auto;

  &--compact {
    width: 10rem;
  }
}
</style>
