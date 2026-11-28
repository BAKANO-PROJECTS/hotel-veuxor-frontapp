import { computed, reactive, ref } from 'vue'
import { site, whatsappLink, type Motivo } from '@/config/site'
import { formatLong, formatShort, nightsBetween } from '@/utils/dates'
import { isPhoneEc } from '@/utils/format'

/**
 * Estado compartido de la solicitud de reserva: cualquier botón de la página
 * (hero, tarjetas, menú, barra móvil) abre la misma hoja con su contexto.
 *
 * shortcut: la solicitud sale por WhatsApp; cuando exista el backapp con
 * PayPhone, enviar() pasa a crear la reserva en el API y cobrar ahí.
 */

const abierto = ref(false)
const paso = ref(0)

const form = reactive({
  motivo: 'alojamiento' as Motivo,
  llegada: null as Date | null,
  salida: null as Date | null,
  adultos: 2,
  ninos: 0,
  personas: 2,
  habitacion: site.rooms.list[0]!.id,
  nombre: '',
  telefono: '',
  correo: '',
  nota: '',
  extras: [] as string[],
})

const esAlojamiento = computed(() => form.motivo === 'alojamiento')
const noches = computed(() =>
  form.llegada && form.salida ? nightsBetween(form.llegada, form.salida) : 0,
)

/** Una línea con lo elegido, para el pie de la hoja. */
const resumenCorto = computed(() => {
  if (!form.llegada) return esAlojamiento.value ? 'Elige tu llegada y tu salida' : 'Elige una fecha'
  const llegada = formatShort(form.llegada)
  if (!esAlojamiento.value)
    return `${llegada} · ${form.personas} ${form.personas === 1 ? 'persona' : 'personas'}`
  if (!form.salida) return `${llegada} → elige la salida`
  const huespedes = form.adultos + form.ninos
  return `${llegada} → ${formatShort(form.salida)} · ${noches.value} ${noches.value === 1 ? 'noche' : 'noches'} · ${huespedes} ${huespedes === 1 ? 'huésped' : 'huéspedes'}`
})

/** Validez de cada dato en vivo (null = todavía vacío, no se marca nada). */
const valido = computed(() => ({
  nombre: form.nombre.trim() ? form.nombre.trim().length >= 3 : null,
  telefono: form.telefono.trim() ? isPhoneEc(form.telefono) : null,
  correo: form.correo.trim() ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.correo.trim()) : null,
}))

/** Qué falta en cada paso; vacío = se puede avanzar. */
const faltantes = computed<string[][]>(() => [
  esAlojamiento.value
    ? ([!form.llegada && 'la fecha de llegada', !form.salida && 'la fecha de salida'].filter(
        Boolean,
      ) as string[])
    : ([!form.llegada && 'la fecha'].filter(Boolean) as string[]),
  [],
  [
    !valido.value.nombre && 'tu nombre',
    !valido.value.telefono && 'un teléfono válido',
    valido.value.correo === false && 'un correo válido',
  ].filter(Boolean) as string[],
])

function abrir(opts: { motivo?: Motivo; habitacion?: string } = {}) {
  if (opts.motivo && opts.motivo !== form.motivo) {
    form.motivo = opts.motivo
    form.salida = null
    form.extras = []
  }
  if (opts.habitacion) form.habitacion = opts.habitacion
  paso.value = 0
  abierto.value = true
}

function mensaje(): string {
  const motivo = site.booking.motivos.find((m) => m.value === form.motivo)!.label
  const lineas = [`Hola, quiero solicitar una reserva en ${site.name}.`, '', `*${motivo}*`]
  if (esAlojamiento.value && form.llegada && form.salida) {
    const hab = site.rooms.list.find((r) => r.id === form.habitacion)
    lineas.push(
      `Habitación: ${hab?.name}`,
      `Llegada: ${formatLong(form.llegada)}`,
      `Salida: ${formatLong(form.salida)} (${noches.value} ${noches.value === 1 ? 'noche' : 'noches'})`,
      `Huéspedes: ${form.adultos} adulto(s)${form.ninos ? `, ${form.ninos} niño(s)` : ''}`,
    )
  } else if (form.llegada) {
    lineas.push(`Fecha: ${formatLong(form.llegada)}`, `Personas: ${form.personas}`)
  }
  lineas.push('', `Nombre: ${form.nombre.trim()}`, `Teléfono: ${form.telefono.trim()}`)
  if (form.correo.trim()) lineas.push(`Correo: ${form.correo.trim()}`)
  if (form.extras.length) lineas.push(`Pedidos: ${form.extras.join(', ')}`)
  if (form.nota.trim()) lineas.push(`Comentario: ${form.nota.trim()}`)
  return lineas.join('\n')
}

function enviar() {
  window.open(whatsappLink(mensaje()), '_blank', 'noopener')
}

export function useBooking() {
  return {
    abierto,
    paso,
    form,
    esAlojamiento,
    noches,
    resumenCorto,
    valido,
    faltantes,
    abrir,
    enviar,
  }
}
