type StarProps = { transform?: string }

/** Estrela de cinco pontas da marca: `<path>` de raio 1 centrado em 0,0, para usar dentro de um `<svg>`. */
export function Star({ transform }: StarProps) {
  return (
    <path
      d="M0-1L.27-.34L.95-.31L.42.13L.59.81L0 .42L-.59.81L-.42.13L-.95-.31L-.27-.34Z"
      transform={transform}
    />
  )
}
