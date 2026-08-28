"use client"

import MaskedHeading from "@/components/reactbits/MaskedHeading"

/** Headline do hero: o texto é máscara para heading-fill.svg (off-white com
 * brilho quente). Reveal "rise" uma vez, na entrada. */
export function HeroHeading() {
  return (
    <MaskedHeading
      text="Transformando ideias em sistemas que funcionam."
      tag="h1"
      src="/heading-fill.svg"
      align="left"
      weight={600}
      tracking={-0.04}
      lineHeight={1.02}
      textScale={0.13}
      reveal="rise"
      trigger="view"
      duration={0.9}
      stagger={0.06}
      parallax={18}
      drift={10}
    />
  )
}
