import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-32">
      {/* Decorative elements */}
      <div className="absolute left-0 top-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-64 w-64 translate-x-1/2 translate-y-1/2 rounded-full bg-accent/20 blur-3xl" />

      <div className="container relative mx-auto px-4 text-center">
        <span className="mb-4 inline-block rounded-full bg-accent/20 px-4 py-1.5 text-sm font-medium text-accent-foreground">
          Fragancias Premium
        </span>
        <h1 className="mx-auto mb-6 max-w-4xl text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
          <span className="text-balance">Deja tu esencia</span>
          <br />
          <span className="text-primary">en cada momento</span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
          Descubre nuestra exclusiva colección de perfumes que combinan las mejores
          esencias del mundo para crear fragancias inolvidables.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Link href="#catalogo">
              Ver Catálogo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-accent text-foreground hover:bg-accent hover:text-accent-foreground"
          >
            <Link href="#contacto">Contáctanos</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
