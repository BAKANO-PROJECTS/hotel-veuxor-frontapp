<script setup lang="ts">
import { computed, watch } from 'vue'
import { site } from '@/config/site'
import { useBooking } from '@/composables/useBooking'
import { formatShort } from '@/utils/dates'
import { formatPhoneEc } from '@/utils/format'
import FloatField from '@/components/ui/FloatField.vue'

const emit = defineEmits<{ go: [paso: number] }>()
const { form, esAlojamiento, noches, valido } = useBooking()
const f = site.booking.fields

const motivo = computed(() => site.booking.motivos.find((m) => m.value === form.motivo)!)
const extras = computed(() => site.booking.extras[form.motivo])

// Filas del ticket: qué se eligió y a qué paso volver para cambiarlo.
const filas = computed(() => {
  const r: { label: string; value: string; paso: number }[] = []
  if (form.llegada) {
    const fecha =
      esAlojamiento.value && form.salida
        ? `${formatShort(form.llegada)} → ${formatShort(form.salida)} · ${noches.value} ${noches.value === 1 ? 'noche' : 'noches'}`
        : formatShort(form.llegada)
    r.push({ label: 'Fechas', value: fecha, paso: 0 })
  }
  if (esAlojamiento.value) {
    const hab = site.rooms.list.find((x) => x.id === form.habitacion)!
    const n = form.adultos + form.ninos
    r.push({
      label: 'Habitación',
      value: `${hab.name} · ${n} ${n === 1 ? 'huésped' : 'huéspedes'}`,
      paso: 1,
    })
  } else {
    r.push({ label: 'Personas', value: String(form.personas), paso: 1 })
  }
  return r
})

function toggle(extra: string) {
  const i = form.extras.indexOf(extra)
  if (i >= 0) form.extras.splice(i, 1)
  else form.extras.push(extra)
}

// El teléfono se agrupa solo mientras se escribe.
watch(
  () => form.telefono,
  (v) => {
    const bonito = formatPhoneEc(v)
    if (bonito !== v) form.telefono = bonito
  },
)
</script>

<template>
  <div class="details">
    <section class="ticket" :aria-label="f.resumen">
      <header class="ticket__head">
        <i :class="motivo.icon" aria-hidden="true"></i>
        <div>
          <small>{{ f.resumen }}</small>
          <strong>{{ motivo.label }}</strong>
        </div>
      </header>
      <dl class="ticket__rows">
        <div v-for="fila in filas" :key="fila.label" class="ticket__row">
          <dt>{{ fila.label }}</dt>
          <dd>{{ fila.value }}</dd>
          <button type="button" class="ticket__edit" @click="emit('go', fila.paso)">
            {{ f.cambiar }}<span class="visually-hidden"> {{ fila.label.toLowerCase() }}</span>
          </button>
        </div>
      </dl>
    </section>

    <div class="details__fields">
      <FloatField
        id="bk-nombre"
        v-model="form.nombre"
        class="details__half"
        :label="f.nombre"
        icon="fa-regular fa-user"
        autocomplete="name"
        :valid="valido.nombre"
        error="Escribe tu nombre completo."
      />
      <FloatField
        id="bk-tel"
        v-model="form.telefono"
        class="details__half"
        :label="f.telefono"
        icon="fa-solid fa-mobile-screen"
        type="tel"
        inputmode="tel"
        autocomplete="tel"
        :valid="valido.telefono"
        error="Revisa el número: 10 dígitos, ej. 099 123 4567."
      />
      <FloatField
        id="bk-mail"
        v-model="form.correo"
        :label="f.correo"
        icon="fa-regular fa-envelope"
        type="email"
        inputmode="email"
        autocomplete="email"
        :valid="valido.correo"
        error="Ese correo no parece completo."
      />
    </div>

    <fieldset class="extras">
      <legend class="extras__label">{{ f.extras }}</legend>
      <div class="extras__list">
        <button
          v-for="extra in extras"
          :key="extra"
          type="button"
          class="extras__chip"
          :aria-pressed="form.extras.includes(extra)"
          @click="toggle(extra)"
        >
          <i class="fa-solid fa-plus" aria-hidden="true"></i>
          {{ extra }}
        </button>
      </div>
    </fieldset>

    <FloatField
      id="bk-nota"
      v-model="form.nota"
      :label="f.nota"
      icon="fa-regular fa-comment"
      multiline
    />

    <p class="details__note"><i class="fa-brands fa-whatsapp"></i> {{ site.booking.sendNote }}</p>
  </div>
</template>

<style scoped lang="scss" src="./BookingStepDetails.scss"></style>
