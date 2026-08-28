"use client"

import Link from "next/link"

import { HeroBackdrop } from "@/components/site/hero-backdrop"
import { HeroHeading } from "@/components/site/hero-heading"
import { DashboardPanel } from "@/components/site/dashboard-panel"
import { Reveal } from "@/components/motion/reveal"
import { buttonVariants } from "@/components/ui/button"
import { barbosa } from "@/content/projects"
import { site } from "@/content/site"

export function Hero() {
  return (
    <div className="relative isolate overflow-hidden">
      <HeroBackdrop />

      <div className="container-content grid items-center gap-12 pt-32 pb-16 sm:pt-40 sm:pb-24 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-16">
        <div className="flex flex-col gap-8">
          <HeroHeading />
          <Reveal className="flex flex-col gap-8">
            <p className="max-w-[56ch] text-body text-fg-2">
              Sou desenvolvedor em formação, mais interessado em construir
              coisas que rodam de verdade do que em acumular ferramentas. Meu
              principal projeto, o Barbosa, está em produção numa barbearia —
              feito sozinho, do banco de dados à interface. Sigo aprendendo, e é
              isso que me move.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/#post-mortem"
                className={buttonVariants({ variant: "light" })}
              >
                ver o post-mortem
              </Link>
              <a
                href={barbosa.repo ?? site.links.github}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({ variant: "dark" })}
              >
                github <span aria-hidden="true">↗</span>
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={60}>
          <DashboardPanel />
        </Reveal>
      </div>
    </div>
  )
}
