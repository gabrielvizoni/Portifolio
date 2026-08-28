import { ImageResponse } from "next/og"

export const alt = "Gabriel Vizoni — desenvolvedor"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/* Fonte: padrão do gerador (Satori) — por decisão, não a fonte do site. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#101010",
        color: "#eeeeee",
        padding: 80,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 22,
          letterSpacing: 3,
          color: "#b8b3b0",
        }}
      >
        <span>GABRIEL VIZONI</span>
        <span>MARINGÁ, PR</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", fontSize: 76, letterSpacing: -3 }}>
          Transformando ideias em sistemas que funcionam.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 20,
          letterSpacing: 2,
          color: "#b8b3b0",
        }}
      >
        <span
          style={{
            width: 12,
            height: 12,
            background: "#ee6018",
            display: "flex",
          }}
        />
        <span>DESENVOLVEDOR EM FORMAÇÃO · THE BARBOSA EM PRODUÇÃO</span>
      </div>
    </div>,
    { ...size }
  )
}
