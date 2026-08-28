export type Metric = {
  /** rótulo em Geist Mono caixa alta */
  label: string
  /** número (anima com CountUp) ou string curta */
  value: number | string
  /** só anima quando value é number e countUp é true */
  countUp?: boolean
  /** linha de apoio em mono, abaixo do número */
  detail: string
  /** ocupa a linha inteira do painel ou metade */
  span: "full" | "half"
}

/* Números do Barbosa. Nada inflado. */
export const metrics: Metric[] = [
  {
    label: "testes passando",
    value: 114,
    countUp: true,
    detail: "no runner nativo do Node · zero framework de teste",
    span: "full",
  },
  {
    label: "módulos",
    value: "10+",
    detail: "agenda · financeiro · serviços · equipe · auth · uploads",
    span: "half",
  },
  {
    label: "cliente real",
    value: 1,
    detail: "em produção, usando todo dia",
    span: "half",
  },
]
