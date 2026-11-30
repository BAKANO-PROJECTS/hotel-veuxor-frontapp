<script setup lang="ts">
import { computed } from 'vue'
import { site } from '@/config/site'
import { useBooking } from '@/composables/useBooking'
import { formatMoney } from '@/utils/format'
import BaseStepper from '@/components/ui/BaseStepper.vue'
import ChoiceGroup from '@/components/ui/ChoiceGroup.vue'
import AppImage from '@/components/ui/AppImage.vue'

const { form, esAlojamiento } = useBooking()

const rooms = computed(() => site.rooms.list.map((r) => ({ ...r, value: r.id })))
const esEvento = computed(() => form.motivo === 'evento')
</script>

<template>
  <div class="who">
    <template v-if="esAlojamiento">
      <section class="who__block">
        <h2 class="who__label">Huéspedes</h2>
        <BaseStepper
          v-model="form.adultos"
          label="Adultos"
          hint="Desde 13 años"
          :min="1"
          :max="6"
        />
        <BaseStepper v-model="form.ninos" label="Niños" hint="Hasta 12 años" :max="4" />
      </section>

      <section class="who__block">
        <h2 class="who__label">Habitación</h2>
        <ChoiceGroup v-model="form.habitacion" label="Habitación" :options="rooms" variant="cards">
          <template #default="{ option, selected }">
            <span class="room">
              <AppImage class="room__img" :name="option.image" alt="" sizes="96px" />
              <span class="room__text">
                <strong>{{ option.name }}</strong>
                <small>
                  <template v-if="option.guests">Hasta {{ option.guests }} huéspedes · </template>
                  {{ option.price ? `${formatMoney(option.price)} / noche` : site.rooms.noPrice }}
                </small>
              </span>
              <i
                :class="[
                  'room__check',
                  selected ? 'fa-solid fa-circle-check' : 'fa-regular fa-circle',
                ]"
              ></i>
            </span>
          </template>
        </ChoiceGroup>
        <p class="who__note"><i class="fa-solid fa-building"></i> {{ site.rooms.corporate }}</p>
      </section>
    </template>

    <section v-else class="who__block">
      <h2 class="who__label">{{ esEvento ? 'Invitados' : 'Personas' }}</h2>
      <BaseStepper
        v-model="form.personas"
        :label="esEvento ? 'Invitados aproximados' : 'Personas'"
        :hint="esEvento ? 'De 10 en 10' : undefined"
        :min="esEvento ? 10 : 1"
        :max="esEvento ? 500 : 30"
        :step="esEvento ? 10 : 1"
      />
      <p v-if="form.motivo === 'restaurante'" class="who__note">
        <i class="fa-solid fa-circle-info"></i> {{ site.restaurant.note }}
      </p>
    </section>
  </div>
</template>

<style scoped lang="scss">
.who {
  @include flex(column, stretch, flex-start, 2rem);

  &__block {
    @include flex(column, stretch, flex-start, 0.75rem);
  }

  &__label {
    font-family: $font-principal;
    font-size: $text-sm;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: $ink-muted;
  }

  &__note {
    @include flex(row, baseline, flex-start, 0.5rem);
    font-size: $text-sm;
    color: $ink-soft;

    i {
      color: $accent;
    }
  }
}

.room {
  @include flex(row, center, flex-start, 0.9rem);

  &__img {
    width: 4.5rem;
    height: 4.5rem;
    object-fit: cover;
    border-radius: $radius-sm;
    flex-shrink: 0;
  }

  &__text {
    flex: 1;
    min-width: 0;
    @include flex(column, flex-start, center, 0.15rem);

    strong {
      font-family: $font-display;
      font-size: 1.3rem;
      font-weight: 600;
      line-height: 1.1;
    }

    small {
      font-size: $text-sm;
      color: $ink-muted;
    }
  }

  &__check {
    font-size: 1.2rem;
    color: rgba($ink, 0.25);
    transition: color 0.3s ease;

    &.fa-circle-check {
      color: $ink;
    }
  }
}
</style>
