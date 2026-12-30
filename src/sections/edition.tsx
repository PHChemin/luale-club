import type { CSSProperties } from "react"

import { edition, type Piece, type PieceGroup } from "@/content"
import { useInView, useZoomDialog } from "@/hooks"
import { asset } from "@/lib/asset"

type GroupProps = { group: PieceGroup; onOpen: (piece: Piece, element: HTMLElement) => void }

/** Peças do mesmo tipo com a legenda; caem na mesa quando aparecem na tela. */
function Group({ group, onOpen }: GroupProps) {
  const { ref, inView } = useInView<HTMLElement>({ once: true, threshold: 0.2 })

  return (
    <figure ref={ref} className={group.className} data-na-mesa={inView || undefined}>
      {group.pieces.map((piece, index) => (
        <button
          key={piece.src}
          type="button"
          style={{ "--i": group.order + index } as CSSProperties}
          onClick={(event) => onOpen(piece, event.currentTarget)}
        >
          <img
            loading="lazy"
            src={asset(piece.src)}
            srcSet={piece.small && `${asset(piece.small)} 640w, ${asset(piece.src)} ${piece.width}w`}
            sizes={piece.small && "(max-width: 760px) 58vw, 380px"}
            width={piece.width}
            height={piece.height}
            alt={piece.alt}
          />
        </button>
      ))}
      <figcaption>{group.caption}</figcaption>
    </figure>
  )
}

/** Peças da edição do mês; cada uma abre ampliada. */
export function Edition() {
  const { item, open, close, imageRef, dialogProps } = useZoomDialog<Piece>()

  return (
    <>
      <section id="janeiro" aria-labelledby="janeiro-title">
        <div className="in">
          <p className="fell">{edition.eyebrow}</p>
          <h2 id="janeiro-title">{edition.title}</h2>
          <p>{edition.intro}</p>
          <div className="mesa">
            {edition.groups.map((group) => (
              <Group key={group.className} group={group} onOpen={open} />
            ))}
          </div>
        </div>
      </section>
      <dialog {...dialogProps} aria-label={edition.zoomLabel} onClick={close}>
        <img ref={imageRef} src={item ? asset(item.src) : undefined} alt={item?.alt ?? ""} />
        <button type="button" className="bt">
          {edition.zoomClose}
        </button>
      </dialog>
    </>
  )
}
