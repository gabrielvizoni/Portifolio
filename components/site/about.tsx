import { Reveal } from "@/components/motion/reveal"
import { about } from "@/content/profile"

export function About() {
  return (
    <div className="container-content">
      <Reveal className="flex flex-col gap-4">
        <p className="eyebrow">sobre</p>
        <h2 className="text-h2 max-w-[18ch] text-fg">Um pouco sobre mim.</h2>
      </Reveal>

      <Reveal className="mt-8 flex max-w-[62ch] flex-col gap-5">
        {about.map((paragraph, i) => (
          <p key={i} className="text-body text-fg-2">
            {paragraph}
          </p>
        ))}
      </Reveal>
    </div>
  )
}
