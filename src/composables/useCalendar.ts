import { computed, nextTick, ref, watch, type Ref, type ShallowRef } from 'vue'
import { addMonths, keyMove, pickRange, sameDay } from '@/utils/dates'

/**
 * Estado y teclado del calendario (BaseCalendar solo pinta).
 * `start`/`end` son los v-model del componente; `range` decide si el segundo
 * toque fija la salida.
 */
export function useCalendar(
  opts: { range: () => boolean; min: () => Date },
  start: Ref<Date | null>,
  end: Ref<Date | null>,
  grid: Readonly<ShallowRef<HTMLElement | null>>,
) {
  const view = ref(addMonths(start.value ?? opts.min(), 0))
  const focused = ref<Date>(start.value ?? opts.min())
  const hover = ref<Date | null>(null)
  const dir = ref<'next' | 'prev'>('next')

  const months = computed(() => [view.value, addMonths(view.value, 1)])
  const canPrev = computed(() => view.value.getTime() > addMonths(opts.min(), 0).getTime())
  const isDisabled = (d: Date) => d.getTime() < opts.min().getTime()

  // Meses visibles: 1 en móvil, 2 desde tablet (mismo corte que el CSS).
  const visibleCount = () => (window.matchMedia('(min-width: 768px)').matches ? 2 : 1)
  const monthOffset = (d: Date) =>
    (d.getFullYear() - view.value.getFullYear()) * 12 + d.getMonth() - view.value.getMonth()

  function move(n: number) {
    if (n < 0 && !canPrev.value) return
    dir.value = n > 0 ? 'next' : 'prev'
    view.value = addMonths(view.value, n)
    // Que siempre quede un día con tabindex=0 dentro de lo visible.
    const off = monthOffset(focused.value)
    if (off < 0 || off >= visibleCount()) {
      const first = view.value
      focused.value = isDisabled(first) ? opts.min() : first
    }
  }

  function state(d: Date) {
    const s = start.value
    const e = end.value ?? (opts.range() && s ? hover.value : null)
    const inRange = !!s && !!e && e > s && d > s && d < e
    return {
      'is-start': sameDay(d, start.value),
      'is-end': sameDay(d, end.value),
      'is-range': inRange,
      'is-preview': inRange && !end.value,
      'is-today': sameDay(d, opts.min()),
    }
  }

  function choose(d: Date) {
    if (isDisabled(d)) return
    focused.value = d
    if (!opts.range()) {
      start.value = d
      return
    }
    const r = pickRange(start.value, end.value, d)
    start.value = r.start
    end.value = r.end
  }

  async function onKey(e: KeyboardEvent) {
    if (e.altKey || e.ctrlKey || e.metaKey) return
    let next = keyMove(e.key, focused.value)
    if (!next) return
    e.preventDefault()
    if (isDisabled(next)) next = opts.min()
    // Si el día cae fuera de los meses visibles, se navega hasta él.
    const off = monthOffset(next)
    if (off < 0) move(off)
    else if (off >= visibleCount()) move(off - visibleCount() + 1)
    focused.value = next
    await nextTick()
    grid.value?.querySelector<HTMLElement>(`[data-day="${next.getTime()}"]`)?.focus()
  }

  // Si desde afuera se borra la llegada (cambio de motivo), el foco vuelve a hoy.
  watch(start, (v) => {
    if (!v) focused.value = opts.min()
  })

  return {
    view,
    focused,
    hover,
    dir,
    months,
    canPrev,
    isDisabled,
    move,
    state,
    choose,
    onKey,
  }
}
