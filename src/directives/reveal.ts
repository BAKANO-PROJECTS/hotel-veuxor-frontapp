import type { Directive } from 'vue'

/**
 * v-reveal: el elemento aparece una sola vez al entrar en pantalla.
 * v-reveal="2" escalona (110 ms × índice). v-reveal:img usa el descubrimiento de imagen.
 * Los estilos viven en global.scss ([data-reveal]).
 */

let observer: IntersectionObserver | null = null

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer?.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  )
  return observer
}

export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    el.dataset.reveal = binding.arg ?? ''
    if (binding.value) el.style.setProperty('--reveal-i', String(binding.value))
    getObserver().observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
