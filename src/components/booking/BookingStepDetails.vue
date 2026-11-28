<script setup lang="ts">
import { computed } from 'vue'
import { site } from '@/config/site'
import { useBooking } from '@/composables/useBooking'
import { formatShort } from '@/utils/dates'

const { form, esAlojamiento, noches } = useBooking()

const resumen = computed(() => {
  const motivo = site.booking.motivos.find((m) => m.value === form.motivo)!
  const partes: string[] = []
  if (esAlojamiento.value) {
    partes.push(site.rooms.list.find((r) => r.id === form.habitacion)!.name)
    if (form.llegada && form.salida)
      partes.push(`${formatShort(form.llegada)} → ${formatShort(form.salida)} · ${noches.value} n.`)
    partes.push(`${form.adultos + form.ninos} huésped(es)`)
  } else {
    if (form.llegada) partes.push(formatShort(form.llegada))
    partes.push(`${form.personas} persona(s)`)
  }
  return { motivo, partes }
})
</script>

<template>
  <div class="details">
    <div class="details__summary">
      <i :class="resumen.motivo.icon" aria-hidden="true"></i>
      <div>
        <strong>{{ resumen.motivo.label }}</strong>
        <p>{{ resumen.partes.join(' · ') }}</p>
      </div>
    </div>

    <div class="details__fields">
      <div class="details__field">
        <label for="bk-nombre">Nombre y apellido</label>
        <input
          id="bk-nombre"
          v-model="form.nombre"
          type="text"
          autocomplete="name"
          enterkeyhint="next"
          required
        />
      </div>
      <div class="details__field">
        <label for="bk-tel">Teléfono / WhatsApp</label>
        <input
          id="bk-tel"
          v-model="form.telefono"
          type="tel"
          inputmode="tel"
          autocomplete="tel"
          enterkeyhint="next"
          placeholder="09…"
          required
        />
      </div>
      <div class="details__field">
        <label for="bk-mail">Correo <span>(opcional)</span></label>
        <input
          id="bk-mail"
          v-model="form.correo"
          type="email"
          autocomplete="email"
          enterkeyhint="next"
        />
      </div>
      <div class="details__field">
        <label for="bk-nota">Comentario <span>(opcional)</span></label>
        <textarea
          id="bk-nota"
          v-model="form.nota"
          rows="3"
          :placeholder="
            esAlojamiento
              ? 'Hora estimada de llegada, empresa para factura…'
              : 'Ocasión, horario, requerimientos…'
          "
        ></textarea>
      </div>
    </div>

    <p class="details__note"><i class="fa-brands fa-whatsapp"></i> {{ site.booking.sendNote }}</p>
  </div>
</template>

<style scoped lang="scss">
.details {
  @include flex(column, stretch, flex-start, 1.5rem);

  &__summary {
    @include flex(row, flex-start, flex-start, 0.9rem);
    padding: 1rem 1.1rem;
    border-radius: $radius-md;
    background: $sand;

    > i {
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      background: $ink;
      color: $accent-light;
      @include flex(row, center, center);
      flex-shrink: 0;
    }

    strong {
      font-family: $font-display;
      font-size: 1.35rem;
      font-weight: 600;
      line-height: 1.1;
    }

    p {
      font-size: $text-sm;
      color: $ink-soft;
    }
  }

  &__fields {
    @include flex(column, stretch, flex-start, 1rem);
  }

  &__field {
    label span {
      color: $ink-muted;
      font-weight: 400;
    }

    input,
    textarea {
      padding: 0.85rem 1rem;
      border-radius: $radius-md;
    }

    textarea {
      resize: vertical;
      min-height: 5.5rem;
    }
  }

  &__note {
    @include flex(row, baseline, flex-start, 0.5rem);
    font-size: $text-sm;
    color: $ink-soft;

    i {
      color: #25d366;
    }
  }
}
</style>
