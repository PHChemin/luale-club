import type { CSSProperties } from "react"

import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

type StickerProps = {
  src: string
  className?: string
  style?: CSSProperties
  /** Só para o que aparece no primeiro viewport. */
  eager?: boolean
}

/** Recorte decorativo solto sobre a página (lua, estrela, fita, tacha…). */
export function Sticker({ src, className, style, eager = false }: StickerProps) {
  return (
    <img
      loading={eager ? "eager" : "lazy"}
      className={cn("solto", className)}
      src={asset(src)}
      alt=""
      style={style}
    />
  )
}
