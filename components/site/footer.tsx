import Link from "next/link"

import { site } from "@/content/site"

type FooterLink = { label: string; href: string; external?: boolean }

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "navegação",
    links: [
      { label: "Trabalho", href: "/#trabalho" },
      { label: "Sobre", href: "/#sobre" },
      { label: "Contato", href: "/#contato" },
    ],
  },
  {
    title: "the barbosa",
    links: [
      { label: "O case", href: "/work/barbosa" },
      { label: "Post-mortem", href: "/#post-mortem" },
      { label: "Engenharia", href: "/#engenharia" },
    ],
  },
  {
    title: "contato",
    links: [
      { label: "Email", href: `mailto:${site.links.email}` },
      { label: "WhatsApp ↗", href: site.links.whatsapp, external: true },
      { label: "LinkedIn ↗", href: site.links.linkedin, external: true },
      { label: "GitHub ↗", href: site.links.github, external: true },
      { label: "Instagram ↗", href: site.links.instagram, external: true },
      { label: "Twitch ↗", href: site.links.twitch, external: true },
    ],
  },
]

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-content grid gap-12 py-16 sm:grid-cols-[1.5fr_1fr_1fr_1fr] sm:py-24">
        <div className="flex flex-col gap-3">
          <span className="text-h3 text-fg">{site.wordmark}</span>
          <p className="max-w-[30ch] text-meta text-fg-2">
            Desenvolvedor Full-stack, entusiasta de cafés, vibecoding e viagens!
          </p>
        </div>

        {columns.map((column) => (
          <nav key={column.title} className="flex flex-col gap-3">
            <h2 className="font-mono text-mono text-fg-3 uppercase">
              {column.title}
            </h2>
            <ul className="flex flex-col gap-2">
              {column.links.map((link) => {
                const className =
                  "text-meta text-fg-2 transition-colors duration-[180ms] ease-[cubic-bezier(0.4,0,0.2,1)] hover:text-fg"
                const isPlainAnchor =
                  link.external || link.href.startsWith("mailto:")
                return (
                  <li key={link.label}>
                    {isPlainAnchor ? (
                      <a
                        href={link.href}
                        {...(link.external
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        className={className}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className={className}>
                        {link.label}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-line">
        <p className="container-content py-6 font-mono text-mono text-fg-3 uppercase">
          © {year} Gabriel Vizoni · feito com Next e Tailwind · sem analytics,
          sem cookies
        </p>
      </div>
    </footer>
  )
}
