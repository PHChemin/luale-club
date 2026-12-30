import { Sticker } from "@/components/site"
import { club } from "@/content"

/** Explica o clube dentro de um selo postal. */
export function Club() {
  return (
    <section id="clube" aria-labelledby="clube-title">
      <div className="in">
        <div className="selo">
          <h2 id="clube-title">
            <i>{club.titleItalic}</i>
            {club.title}
          </h2>
          <p className="fell">{club.lead}</p>
          {club.paragraphs.map((paragraph) => (
            <p key={paragraph.strong}>
              <b>{paragraph.strong}</b>
              {paragraph.text}
            </p>
          ))}
        </div>
        <Sticker src="/img/env.webp" className="env" />
        <Sticker src="/img/macinho.webp" className="maco" />
      </div>
    </section>
  )
}
