import { onMounted, onUnmounted, watch, type Ref } from 'vue'
import { useBodyScroll } from '@/composables/useBodyScroll'

/**
 * Sincroniza un <dialog> nativo con un ref booleano y le da salida animada.
 *
 * Safari y Firefox no animan la salida del top layer (no soportan `overlay`
 * ni transición de `display`): ahí se marca `data-closing`, se espera a que
 * terminen las transiciones y recién entonces se cierra.
 */

let soportaSalida: boolean | undefined

function soportaSalidaNativa(): boolean {
  if (soportaSalida !== undefined) return soportaSalida
  if (!CSS.supports('overlay', 'auto')) return (soportaSalida = false)
  const probe = document.createElement('div')
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;'
  document.body.appendChild(probe)
  getComputedStyle(probe).display
  probe.style.display = 'none'
  soportaSalida = getComputedStyle(probe).display === 'block'
  probe.remove()
  return soportaSalida
}

async function cerrarAnimado(el: HTMLDialogElement) {
  if (!soportaSalidaNativa()) {
    el.setAttribute('data-closing', '')
    const anims = el.getAnimations({ subtree: true })
    if (anims.length) {
      await Promise.race([
        Promise.allSettled(anims.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 900)),
      ])
    }
    if (!el.hasAttribute('data-closing')) return
    el.removeAttribute('data-closing')
  }
  el.close()
}

export function useTopLayer(dialog: Ref<HTMLDialogElement | null>, abierto: Ref<boolean>) {
  useBodyScroll(abierto)

  watch(abierto, (valor) => {
    const el = dialog.value
    if (!el) return
    if (valor && !el.open) {
      el.removeAttribute('data-closing')
      el.showModal()
    } else if (!valor && el.open) {
      cerrarAnimado(el)
    }
  })

  // Esc y el gesto "atrás" de Android pasan por acá: que también se animen.
  function onCancel(e: Event) {
    e.preventDefault()
    abierto.value = false
  }

  // Toque en el fondo cierra (closedby="any" no existe en Safari). Se mira la
  // posición del puntero: el propio <dialog> también es el target de su padding.
  // Presionar y soltar fuera, para que un arrastre de selección no lo cierre.
  let pressedOutside = false
  function fuera(e: PointerEvent) {
    const r = dialog.value!.getBoundingClientRect()
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
  }
  function onDown(e: PointerEvent) {
    pressedOutside = fuera(e)
  }
  function onUp(e: PointerEvent) {
    if (pressedOutside && fuera(e)) abierto.value = false
  }

  onMounted(() => {
    dialog.value?.addEventListener('cancel', onCancel)
    dialog.value?.addEventListener('pointerdown', onDown)
    dialog.value?.addEventListener('pointerup', onUp)
  })
  onUnmounted(() => {
    dialog.value?.removeEventListener('cancel', onCancel)
    dialog.value?.removeEventListener('pointerdown', onDown)
    dialog.value?.removeEventListener('pointerup', onUp)
  })
}
