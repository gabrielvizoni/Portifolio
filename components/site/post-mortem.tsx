import { Reveal } from "@/components/motion/reveal"
import { barbosa, type Note } from "@/content/projects"

export function PostMortem() {
  const notes = barbosa.notes ?? []

  return (
    <div className="container-content">
      <Reveal className="flex flex-col gap-4">
        <p className="eyebrow">saiba mais — the barbosa</p>
        <h2 className="text-h2 max-w-[22ch] text-fg">
          o que foi difícil, sem enfeite.
        </h2>
        <p className="max-w-[60ch] text-body text-fg-2">
          três pontos do projeto que me deram trabalho — dois que resolvi e um
          que ainda quero melhorar.
        </p>
      </Reveal>

      <Reveal
        as="ol"
        className="on-paper mt-12 grid gap-px overflow-hidden rounded-panel bg-ink-line sm:grid-cols-3"
      >
        {notes.map((note) => (
          <li key={note.id} className="bg-paper p-6 text-ink sm:p-8">
            <NoteBlock note={note} />
          </li>
        ))}
      </Reveal>
    </div>
  )
}

function NoteBlock({ note }: { note: Note }) {
  return (
    <article className="flex flex-col gap-3">
      <h3 className="text-h3 flex items-baseline gap-3 text-ink">
        <span className="font-mono text-mono text-ink-2">{note.id}</span>
        {note.title}
      </h3>
      <p className="max-w-[64ch] text-body text-ink-2">{note.body}</p>
    </article>
  )
}
