"use client"

import { useRef, type ElementType, type ReactNode } from "react"

import { useInViewOnce } from "@/hooks/use-in-view"

type RevealProps = {
  children: ReactNode
  as?: ElementType
  className?: string
  /** atraso pequeno em ms; usar com parcimônia — sem cascata por card */
  delay?: number
}

/** Reveal discreto: opacity + 8px, 0.18s, uma vez, na entrada.
 * O CSS garante visível sem JS e com prefers-reduced-motion (globals.css). */
export function Reveal({
  children,
  as: Tag = "div",
  className,
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const shown = useInViewOnce(ref)

  return (
    <Tag
      ref={ref}
      className={className ? `reveal ${className}` : "reveal"}
      data-shown={shown ? "true" : "false"}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
