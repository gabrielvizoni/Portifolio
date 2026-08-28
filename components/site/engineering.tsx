import { Reveal } from "@/components/motion/reveal"
import { barbosa } from "@/content/projects"

export function Engineering() {
  const notes = barbosa.engineering ?? []

  return (
    <div className="container-content">
      <Reveal className="flex flex-col gap-4">
        <p className="eyebrow">engenharia — the barbosa</p>
        <h2 className="text-h2 max-w-[24ch] text-fg">
          algumas decisões técnicas, em português.
        </h2>
        <p className="max-w-[58ch] text-body text-fg-2">
          quatro escolhas do Barbosa que vieram de problemas reais — o porquê
          antes do como.
        </p>
      </Reveal>

      <Reveal className="mt-12 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
        {notes.map((note) => (
          <div
            key={note.title}
            className="flex flex-col gap-3 bg-canvas p-6 sm:p-8"
          >
            <h3 className="text-h3 text-fg">{note.title}</h3>
            <p className="text-body text-fg-2">{note.why}</p>
          </div>
        ))}
      </Reveal>
    </div>
  )
}
