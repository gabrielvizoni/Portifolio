import Link from "next/link"

import { Footer } from "@/components/site/footer"
import { Nav } from "@/components/site/nav"
import { buttonVariants } from "@/components/ui/button"

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="container-content flex min-h-[60svh] flex-col items-start justify-center gap-6 py-24">
        <p className="eyebrow">erro 404</p>
        <h1 className="text-display max-w-[16ch] text-fg">
          esta rota não existe.
        </h1>
        <p className="max-w-[46ch] text-body text-fg-2">
          o link está quebrado ou a página foi movida. o trabalho está todo na
          home.
        </p>
        <Link href="/" className={buttonVariants({ variant: "light" })}>
          voltar para a home
        </Link>
      </main>
      <Footer />
    </>
  )
}
