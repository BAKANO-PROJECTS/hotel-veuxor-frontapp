<script setup lang="ts">
import { site } from '@/config/site'
import { useBooking } from '@/composables/useBooking'
import { formatShort } from '@/utils/dates'
import ChoiceGroup from '@/components/ui/ChoiceGroup.vue'
import BaseCalendar from '@/components/ui/BaseCalendar.vue'

const { form, esAlojamiento, noches } = useBooking()
</script>

<template>
  <div class="when">
    <section class="when__block">
      <h2 class="when__label">¿Qué deseas reservar?</h2>
      <ChoiceGroup
        v-model="form.motivo"
        label="Qué deseas reservar"
        :options="site.booking.motivos"
      >
        <template #default="{ option }">
          <i :class="option.icon" aria-hidden="true"></i>
          {{ option.label }}
        </template>
      </ChoiceGroup>
    </section>

    <section class="when__block">
      <div class="when__fields" aria-live="polite">
        <div class="when__field" :class="{ 'is-set': form.llegada }">
          <span>{{ esAlojamiento ? 'Llegada' : 'Fecha' }}</span>
          <strong>{{ form.llegada ? formatShort(form.llegada) : 'Elige un día' }}</strong>
        </div>
        <template v-if="esAlojamiento">
          <i class="fa-solid fa-arrow-right-long when__sep" aria-hidden="true"></i>
          <div class="when__field" :class="{ 'is-set': form.salida }">
            <span>Salida</span>
            <strong>{{
              form.salida ? formatShort(form.salida) : form.llegada ? 'Elige la salida' : '—'
            }}</strong>
          </div>
        </template>
      </div>
      <!-- El espacio queda reservado: el calendario no salta al aparecer las noches -->
      <p class="when__nights" aria-live="polite">
        <Transition name="fade">
          <span v-if="noches">{{ noches }} {{ noches === 1 ? 'noche' : 'noches' }}</span>
        </Transition>
      </p>

      <BaseCalendar
        v-if="esAlojamiento"
        v-model:start="form.llegada"
        v-model:end="form.salida"
        range
      />
      <BaseCalendar v-else v-model:start="form.llegada" />
    </section>
  </div>
</template>

<style scoped lang="scss">
.when {
  @include flex(column, stretch, flex-start, 1.75rem);

  &__block {
    @include flex(column, stretch, flex-start, 1rem);
  }

  &__label {
    font-family: $font-principal;
    font-size: $text-sm;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: $ink-muted;
  }

  &__fields {
    @include flex(row, center, flex-start, 0.75rem);
    padding: 0.9rem 1rem;
    border: 1px solid $line;
    border-radius: $radius-md;
    background: $surface;
  }

  &__field {
    flex: 1 1 0;
    min-width: 0;
    @include flex(column, flex-start, center, 0.1rem);

    span {
      font-size: $text-xs;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: $ink-muted;
    }

    strong {
      font-weight: 600;
      display: block;
      color: $ink-muted;
      transition: color 0.3s ease;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    // Solo la primera letra: "Vie, 4 dic", no "Vie, 4 Dic".
    &.is-set strong {
      color: $ink;

      &::first-letter {
        text-transform: uppercase;
      }
    }
  }

  &__sep {
    color: $accent;
  }

  &__nights {
    min-height: 1.4em;
    margin-top: -0.5rem;
    font-size: $text-sm;
    font-weight: 600;
    color: $accent-deep;
  }
}
</style>
