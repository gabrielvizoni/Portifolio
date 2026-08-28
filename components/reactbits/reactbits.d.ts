// Componentes vendorizados de reactbits.dev (variante JS + CSS).
// Tipagem propositalmente frouxa — os .jsx ficam fora do programa TS
// (ver "exclude" no tsconfig.json) e são consumidos só pelos wrappers
// em components/site/.
declare module "@/components/reactbits/*" {
  import type { ComponentType } from "react"
  const Component: ComponentType<Record<string, unknown>>
  export default Component
}
