import { About } from "@/components/site/about"
import { Cta } from "@/components/site/cta"
import { Engineering } from "@/components/site/engineering"
import { ExpandBand } from "@/components/site/expand-band"
import { Footer } from "@/components/site/footer"
import { Hero } from "@/components/site/hero"
import { Nav } from "@/components/site/nav"
import { PostMortem } from "@/components/site/post-mortem"
import { StackLoop } from "@/components/site/stack-loop"
import { StatusStrip } from "@/components/site/status-strip"
import { Work } from "@/components/site/work"

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <StackLoop />
        <StatusStrip />

        <section id="trabalho" className="scroll-mt-24 py-16 sm:py-section">
          <Work />
        </section>

        <ExpandBand />

        <section id="post-mortem" className="scroll-mt-24 py-16 sm:py-section">
          <PostMortem />
        </section>

        <section id="engenharia" className="scroll-mt-24 py-16 sm:py-section">
          <Engineering />
        </section>

        <section id="sobre" className="scroll-mt-24 py-16 sm:py-section">
          <About />
        </section>

        <section id="contato" className="scroll-mt-24 py-16 sm:py-section">
          <Cta />
        </section>
      </main>
      <Footer />
    </>
  )
}
