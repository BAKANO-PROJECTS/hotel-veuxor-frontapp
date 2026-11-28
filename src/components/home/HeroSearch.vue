<script setup lang="ts">
import { useBooking } from '@/composables/useBooking'
import { formatShort } from '@/utils/dates'

// Barra tipo buscador del hero (desde tablet). No tiene campos propios:
// muestra lo elegido y abre la hoja de reserva, que es donde se edita.
const { abrir, form } = useBooking()
</script>

<template>
  <button type="button" class="search" @click="abrir({ motivo: 'alojamiento' })">
    <span class="search__field">
      <small>Llegada</small>
      <span>{{ form.llegada ? formatShort(form.llegada) : 'Agregar fecha' }}</span>
    </span>
    <span class="search__field">
      <small>Salida</small>
      <span>{{ form.salida ? formatShort(form.salida) : 'Agregar fecha' }}</span>
    </span>
    <span class="search__field">
      <small>Huéspedes</small>
      {{ form.adultos + form.ninos }}
      {{ form.adultos + form.ninos === 1 ? 'persona' : 'personas' }}
    </span>
    <span class="search__go">
      <i class="fa-solid fa-magnifying-glass"></i> Ver disponibilidad
    </span>
  </button>
</template>

<style scoped lang="scss">
.search {
  display: none;
  margin-top: 2.5rem;
  width: 100%;
  max-width: 58rem;
  padding: 0.5rem;
  border-radius: $radius-pill;
  background: rgba($paper, 0.96);
  color: $ink;
  text-align: left;
  box-shadow: $shadow-lg;
  transition: box-shadow 0.4s ease;

  @include from('md') {
    @include flex(row, center, flex-start);
  }

  &:hover {
    box-shadow: 0 34px 90px rgba($night, 0.45);
  }

  &__field {
    flex: 1;
    @include flex(column, flex-start, center, 0.1rem);
    padding: 0.55rem 1.4rem;
    font-weight: 600;

    span::first-letter {
      text-transform: uppercase;
    }

    & + & {
      border-left: 1px solid $line;
    }

    small {
      font-size: $text-xs;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: $ink-muted;
    }
  }

  &__go {
    @include flex(row, center, center, 0.6rem);
    padding: 1rem 1.6rem;
    border-radius: $radius-pill;
    background: $ink;
    color: $surface;
    font-size: $text-sm;
    font-weight: 600;
    white-space: nowrap;
    transition: background-color 0.3s ease;
  }

  &:hover &__go {
    background: $accent-deep;
  }
}
</style>
