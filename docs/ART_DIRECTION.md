# Direção de arte — Luale Club

O site reproduz fielmente a página de referência da identidade, em `docs/references/site-base/index.html`. Visual, textos, cores e fontes seguem esse arquivo.

## Identidade

| Item | Valor |
| --- | --- |
| Display | Instrument Serif (`--font-display`) |
| Apoio em itálico | IM Fell DW Pica (`--font-fell`) |
| Corpo | Instrument Sans (`--font-sans`) |
| Título da edição de janeiro | Manufacturing Consent |
| Cores da marca | rosa `#93304f` · vinho `#6d1f34` · marrom `#592526` · ameixa `#35202f` |
| Cores de apoio | creme `#ece3cd` · papel `#f4f1ea` · ouro `#dba935` · lima `#c6c561` · rosé `#f4c3c8` · tinta `#4d1f24` |
| Logo | `public/img/logo.svg` e `logo-claro.svg`; ícone em `public/favicon.svg` |

## Estrutura

| Seção | Arquivo | Forma |
| --- | --- | --- |
| Abertura | `hero.tsx` | cartão inclinado, lua e envelope kraft |
| O clube | `club.tsx` | selo postal |
| Edição de janeiro | `edition.tsx` | peças sobre a mesa; cada uma abre ampliada |
| Todo mês | `monthly.tsx` | envelope aberto com spoiler |
| Onde compra | `buy.tsx` | nota presa com tachas |
| Preço | `price.tsx` | placa com fitas |
| Rodapé | `site-footer.tsx` | logo e Instagram |

## Implementação

- Tokens em `src/styles/main.css`; estilos da página em `src/styles/site.css`, com as mesmas classes da referência.
- Movimento: só o hover de botões e peças.
- Botão de compra: Shopee (`links.shopee`). Botão do preço: formulário (`links.form`) ou, sem ele, Instagram.
