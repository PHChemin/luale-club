import { useEffect, useRef, useState } from "react"

type InViewOptions = {
  /** Fica `true` depois da primeira aparição. */
  once?: boolean
  threshold?: number
}

/** Diz se o elemento está na tela. `false` no pré-render e no primeiro render. */
export function useInView<T extends Element>({ once = false, threshold = 0 }: InViewOptions = {}) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (once && entry.isIntersecting) observer.disconnect()
      },
      { threshold },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [once, threshold])

  return { ref, inView }
}
