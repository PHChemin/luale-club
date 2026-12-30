import { useRef, useState } from "react"

import { edition, type Piece } from "@/content"
import { asset } from "@/lib/asset"

/** Peças da edição do mês; cada uma abre ampliada. */
export function Edition() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [zoomed, setZoomed] = useState<Piece | null>(null)

  const open = (piece: Piece) => {
    setZoomed(piece)
    dialog.current?.showModal()
  }

  return (
    <>
      <section id="janeiro" aria-labelledby="janeiro-title">
        <div className="in">
          <p className="fell">{edition.eyebrow}</p>
          <h2 id="janeiro-title">{edition.title}</h2>
          <p>{edition.intro}</p>
          <div className="mesa">
            {edition.groups.map((group) => (
              <figure key={group.className} className={group.className}>
                {group.pieces.map((piece) => (
                  <button key={piece.src} type="button" onClick={() => open(piece)}>
                    <img
                      loading="lazy"
                      src={asset(piece.src)}
                      width={piece.width}
                      height={piece.height}
                      alt={piece.alt}
                    />
                  </button>
                ))}
                <figcaption>{group.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <dialog ref={dialog} aria-label={edition.zoomLabel} onClick={() => dialog.current?.close()}>
        <img src={zoomed ? asset(zoomed.src) : undefined} alt={zoomed?.alt ?? ""} />
        <button type="button" className="bt">
          {edition.zoomClose}
        </button>
      </dialog>
    </>
  )
}
