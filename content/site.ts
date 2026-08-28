/* O domínio final ainda não foi definido. Em produção, defina a env
 * NEXT_PUBLIC_SITE_URL (ex.: https://seudominio.com) — a metadata e a OG image
 * usam esse valor. Sem ela, cai em localhost e nada fica fixado. */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"

export const site = {
  name: "Gabriel Vizoni",
  wordmark: "Gabriel Vizoni",
  url: SITE_URL,
  role: "Desenvolvedor em formação · graduando em Análise e Desenvolvimento de Sistemas",
  location: "Maringá, PR",

  status: {
    availability: "disponível para vagas júnior / estágio",
    location: "maringá, pr",
    clients: "cliente ativo: 1",
  },

  links: {
    email: "gabrielvizoniaraujo@gmail.com",
    whatsapp: "https://wa.me/5544999304702",
    linkedin: "https://www.linkedin.com/in/gabrielvizoniaraujo",
    github: "https://github.com/gabrielvizoni",
    instagram: "https://instagram.com/gvizoni",
    twitch: "https://twitch.tv/gvizonii",
  },
} as const

/* hrefs com "/" na frente para funcionarem também a partir de /work/[slug] */
export const nav = [
  { label: "Trabalho", href: "/#trabalho" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Contato", href: "/#contato" },
] as const
