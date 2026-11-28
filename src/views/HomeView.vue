<script setup lang="ts">
import HomeHero from '@/components/home/HomeHero.vue'
import HomeIntro from '@/components/home/HomeIntro.vue'
import HomeRooms from '@/components/home/HomeRooms.vue'
import HomeRestaurant from '@/components/home/HomeRestaurant.vue'
import HomeWork from '@/components/home/HomeWork.vue'
import HomeWellness from '@/components/home/HomeWellness.vue'
import HomeGallery from '@/components/home/HomeGallery.vue'
import HomeLocation from '@/components/home/HomeLocation.vue'
import MobileBookBar from '@/layout/MobileBookBar.vue'
</script>

<template>
  <div class="home">
    <HomeHero />
    <HomeIntro />
    <HomeRooms />
    <HomeRestaurant />
    <HomeWork />
    <HomeWellness />
    <HomeGallery />
    <HomeLocation />
    <MobileBookBar />
  </div>
</template>
