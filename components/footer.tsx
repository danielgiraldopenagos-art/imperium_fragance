import Link from "next/link"

export function Footer() {
  return (
    <footer id="contacto" className="border-t border-border bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <span className="text-lg font-bold text-primary-foreground">I</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-bold text-foreground">IMPERIUM</span>
                <span className="text-xs font-medium tracking-widest text-accent-foreground">
                  fragance
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Fragancias exclusivas que capturan la esencia de la elegancia.
              Perfumes premium para momentos inolvidables.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Enlaces
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="#catalogo"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Catálogo
                </Link>
              </li>
              <li>
                <Link
                  href="#nosotros"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Nosotros
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Contacto
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>+57 3053473629</li>
              <li>Dosquebradas, Colombia</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} IMPERIUM_fragance. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
