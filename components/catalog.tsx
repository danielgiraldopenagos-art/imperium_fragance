"use client"

import { useState } from "react"
import useSWR from "swr"
import { ProductCard } from "./product-card"
import { Button } from "@/components/ui/button"
import { Product, Category } from "@/types/product"
import { Spinner } from "@/components/ui/spinner"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

interface CatalogProps {
  whatsappNumber: string
}

export function Catalog({ whatsappNumber }: CatalogProps) {
  const [activeCategory, setActiveCategory] = useState("todos")

  const { data: categoriesData } = useSWR<{ success: boolean; data: Category[] }>(
    "/api/categories",
    fetcher
  )

  const { data: productsData, isLoading } = useSWR<{ success: boolean; data: Product[] }>(
    `/api/products?category=${activeCategory}`,
    fetcher
  )

  const categories = categoriesData?.data || []
  const products = productsData?.data || []

  return (
    <section id="catalogo" className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Nuestro Catálogo
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Descubre nuestra exclusiva colección de productos de alta calidad,
            diseñados para quienes aprecian la elegancia y el buen gusto.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.slug ? "default" : "outline"}
              onClick={() => setActiveCategory(category.slug)}
              className={
                activeCategory === category.slug
                  ? "bg-primary text-primary-foreground"
                  : "border-border text-foreground hover:bg-accent hover:text-accent-foreground"
              }
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Spinner className="h-8 w-8 text-primary" />
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={whatsappNumber}
              />
            ))}
          </div>
        )}

        {!isLoading && products.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-muted-foreground">
              No se encontraron productos en esta categoría.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
