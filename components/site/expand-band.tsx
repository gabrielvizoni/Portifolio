"use client"

import ScrollExpand from "@/components/reactbits/ScrollExpand"
import Topography from "@/components/reactbits/Topography"
import { usePrefersReducedMotion } from "@/hooks/use-in-view"

/** Banda de entrada do post-mortem: o frame cresce até full-bleed conforme a
 * página rola, revelando um mapa topográfico (Topography, OGL) na paleta do
 * portfólio — hairline #3d3a39 com cristas em laranja sobre o #101010.
 * Com prefers-reduced-motion, o mapa fica parado e sem grão. */
export function ExpandBand() {
  const reduced = usePrefersReducedMotion()

  return (
    <ScrollExpand
      title="o que foi difícil, sem enfeite."
      scrollHint="role"
      useWindowScroll
      startWidth={46}
      startHeight={56}
      startRadius={20}
      endRadius={0}
      mediaZoom={1.15}
      scrollDistance={1}
      holdDistance={0.25}
      overlayScrim={0.5}
      mediaSlot={
        <Topography
          lowColor="#161311"
          midColor="#3d3a39"
          highColor="#ee6018"
          colorMode="elevation"
          bands={2.4}
          thickness={0.012}
          glow={0.35}
          contrast={3.2}
          brightness={0.95}
          scale={1.15}
          speed={reduced ? 0 : 0.22}
          morphSpeed={reduced ? 0 : 0.05}
          grain={!reduced}
          grainIntensity={0.03}
          mouseInteraction={!reduced}
          mouseStrength={0.3}
          opacity={0.95}
        />
      }
    />
  )
}
