import { Star } from "@/components/handmade"
import { Marquee } from "@/components/ui"
import { launch } from "@/content"
import { useInView } from "@/hooks"

function Separator() {
  return (
    <svg viewBox="-1 -1 2 2" aria-hidden="true">
      <Star />
    </svg>
  )
}

/** Faixa que anuncia o lançamento da edição, antes do preço. */
export function Launch() {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <div ref={ref} className="faixa trama" data-em-cena={inView || undefined}>
      {/* 10 cópias cobrem telas de até ~4000px. */}
      <Marquee repeat={10} pauseOnHover className="p-0 [--duration:14s] [--gap:0px]">
        <p>
          <b>{launch.label}</b>
          <Separator />
          <span>{launch.edition}</span>
          <Separator />
        </p>
      </Marquee>
    </div>
  )
}
