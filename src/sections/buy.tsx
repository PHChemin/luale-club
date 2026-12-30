import { Star } from "@/components/handmade"
import { ExternalLink, Sticker } from "@/components/site"
import { buy } from "@/content"
import { links } from "@/site.config"

/** Onde e como comprar: link da loja e passo a passo. */
export function Buy() {
  return (
    <section id="comprar" aria-labelledby="comprar-title">
      <svg
        className="estr"
        style={{ width: 190, left: -60, top: 40, transform: "rotate(12deg)" }}
        viewBox="-1 -1 2 2"
        aria-hidden="true"
      >
        <Star />
      </svg>
      <svg
        className="estr"
        style={{ width: 240, right: -70, bottom: -40, transform: "rotate(-16deg)" }}
        viewBox="-1 -1 2 2"
        aria-hidden="true"
      >
        <Star />
      </svg>
      <div className="in">
        <div>
          <h2 id="comprar-title">{buy.title}</h2>
          <p>
            <b>{buy.leadStrong}</b>
            {buy.lead}
          </p>
          <p>{buy.notice}</p>
          <ExternalLink className="bt" href={links.shopee || links.instagram}>
            {links.shopee ? buy.ctaShopee : buy.ctaInstagram}
          </ExternalLink>
        </div>
        <div className="nota trama">
          <ul>
            {buy.steps.map((step) => (
              <li key={step.strong}>
                <svg viewBox="0 0 24 22" aria-hidden="true">
                  <path d="M12 22C4 15 0 11 0 6.500C0 2.500 3 0 6.300 0C9 0 11 1.500 12 3.600C13 1.500 15 0 17.700 0C21 0 24 2.500 24 6.500C24 11 20 15 12 22Z" />
                </svg>
                <b>{step.strong}</b>
                {` ${step.text}`}
              </li>
            ))}
          </ul>
          <Sticker src="/img/tacha.webp" className="tacha" style={{ left: -14, top: -14 }} />
          <Sticker src="/img/tacha.webp" className="tacha" style={{ right: -12, bottom: -14 }} />
          <Sticker
            src="/img/a-lua.svg"
            style={{ width: 92, right: -20, top: -52, transform: "rotate(8deg)" }}
          />
          <Sticker
            src="/img/a-carta.svg"
            style={{ width: 104, left: -22, bottom: -56, transform: "rotate(-8deg)" }}
          />
        </div>
      </div>
    </section>
  )
}
