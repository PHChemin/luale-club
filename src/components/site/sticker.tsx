import type { CSSProperties } from "react"

import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

type StickerProps = { src: string; className?: string; style?: CSSProperties }

/** Recorte decorativo solto sobre a página (lua, estrela, fita, tacha…). */
export function Sticker({ src, className, style }: StickerProps) {
  return <img className={cn("solto", className)} src={asset(src)} alt="" style={style} />
}
