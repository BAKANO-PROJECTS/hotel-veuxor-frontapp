import { computed, reactive, ref } from 'vue'
import { site, whatsappLink, type Motivo } from '@/config/site'
import { formatLong, nightsBetween } from '@/utils/dates'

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
})

const esAlojamiento = computed(() => form.motivo === 'alojamiento')
const noches = computed(() =>
  form.llegada && form.salida ? nightsBetween(form.llegada, form.salida) : 0,
)

/** Qué falta en cada paso; vacío = se puede avanzar. */
const faltantes = computed<string[][]>(() => [
  esAlojamiento.value
    ? ([!form.llegada && 'la fecha de llegada', !form.salida && 'la fecha de salida'].filter(
        Boolean,
      ) as string[])
    : ([!form.llegada && 'la fecha'].filter(Boolean) as string[]),
  [],
  [
    form.nombre.trim().length < 3 && 'tu nombre',
    form.telefono.replace(/\D/g, '').length < 9 && 'un teléfono válido',
  ].filter(Boolean) as string[],
])

function abrir(opts: { motivo?: Motivo; habitacion?: string } = {}) {
  if (opts.motivo && opts.motivo !== form.motivo) {
    form.motivo = opts.motivo
    form.salida = null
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
  if (form.nota.trim()) lineas.push(`Comentario: ${form.nota.trim()}`)
  return lineas.join('\n')
}

function enviar() {
  window.open(whatsappLink(mensaje()), '_blank', 'noopener')
}

export function useBooking() {
  return { abierto, paso, form, esAlojamiento, noches, faltantes, abrir, enviar }
}
