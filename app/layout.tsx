import type { Metadata, Viewport } from "next"
import { Space_Grotesk, Geist_Mono } from "next/font/google"

import "./globals.css"
import { site } from "@/content/site"

const sans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans-var",
  display: "swap",
  fallback: [
    "ui-sans-serif",
    "system-ui",
    "-apple-system",
    "Segoe UI",
    "Roboto",
    "sans-serif",
  ],
})

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono-var",
  display: "swap",
  fallback: [
    "ui-monospace",
    "SFMono-Regular",
    "Menlo",
    "Consolas",
    "monospace",
  ],
})

const description =
  "Gabriel Vizoni — desenvolvedor em formação, graduando em Análise e Desenvolvimento de Sistemas. Meu projeto principal, o Barbosa, é um sistema de agendamento em produção numa barbearia real, construído do banco de dados à interface."

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Gabriel Vizoni — desenvolvedor",
    template: "%s — Gabriel Vizoni",
  },
  description,
  applicationName: "Gabriel Vizoni",
  authors: [{ name: "Gabriel Vizoni" }],
  creator: "Gabriel Vizoni",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Gabriel Vizoni",
    title: "Gabriel Vizoni — desenvolvedor",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriel Vizoni — desenvolvedor",
    description,
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#101010",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${mono.variable}`}
    >
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        href="https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,100..900;1,100..900&display=swap"
        rel="stylesheet"
      />
      <body>
        <script
          // marca que há JS antes da primeira pintura, para o reveal-on-scroll
          // degradar para "tudo visível" sem JS.
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('has-js')",
          }}
        />
        {children}
      </body>
    </html>
  )
}
