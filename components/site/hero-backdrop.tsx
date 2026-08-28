"use client"

import MoltenMetal from "@/components/reactbits/MoltenMetal"

/** Shader de fundo do hero — haze ember no sistema (#101010 → hairline → laranja). */
export function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 opacity-60">
      <MoltenMetal
        colorMode="ember"
        color1="#101010"
        color2="#3d3a39"
        color3="#ee6018"
        speed={0.22}
        scale={4.5}
        detail={3}
        glow={1.4}
        swirl={1.1}
        grain
        grainIntensity={0.04}
        mouseInteraction
        mouseStrength={0.25}
        opacity={0.9}
      />
    </div>
  )
}
