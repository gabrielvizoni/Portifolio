"use client"

import { useEffect, useRef, useState } from "react"

import { useInViewOnce, usePrefersReducedMotion } from "@/hooks/use-in-view"

type CountUpProps = {
  end: number
  durationMs?: number
  className?: string
}

/** Conta de 0 até `end` quando entra na viewport. O SSR e o caminho sem JS
 * renderizam o número final direto; prefers-reduced-motion também. */
export function CountUp({ end, durationMs = 640, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = usePrefersReducedMotion()
  const inView = useInViewOnce(ref, { threshold: 0.6 })
  const [value, setValue] = useState(end)

  useEffect(() => {
    if (!inView || reduced) return

    let raf = 0
    let start = 0

    const tick = (now: number) => {
      if (!start) start = now
      const p = Math.min(1, (now - start) / durationMs)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(eased * end))
      if (p < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduced, end, durationMs])

  return (
    <span
      ref={ref}
      className={className}
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {value}
    </span>
  )
}
