import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Engineering } from "@/components/site/engineering"
import { Footer } from "@/components/site/footer"
import { Nav } from "@/components/site/nav"
import { PostMortem } from "@/components/site/post-mortem"
import { buttonVariants } from "@/components/ui/button"
import { getProject, projects } from "@/content/projects"

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return { title: project.name, description: project.problem }
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const hasNotes = (project.notes?.length ?? 0) > 0
  const hasEngineering = (project.engineering?.length ?? 0) > 0

  return (
    <>
      <Nav />

      <main className="container-content pt-32 pb-16 sm:pt-40 sm:pb-24">
        <Link href="/#trabalho" className={buttonVariants({ variant: "link" })}>
          <span aria-hidden="true">←</span> voltar para trabalho
        </Link>

        <header className="mt-8 flex flex-col items-start gap-5">
          <p className="eyebrow">{project.role}</p>
          <h1 className="text-display text-fg">{project.name}</h1>
          <p className="max-w-[60ch] text-body text-fg-2">{project.problem}</p>
          <p className="font-mono text-mono text-fg-3 uppercase">
            {project.stack.join(" · ")}
          </p>
          {project.status && (
            <p className="max-w-[64ch] text-meta text-fg-2">{project.status}</p>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: "dark" })}
            >
              ver o repositório <span aria-hidden="true">↗</span>
            </a>
          )}
        </header>
      </main>

      {hasNotes && (
        <section className="py-16 sm:py-section">
          <PostMortem />
        </section>
      )}

      {hasEngineering && (
        <section className="py-16 sm:py-section">
          <Engineering />
        </section>
      )}

      <Footer />
    </>
  )
}
