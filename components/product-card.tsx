"use client"

import Image from "next/image"
import { Product } from "@/types/product"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

interface ProductCardProps {
  product: Product
  whatsappNumber: string
}

export function ProductCard({ product, whatsappNumber }: ProductCardProps) {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      `¡Hola! Me interesa el producto: ${product.name} - ${new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(product.price)}`
    )
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank")
  }

  return (
    <Card className="group overflow-hidden border-border/50 bg-card transition-all duration-300 hover:border-accent hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {product.featured && (
          <div className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            Destacado
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="mb-1 text-lg font-semibold text-card-foreground">
          {product.name}
        </h3>
        <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">
            {new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(product.price)}
          </span>
          <Button
            size="sm"
            onClick={handleWhatsAppClick}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <MessageCircle className="mr-1 h-4 w-4" />
            Consultar
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
