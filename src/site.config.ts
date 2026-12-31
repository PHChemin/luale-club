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
  /** Outras formas de buscar a marca (vira `alternateName`). */
  alternateName?: string[]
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
  /** Logo em PNG, em `public/` (vira `logo` no JSON-LD). */
  logo?: string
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
  /** Loja onde a compra acontece. */
  store?: string
  /** Produto em destaque, com os mesmos dados visíveis na página (vira `Product`). */
  product?: {
    name: string
    description: string
    /** Caminhos em `public/`. */
    images: string[]
    /** Preço com ponto decimal: "39.90". */
    price: string
    currency: string
    /** Situação schema.org (`InStock`, `SoldOut`…). Sem valor enquanto as vendas não abrem. */
    availability?: "InStock" | "OutOfStock" | "PreOrder" | "SoldOut"
    /** Link direto do produto na loja. */
    url?: string
  }
  /** Liberar crawlers de IA (GPTBot, ClaudeBot, PerplexityBot…) no robots.txt. */
  allowAiCrawlers: boolean
}

export const site: SiteConfig = {
  name: "Lualê Mail Club",
  alternateName: ["Lualê", "Luale Mail Club", "Luale Club"],
  url: "https://www.lualemailclub.com.br/",
  title: "Lualê Mail Club · Clube de cartas e papelaria ilustrada",
  description:
    "Clube de cartas: todo mês, uma edição nova de papelaria ilustrada, com carta, postais, adesivos e selo, chega pelo correio. Sem mensalidade.",
  lang: "pt-BR",
  locale: "pt_BR",
  themeColor: "#93304f",
  ogImage: "/og-image.jpg",
  ogImageAlt: "Lualê Mail Club: cartão com a marca entre uma lua, estrelas douradas e um envelope",
  logo: "/apple-touch-icon.png",
  schemaType: "OnlineStore",
  contact: {},
  social: {
    instagram: "https://www.instagram.com/luale.mailclub/",
  },
  store: "https://br.shp.ee/Wp26SUfL",
  knowsAbout: ["clube de cartas", "papelaria ilustrada", "cartas pelo correio", "cartões-postais", "adesivos"],
  product: {
    name: "Cartas para a Noite",
    description:
      "Edição de janeiro do Lualê Mail Club, para quem escreve de madrugada, à luz de vela: 2 cards colecionáveis, 2 cartões-postais, 1 selo especial, 1 marca-páginas, carta noturna e cartela de adesivos.",
    images: ["/img/p-corvo.webp", "/img/p-cartela.webp", "/img/p-carta.webp"],
    price: "39.90",
    currency: "BRL",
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
  shopee: site.store ?? "",
  form: "https://forms.gle/wBzsvPdqfttdH5A78",
}
