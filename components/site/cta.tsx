import { Reveal } from "@/components/motion/reveal"
import { buttonVariants } from "@/components/ui/button"
import { site } from "@/content/site"

const social = [
  { label: "whatsapp", href: site.links.whatsapp },
  { label: "linkedin", href: site.links.linkedin },
  { label: "github", href: site.links.github },
  { label: "instagram", href: site.links.instagram },
  { label: "twitch", href: site.links.twitch },
]

export function Cta() {
  return (
    <div className="container-content">
      <Reveal className="on-paper mx-auto flex max-w-[520px] flex-col items-start gap-6 rounded-panel bg-paper p-8 text-ink sm:p-10">
        <p className="flex items-center gap-2 font-mono text-mono text-ink-2 uppercase">
          <span aria-hidden="true" className="size-1.5 bg-live" />
          contato
        </p>
        <h2 className="text-h2 text-ink">
          Se quiser trocar uma ideia, estou por aqui.
        </h2>
        <a
          href={`mailto:${site.links.email}`}
          className={buttonVariants({ variant: "dark" })}
        >
          escrever um email <span aria-hidden="true">↗</span>
        </a>
        <p className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-mono text-ink-2 uppercase">
          {social.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink"
            >
              {item.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </p>
      </Reveal>
    </div>
  )
}
