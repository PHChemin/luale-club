import { ExternalLink, Sticker } from "@/components/site"
import { price } from "@/content"
import { links } from "@/site.config"

/** Preço por edição e convite para acompanhar o clube. */
export function Price() {
  return (
    <section id="preco" aria-labelledby="preco-title">
      <Sticker src="/img/fita2.webp" className="liso f1" />
      <Sticker src="/img/fita.webp" className="liso f2" />
      <div className="in">
        <div className="placa trama">
          <Sticker
            src="/img/estrela.webp"
            style={{ width: 86, right: -14, top: -34, transform: "rotate(10deg)" }}
          />
          <Sticker
            src="/img/estrela.webp"
            style={{ width: 100, left: -18, bottom: -30, transform: "rotate(-14deg)" }}
          />
          <h2 id="preco-title">{price.title}</h2>
          <p className="valor">
            <small>{price.currency}</small>
            {` ${price.value}`}
          </p>
          <p>
            <b>{price.unitStrong}</b>
            {price.unit}
          </p>
          <hr />
          <p style={{ color: "var(--color-rosa)" }}>
            <b>{price.clubQuestion}</b>
            <br />
            <span>{links.form ? price.clubForm : price.clubInstagram}</span>
          </p>
          <ExternalLink className="bt" href={links.form || links.instagram}>
            {links.form ? price.ctaForm : price.ctaInstagram}
          </ExternalLink>
        </div>
      </div>
    </section>
  )
}
