import { useRef, useState, type SyntheticEvent } from "react"
import { flushSync } from "react-dom"

import { prefersReducedMotion } from "./use-prefers-reduced-motion"

const OPEN_MS = 420
const CLOSE_MS = 280
const EASE_OUT = "cubic-bezier(0.22, 0.8, 0.24, 1)"
const EASE_IN_OUT = "cubic-bezier(0.65, 0, 0.35, 1)"

/** Transform que põe a imagem ampliada em cima da peça, com o mesmo tamanho e inclinação. */
function overlay(source: HTMLElement, target: HTMLElement) {
  const thumb = source.querySelector("img") ?? source
  const from = thumb.getBoundingClientRect()
  // offset* ignora transforms: mede o lugar final mesmo com a imagem em movimento.
  const box = (target.offsetParent ?? target).getBoundingClientRect()
  const x = from.x + from.width / 2 - (box.x + target.offsetLeft + target.offsetWidth / 2)
  const y = from.y + from.height / 2 - (box.y + target.offsetTop + target.offsetHeight / 2)
  const tilt = getComputedStyle(source).rotate
  return `translate(${x}px, ${y}px) rotate(${tilt === "none" ? "0deg" : tilt}) scale(${thumb.offsetWidth / target.offsetWidth})`
}

/**
 * Dialog de zoom em que a imagem sai da peça tocada e volta para ela ao fechar.
 * Com reduced motion, abre e fecha direto.
 */
export function useZoomDialog<T>() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const source = useRef<HTMLElement | null>(null)
  const closing = useRef(false)
  const [item, setItem] = useState<T | null>(null)

  const play = (from: string, to: string, opening: boolean) => {
    const dialog = dialogRef.current
    const image = imageRef.current
    if (!dialog || !image) return
    const timing: KeyframeAnimationOptions = {
      duration: opening ? OPEN_MS : CLOSE_MS,
      easing: opening ? EASE_OUT : EASE_IN_OUT,
      fill: opening ? "none" : "forwards",
    }
    const fade = opening ? { opacity: [0, 1] } : { opacity: [1, 0] }
    dialog.animate(fade, { ...timing, pseudoElement: "::backdrop" })
    dialog.querySelector("button")?.animate(fade, timing)
    return image.animate({ transform: [from, to] }, timing)
  }

  const stop = () =>
    dialogRef.current?.getAnimations({ subtree: true }).forEach((animation) => animation.cancel())

  const open = async (next: T, element: HTMLElement) => {
    const dialog = dialogRef.current
    const image = imageRef.current
    if (!dialog || !image || dialog.open) return

    flushSync(() => setItem(next))
    if (prefersReducedMotion()) return dialog.showModal()

    // O tamanho final depende da imagem carregada; ela já está em cache pela peça.
    await image.decode().catch(() => undefined)
    if (dialog.open) return
    dialog.showModal()
    source.current = element
    element.style.opacity = "0"
    play(overlay(element, image), "none", true)
  }

  const close = async () => {
    const dialog = dialogRef.current
    const image = imageRef.current
    if (!dialog?.open || closing.current) return
    if (!image || !source.current || prefersReducedMotion()) return dialog.close()

    closing.current = true
    const current = getComputedStyle(image).transform
    stop()
    await play(current, overlay(source.current, image), false)?.finished.catch(() => undefined)
    dialog.close()
  }

  /** Roda em qualquer fechamento, inclusive o forçado pelo navegador. */
  const onClose = () => {
    if (source.current) source.current.style.opacity = ""
    source.current = null
    closing.current = false
    stop()
  }

  const onCancel = (event: SyntheticEvent) => {
    event.preventDefault()
    void close()
  }

  return { item, open, close, imageRef, dialogProps: { ref: dialogRef, onClose, onCancel } }
}
