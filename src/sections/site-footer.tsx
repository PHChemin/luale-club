import { ExternalLink } from "@/components/site"
import { footer, instagramHandle } from "@/content"
import { asset } from "@/lib/asset"
import { links } from "@/site.config"

/** Fecho com a marca e o Instagram. */
export function SiteFooter() {
  return (
    <footer>
      <img loading="lazy" src={asset("/img/logo-claro.svg")} width={1120} height={635} alt={footer.logoAlt} />
      <ExternalLink href={links.instagram}>{instagramHandle}</ExternalLink>
      <p>{footer.farewell}</p>
    </footer>
  )
}
