const money = new Intl.NumberFormat('es-EC', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
})

export function formatMoney(value: number): string {
  return money.format(value)
}

const date = new Intl.DateTimeFormat('es-EC', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export function formatDate(value: string | Date): string {
  return date.format(typeof value === 'string' ? new Date(value) : value)
}

/**
 * Teléfono de Ecuador mientras se escribe: 099 123 4567 (celular) o 07 293 2423 (fijo).
 * Con +593 adelante se respeta y se agrupa igual. Solo agrupa: no valida.
 */
export function formatPhoneEc(value: string): string {
  const plus = value.trim().startsWith('+')
  const d = value.replace(/\D/g, '').slice(0, plus ? 12 : 10)
  if (plus) {
    const rest = d.slice(3)
    const groups = rest.startsWith('9')
      ? [rest.slice(0, 2), rest.slice(2, 5), rest.slice(5)]
      : [rest.slice(0, 1), rest.slice(1, 4), rest.slice(4)]
    return ['+' + d.slice(0, 3), ...groups].filter(Boolean).join(' ')
  }
  const groups = d.startsWith('09')
    ? [d.slice(0, 3), d.slice(3, 6), d.slice(6)]
    : [d.slice(0, 2), d.slice(2, 5), d.slice(5)]
  return groups.filter(Boolean).join(' ')
}

/** Celular (09 + 8 dígitos), fijo (0X + 7) o con +593. */
export function isPhoneEc(value: string): boolean {
  const d = value.replace(/\D/g, '')
  return /^09\d{8}$/.test(d) || /^0[2-7]\d{7}$/.test(d) || /^593\d{8,9}$/.test(d)
}
