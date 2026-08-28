import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"
import { buttonVariants } from "@/components/ui/button"
import { barbosa } from "@/content/projects"

export function Work() {
  return (
    <div className="container-content">
      <Reveal className="flex flex-col gap-4">
        <p className="eyebrow">trabalho</p>
        <h2 className="text-h2 max-w-[24ch] text-fg">
          um sistema que uma barbearia usa todo dia.
        </h2>
        <p className="max-w-[54ch] text-body text-fg-2">
          não é uma pilha de projetos de tutorial — é um só, construído de ponta
          a ponta e em uso de verdade.
        </p>
      </Reveal>

      <Reveal className="mt-12">
        <article className="rounded-card border border-line p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
            <div className="flex flex-col items-start gap-5">
              <p className="eyebrow">{barbosa.role}</p>
              <h3 className="text-h3 text-fg">{barbosa.name}</h3>
              <p className="max-w-[46ch] text-meta text-fg-2">
                {barbosa.problem}
              </p>
              <Link
                href={`/work/${barbosa.slug}`}
                className={buttonVariants({ variant: "link" })}
              >
                ler o case <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <p className="eyebrow">onde deu trabalho</p>
              {(barbosa.notes ?? []).map((note) => (
                <div
                  key={note.id}
                  className="flex items-baseline gap-3 border-t border-line pt-3"
                >
                  <span className="font-mono text-mono text-fg-3">
                    {note.id}
                  </span>
                  <span className="text-meta text-fg">{note.title}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-8 border-t border-line pt-4 font-mono text-mono text-fg-3 uppercase">
            {barbosa.stack.join(" · ")}
          </p>
          {barbosa.status && (
            <p className="mt-3 max-w-[64ch] text-meta text-fg-2">
              {barbosa.status}
            </p>
          )}
        </article>
      </Reveal>
    </div>
  )
}
