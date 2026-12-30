import { Star } from "@/components/handmade"
import { ExternalLink, Sticker } from "@/components/site"
import { hero, instagramHandle, nav } from "@/content"
import { useInView } from "@/hooks"
import { asset } from "@/lib/asset"
import { links } from "@/site.config"

/** Estrelas do tecido: x%, y%, raio em px, rotação em graus. */
const sky = [
  [3, 9, 34, 8], [10, 27, 20, -10], [5, 48, 40, 14], [13, 66, 24, 0], [24, 16, 26, -14],
  [21, 42, 46, 10], [33, 7, 18, 6], [45, 4, 24, -8], [60, 8, 20, 12], [70, 17, 34, -6],
  [79, 38, 28, 10], [74, 62, 42, -12], [88, 58, 24, 8], [95, 70, 36, -10], [84, 84, 44, 14],
  [66, 93, 26, 0], [93, 90, 20, 10], [52, 95, 30, -12],
] as const

/** Abertura: navegação e cartão com a marca. */
export function Hero() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section ref={ref} id="inicio" data-em-cena={inView || undefined} aria-labelledby="inicio-title">
      <svg className="ceu" aria-hidden="true">
        {sky.map(([x, y, radius, angle]) => (
          <svg key={`${x}-${y}`} x={`${x}%`} y={`${y}%`} width="1" height="1" overflow="visible">
            <Star transform={`rotate(${angle}) scale(${radius})`} />
          </svg>
        ))}
      </svg>
      <nav aria-label="Principal">
        {nav.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
        <ExternalLink href={links.instagram}>{instagramHandle}</ExternalLink>
      </nav>
      <div className="cartao trama">
        <div className="onda" />
        <Sticker
          eager
          src="/img/estrela.webp"
          style={{ width: "13%", left: "15%", top: "-4%", transform: "rotate(-14deg)" }}
        />
        <Sticker
          eager
          src="/img/estrela.webp"
          style={{ width: "8%", right: "13%", bottom: "17%", transform: "rotate(16deg)" }}
        />
        <h1 id="inicio-title">
          <img
            src={asset("/img/logo.svg")}
            width={1120}
            height={635}
            alt={hero.logoAlt}
            fetchPriority="high"
          />
          <span>
            {`${hero.title} `}
            <i>{hero.titleItalic}</i>
          </span>
        </h1>
        <p>{hero.support}</p>
        <a className="bt" href="#janeiro">
          {hero.cta}
        </a>
      </div>
      <Sticker eager src="/img/lua.webp" className="lua" />
      <Sticker eager src="/img/kraft.webp" className="kraft" />
      <Sticker eager src="/img/estrela.webp" className="estk" />
    </section>
  )
}
