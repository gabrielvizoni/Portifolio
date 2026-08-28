import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Botões do sistema. Raio 3px, rótulo em Geist Mono caixa alta.
 * Laranja e verde NÃO entram aqui — botão nunca é voz de dado.
 * Transição de cor 0.18s, cubic-bezier(0.4, 0, 0.2, 1).
 */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-btn font-mono text-mono whitespace-nowrap uppercase transition-colors duration-[180ms] ease-[cubic-bezier(0.4,0,0.2,1)] select-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        light: "bg-btn text-canvas hover:bg-fg",
        dark: "border border-line bg-surface text-fg hover:border-fg-3",
        ghost: "border border-line bg-transparent text-fg hover:border-fg-3",
        link: "min-h-0 rounded-none px-0 font-sans text-meta tracking-[-0.01em] text-fg normal-case underline decoration-line decoration-1 underline-offset-[6px] hover:decoration-fg",
      },
      size: {
        default: "min-h-11 px-4",
        sm: "min-h-9 px-3",
      },
    },
    compoundVariants: [
      { variant: "link", size: "default", class: "min-h-0 px-0" },
    ],
    defaultVariants: { variant: "dark", size: "default" },
  }
)

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}
