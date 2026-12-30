import type { ComponentProps } from "react"

type ExternalLinkProps = Omit<ComponentProps<"a">, "target" | "rel">

/** Link para fora do site: abre em nova aba e avisa leitores de tela. */
export function ExternalLink({ children, ...props }: ExternalLinkProps) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}
