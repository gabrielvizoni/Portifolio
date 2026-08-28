"use client"

import { useEffect, useState, type RefObject } from "react"

type Options = { threshold?: number; rootMargin?: string }

/** Dispara uma vez quando o elemento entra na viewport. Sem IntersectionObserver
 * (ou sem JS), fica visível no próximo frame — o conteúdo nunca fica preso. */
export function useInViewOnce<T extends Element>(
  ref: RefObject<T | null>,
  { threshold = 0.15, rootMargin = "0px 0px -8% 0px" }: Options = {}
) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      const id = requestAnimationFrame(() => setInView(true))
      return () => cancelAnimationFrame(id)
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true)
            io.disconnect()
            return
          }
        }
      },
      { threshold, rootMargin }
    )

    io.observe(el)
    return () => io.disconnect()
  }, [ref, threshold, rootMargin])

  return inView
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  return reduced
}
