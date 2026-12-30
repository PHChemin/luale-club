import { Sticker } from "@/components/site"
import { monthly } from "@/content"
import { useInView } from "@/hooks"
import { asset } from "@/lib/asset"

/** Envelope aberto: edições anteriores e um spoiler da próxima. */
export function Monthly() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section ref={ref} id="meses" data-em-cena={inView || undefined} aria-labelledby="meses-title">
      <div className="in">
        <h2 id="meses-title">
          {`${monthly.title} `}
          <i>{monthly.titleItalic}</i>
        </h2>
        <div className="envelope">
          <svg className="aba" viewBox="0 0 700 600" preserveAspectRatio="none" aria-hidden="true">
            <path
              fill="#8f0f10"
              d="M0 210C0 170 20 160 60 140L290 14Q350 -14 410 14L640 140C680 160 700 170 700 210V600H0Z"
            />
          </svg>
          <div className="interior" />
          <div className="folha trama">
            <p>
              <b>{monthly.noteTitle}</b>
            </p>
            <p style={{ maxWidth: "21em", margin: "6px auto 0", textWrap: "balance" }}>
              {monthly.note}
            </p>
            <div className="spoiler">
              <img loading="lazy" src={asset("/img/mariposa.webp")} width={640} height={427} alt={monthly.spoilerAlt} />
              {monthly.spoiler}
            </div>
          </div>
          <div className="frente">
            <svg viewBox="0 0 700 290" preserveAspectRatio="none" aria-hidden="true">
              <path fill="#b3322a" d="M0 0L250 178Q350 236 450 178L700 0V290H0Z" />
              <path fill="#c23c30" d="M0 290L282 150Q350 118 418 150L700 290Z" />
              <path
                fill="none"
                stroke="#8d1d1b"
                strokeWidth="2"
                d="M0 290L282 150Q350 118 418 150L700 290"
              />
            </svg>
            <svg className="dobra" viewBox="0 0 700 290" preserveAspectRatio="none" aria-hidden="true">
              <path
                fill="#b3322a"
                stroke="#8d1d1b"
                strokeWidth="2"
                d="M0 0L250 186Q350 246 450 186L700 0Z"
              />
            </svg>
          </div>
        </div>
        <Sticker src="/img/mariposa.webp" className="m1" />
        <Sticker src="/img/mariposa.webp" className="m2" />
      </div>
    </section>
  )
}
