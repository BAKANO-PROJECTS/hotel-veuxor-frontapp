/**
 * Fechas de calendario (sin hora). Siempre a medianoche local: una reserva es
 * "el 4 de diciembre", no un instante, así que nunca se pasa por UTC.
 */

const DAY = 86_400_000

export function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

export function addDays(d: Date, n: number): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
}

export function addMonths(d: Date, n: number): Date {
  return new Date(d.getFullYear(), d.getMonth() + n, 1)
}

export function sameDay(a: Date | null, b: Date | null): boolean {
  return !!a && !!b && a.getTime() === b.getTime()
}

/** Noches entre dos fechas. Math.round absorbe el cambio de hora (Ecuador no tiene, otros sí). */
export function nightsBetween(a: Date, b: Date): number {
  return Math.round((startOfDay(b).getTime() - startOfDay(a).getTime()) / DAY)
}

/** Semanas del mes, de lunes a domingo; null rellena los huecos antes del 1 y después del último día. */
export function monthMatrix(month: Date): (Date | null)[][] {
  const first = new Date(month.getFullYear(), month.getMonth(), 1)
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const lead = (first.getDay() + 6) % 7 // lunes = 0
  const cells: (Date | null)[] = Array(lead).fill(null)
  for (let i = 1; i <= days; i++) cells.push(new Date(month.getFullYear(), month.getMonth(), i))
  while (cells.length % 7) cells.push(null)
  const weeks: (Date | null)[][] = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
  return weeks
}

/**
 * Regla del calendario de rango: el primer toque fija la llegada; el segundo,
 * si es posterior, la salida; si es igual o anterior, reinicia la llegada.
 */
export function pickRange(
  start: Date | null,
  end: Date | null,
  day: Date,
): { start: Date; end: Date | null } {
  if (!start || end || day.getTime() <= start.getTime()) return { start: day, end: null }
  return { start, end: day }
}

/** A qué día mueve cada tecla dentro del calendario; null si la tecla no es de navegación. */
export function keyMove(key: string, d: Date): Date | null {
  const dow = (d.getDay() + 6) % 7 // lunes = 0
  switch (key) {
    case 'ArrowLeft':
      return addDays(d, -1)
    case 'ArrowRight':
      return addDays(d, 1)
    case 'ArrowUp':
      return addDays(d, -7)
    case 'ArrowDown':
      return addDays(d, 7)
    case 'Home':
      return addDays(d, -dow)
    case 'End':
      return addDays(d, 6 - dow)
    case 'PageUp':
      return new Date(d.getFullYear(), d.getMonth() - 1, d.getDate())
    case 'PageDown':
      return new Date(d.getFullYear(), d.getMonth() + 1, d.getDate())
    default:
      return null
  }
}

const fmtMonth = new Intl.DateTimeFormat('es-EC', { month: 'long', year: 'numeric' })
const fmtShort = new Intl.DateTimeFormat('es-EC', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})
const fmtLong = new Intl.DateTimeFormat('es-EC', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export const formatMonth = (d: Date) => fmtMonth.format(d)
export const formatShort = (d: Date) => fmtShort.format(d).replace(/\./g, '')
export const formatLong = (d: Date) => fmtLong.format(d)

export const WEEKDAYS = ['lu', 'ma', 'mi', 'ju', 'vi', 'sá', 'do']
