"use client"

import CardNav from "@/components/reactbits/CardNav"
import { site } from "@/content/site"

const items = [
  {
    label: "Trabalho",
    bgColor: "#1d1a18",
    textColor: "#eeeeee",
    links: [
      {
        label: "The Barbosa",
        href: "/work/barbosa",
        ariaLabel: "Case do Barbosa",
      },
      { label: "Post-mortem", href: "/#post-mortem", ariaLabel: "Post-mortem" },
      { label: "Engenharia", href: "/#engenharia", ariaLabel: "Engenharia" },
    ],
  },
  {
    label: "Sobre",
    bgColor: "#161311",
    textColor: "#eeeeee",
    links: [
      { label: "Um pouco sobre mim", href: "/#sobre", ariaLabel: "Sobre" },
    ],
  },
  {
    label: "Contato",
    bgColor: "#1d1a18",
    textColor: "#eeeeee",
    links: [
      {
        label: "Email",
        href: `mailto:${site.links.email}`,
        ariaLabel: "Email",
      },
      { label: "WhatsApp", href: site.links.whatsapp, ariaLabel: "WhatsApp" },
      { label: "LinkedIn", href: site.links.linkedin, ariaLabel: "LinkedIn" },
      { label: "GitHub", href: site.links.github, ariaLabel: "GitHub" },
      {
        label: "Instagram",
        href: site.links.instagram,
        ariaLabel: "Instagram",
      },
      { label: "Twitch", href: site.links.twitch, ariaLabel: "Twitch" },
    ],
  },
]

export function Nav() {
  return (
    <CardNav
      logo="/wordmark.svg"
      logoAlt="Gabriel Vizoni"
      items={items}
      baseColor="#101010"
      menuColor="#eeeeee"
      buttonBgColor="#fafafa"
      buttonTextColor="#101010"
      buttonLabel="GitHub"
      buttonHref={site.links.github}
      ease="power3.out"
    />
  )
}
