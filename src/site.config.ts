/**
 * Identidade, contato e SEO do site — fonte única.
 *
 * Lido pelo app (header, CTAs, rodapé) e pelo plugin `scripts/seo-plugin.ts`,
 * que gera as metas do <head>, o JSON-LD, o robots.txt e o sitemap.xml.
 * Troque todos os valores de exemplo antes da entrega (o build avisa).
 *
 * Este arquivo é importado pelo `vite.config.ts` (Node): sem alias `@/` e sem
 * importar código do app aqui.
 */

export type SchemaType =
  | "LocalBusiness"
  | "ProfessionalService"
  | "Person"
  | "Organization"
  | "Store"
  | "Restaurant"
  | "BeautySalon"
  | "HairSalon"
  | "Dentist"
  | "MedicalClinic"
  | "Physician"
  | "LegalService"
  | "Attorney"
  | "AccountingService"
  | "AutoRepair"
  | "Bakery"
  | "CafeOrCoffeeShop"
  | "PetStore"
  | "VeterinaryCare"
  | "SportsActivityLocation"
  | "HealthClub"
  | "EducationalOrganization"
  | (string & {})

export type SiteConfig = {
  /** Nome da marca como o cliente quer ser buscado. */
  name: string
  /** URL canônica final, com protocolo e barra no fim. */
  url: string
  /** `<title>` da home: "Marca · o que faz (+ cidade)". 50–60 caracteres. */
  title: string
  /** Meta description: benefício + serviço + onde + convite. 140–160 caracteres. */
  description: string
  lang: string
  /** Formato Open Graph (`pt_BR`). */
  locale: string
  /** Cor da barra do navegador no mobile (igual ao fundo do topo). */
  themeColor: string
  /** Caminho em `public/` — PNG ou JPG 1200×630. Sem valor, as metas de imagem não são geradas. */
  ogImage?: string
  ogImageAlt?: string
  /** Tipo schema.org mais específico que descreve o negócio. Ver a skill `seo`. */
  schemaType: SchemaType
  contact: {
    /** DDI + DDD + número, só dígitos. */
    whatsapp?: string
    whatsappMessage?: string
    email?: string
    phone?: string
  }
  /** Perfis oficiais (viram `sameAs` no JSON-LD). */
  social: {
    instagram?: string
    facebook?: string
    linkedin?: string
    youtube?: string
    tiktok?: string
    googleBusiness?: string
  }
  /** Endereço físico. Deixe `undefined` para negócio só online. */
  address?: {
    street: string
    locality: string
    region: string
    postalCode: string
    country: string
  }
  /** Cidades/regiões atendidas (SEO local). */
  areaServed?: string[]
  /** Horário em formato schema.org: "Mo-Fr 09:00-18:00". */
  openingHours?: string[]
  priceRange?: string
  /** Temas que a marca domina (vira `knowsAbout`). */
  knowsAbout?: string[]
  /** Liberar crawlers de IA (GPTBot, ClaudeBot, PerplexityBot…) no robots.txt. */
  allowAiCrawlers: boolean
}

export const site: SiteConfig = {
  name: "Lualê mail club",
  url: "https://phchemin.github.io/luale-club/",
  title: "Lualê mail club",
  description:
    "Um clube de cartas: todo mês, uma edição nova de papelaria ilustrada que viaja pelo correio até a sua casa.",
  lang: "pt-BR",
  locale: "pt_BR",
  themeColor: "#93304f",
  schemaType: "OnlineStore",
  contact: {},
  social: {
    instagram: "https://www.instagram.com/luale.mailclub/",
  },
  allowAiCrawlers: true,
}

type SiteLinks = {
  instagram: string
  whatsapp: string
  /** Loja na Shopee. Vazio: o botão de "Onde compra?" leva ao Instagram. */
  shopee: string
  /** Formulário do clube. Vazio: o botão do preço leva ao Instagram. */
  form: string
}

export const links: SiteLinks = {
  instagram: site.social.instagram ?? "",
  whatsapp: site.contact.whatsapp
    ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(site.contact.whatsappMessage ?? "")}`
    : "",
  shopee: "https://br.shp.ee/Wp26SUfL",
  form: "",
}
