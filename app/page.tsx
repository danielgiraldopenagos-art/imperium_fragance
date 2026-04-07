import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Catalog } from "@/components/catalog"
import { Footer } from "@/components/footer"
import { FloatingButtons } from "@/components/floating-buttons"

// Configuración de contacto
const WHATSAPP_NUMBER = "573053473629" // Cambiar por el número real
const INSTAGRAM_HANDLE = "fraganceimperium" // Cambiar por el handle real

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Catalog whatsappNumber={WHATSAPP_NUMBER} />
      </main>
      <Footer />
      <FloatingButtons
        whatsappNumber={WHATSAPP_NUMBER}
        instagramHandle={INSTAGRAM_HANDLE}
      />
    </div>
  )
}
