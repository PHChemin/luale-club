/**
 * Textos da página. Seções leem daqui; layout não carrega texto solto.
 * Identidade e links ficam em `src/site.config.ts`.
 */

export const instagramHandle = "@luale.mailclub"

export const nav = [
  { href: "#clube", label: "O clube" },
  { href: "#janeiro", label: "Edição de janeiro" },
  { href: "#comprar", label: "Onde compra" },
] as const

export const hero = {
  logoAlt: "Lualê",
  title: "Mail",
  titleItalic: "Club",
  support: "Todo mês, uma edição nova de papelaria ilustrada chega pelo correio.",
  cta: "Ver a edição de janeiro",
} as const

export const club = {
  titleItalic: "É um clube",
  title: "DE CARTAS",
  lead: "Um envelope cheio de papelaria criativa e ilustrada, que viaja pelo correio até a sua casa.",
  paragraphs: [
    {
      strong: "Todo mês",
      text: ", o Lualê cria uma edição nova, com tema, desenhos e história próprios. Você escolhe a edição que quer e compra pela Shopee.",
    },
    {
      strong:
        "Ela chega em um envelope cheio de papelaria: carta, postais, adesivos, selos e marca-páginas.",
      text: " Aí é só fazer um chá, abrir sem pressa e colecionar.",
    },
  ],
} as const

export type Piece = {
  src: string
  /** Versão de 640px para a mesa em telas pequenas; o zoom usa `src`. */
  small?: string
  width: number
  height: number
  alt: string
}
export type PieceGroup = {
  /** Posição do grupo na mesa (`src/styles/site.css`). */
  className: string
  caption: string
  /** Ordem em que a primeira peça cai na mesa, dentro da linha. */
  order: number
  pieces: readonly Piece[]
}

const pieceGroups: readonly PieceGroup[] = [
  {
    className: "cards",
    caption: "2 cards colecionáveis",
    order: 0,
    pieces: [
      {
        src: "/img/p-abrir.webp",
        width: 326,
        height: 460,
        alt: "Card com um punhal sobre uma carta lacrada: Abrir só depois do anoitecer",
      },
      {
        src: "/img/p-trago.webp",
        width: 437,
        height: 610,
        alt: "Card com um corvo levando uma carta: Trago notícias da noite",
      },
    ],
  },
  {
    className: "postais",
    caption: "2 cartões-postais",
    order: 2,
    pieces: [
      {
        src: "/img/p-vela.webp",
        width: 634,
        height: 423,
        alt: "Postal com uma vela acesa e a lua: Escrito à luz de vela",
      },
      {
        src: "/img/p-corvo.webp",
        small: "/img/p-corvo-640.webp",
        width: 1200,
        height: 748,
        alt: "Postal com um corvo e um maço de cartas: Cartas para a Noite",
      },
    ],
  },
  {
    className: "selinho",
    caption: "1 selo especial",
    order: 4,
    pieces: [
      {
        src: "/img/p-selo.webp",
        width: 143,
        height: 217,
        alt: "Selo com um punhal e uma carta: Cartas para a Noite, janeiro",
      },
    ],
  },
  {
    className: "marca",
    caption: "1 marca-páginas",
    order: 0,
    pieces: [
      {
        src: "/img/p-marca.webp",
        width: 240,
        height: 754,
        alt: "Marca-páginas com um punhal: Parei aqui, a noite continua",
      },
    ],
  },
  {
    className: "carta",
    caption: "Carta noturna",
    order: 1,
    pieces: [
      {
        src: "/img/p-carta.webp",
        width: 521,
        height: 738,
        alt: "Carta em papel lilás que começa com: Querida alma noturna, se esta carta chegou até você, é porque a noite sabia o seu endereço",
      },
    ],
  },
  {
    className: "cartela",
    caption: "Cartela de adesivos",
    order: 2,
    pieces: [
      {
        src: "/img/p-cartela.webp",
        small: "/img/p-cartela-640.webp",
        width: 1080,
        height: 1440,
        alt: "Cartela com seis adesivos: mariposa, Alma noturna, Frágil, vela Aroma da Noite, placa Só respondo cartas depois da meia-noite e corvo de pelúcia",
      },
    ],
  },
]

export const edition = {
  eyebrow: "Edição de janeiro",
  title: "Cartas para a Noite",
  intro:
    "Para quem escreve de madrugada, à luz de vela. Toque em cada peça para ver de perto.",
  groups: pieceGroups,
  zoomLabel: "Peça ampliada",
  zoomClose: "Fechar",
} as const

export const launch = {
  label: "Lançamento",
  edition: edition.title,
} as const

export const monthly = {
  title: "Todo mês,",
  titleItalic: "uma edição diferente.",
  noteTitle: "Perdeu uma edição? Calma!",
  note: "As edições anteriores continuam disponíveis na loja, para você colecionar no seu tempo.",
  spoilerAlt: "Adesivo de mariposa lilás com brilhos",
  spoiler: "(um leve spoiler)",
} as const

export const buy = {
  title: "Onde compra?",
  leadStrong: "A compra é toda pela Shopee,",
  lead: " do pedido ao pagamento.",
  notice: "As vendas da primeira edição abrem em janeiro.",
  ctaShopee: "Ir para a loja na Shopee",
  ctaInstagram: "Acompanhar no Instagram",
  steps: [
    { strong: "Entre na loja:", text: "o Lualê vende na Shopee." },
    { strong: "Escolha a edição:", text: "cada mês tem a sua." },
    { strong: "Feche o pedido:", text: "você paga pela Shopee." },
    { strong: "Espere a carta:", text: "ela vai pelo correio." },
  ],
} as const

export const price = {
  title: "A primeira edição chega em janeiro!",
  currency: "R$",
  value: "39,90",
  unitStrong: "por edição.",
  unit: " Sem mensalidade: você compra só a edição que quiser.",
  clubQuestion: "Quer receber todo mês ou garantir a sua antes?",
  clubInstagram: "Siga o Lualê no Instagram para saber quando cada edição abre.",
  clubForm:
    "Se você tem interesse em receber as edições mensalmente ou em comprar antes do lançamento na Shopee, preencha o formulário.",
  ctaInstagram: "Seguir no Instagram",
  ctaForm: "Preencher o formulário",
} as const

export const footer = {
  logoAlt: "Lualê",
  farewell: "Até a próxima lua.",
} as const
