"use client"

import { useState, useEffect } from "react"
import useSWR, { mutate } from "swr"
import Link from "next/link"
import { Product } from "@/types/product"
import { ProductForm } from "@/components/admin/product-form"
import { ProductTable } from "@/components/admin/product-table"
import { DeleteConfirm } from "@/components/admin/delete-confirm"
import { Button } from "@/components/ui/button"
import { Plus, ArrowLeft, Package, RefreshCw } from "lucide-react"

const ACCESS_KEY = "hasly260501"
const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function AdminPage() {
  const [inputKey, setInputKey] = useState("")
  const [authorized, setAuthorized] = useState(false)
  const [tried, setTried] = useState(false)

  useEffect(() => {
    if (localStorage.getItem("admin_authorized") === "true") {
      setAuthorized(true)
    }
  }, [])
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { data, error, isLoading } = useSWR(authorized ? "/api/products" : null, fetcher)
  const products: Product[] = data?.data || []

  const handleUnlock = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const valid = inputKey.trim() === ACCESS_KEY
    setAuthorized(valid)
    setTried(true)
    if (valid) {
      localStorage.setItem("admin_authorized", "true")
    } else {
      setInputKey("")
    }
  }

  const handleCreate = () => {
    setEditingProduct(null)
    setShowForm(true)
  }

  const handleEdit = (product: Product) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    const product = products.find((p) => p.id === id)
    if (product) {
      setDeletingProduct(product)
    }
  }

  const handleSubmit = async (formData: Omit<Product, "id"> & { id?: string }) => {
    setIsSubmitting(true)
    try {
      if (formData.id) {
        await fetch(`/api/products/${formData.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        })
      } else {
        await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        })
      }
      mutate("/api/products")
      setShowForm(false)
      setEditingProduct(null)
    } catch (err) {
      console.error("Error al guardar producto:", err)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!deletingProduct) return
    setIsSubmitting(true)
    try {
      await fetch(`/api/products/${deletingProduct.id}`, {
        method: "DELETE",
      })
      mutate("/api/products")
      setDeletingProduct(null)
    } catch (err) {
      console.error("Error al eliminar producto:", err)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!authorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 px-4 text-white font-serif">
        <div className="max-w-md w-full rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/40">
          <h1 className="text-4xl font-semibold tracking-wide mb-4">Acceso restringido</h1>
          <p className="text-sm text-neutral-300 mb-6">
            Ingresa la llave de acceso para ver esta sección de administración.
          </p>
          <form onSubmit={handleUnlock} className="space-y-4">
            <input
              type="password"
              value={inputKey}
              onChange={(event) => setInputKey(event.target.value)}
              placeholder="Llave de acceso"
              className="w-full rounded-2xl border border-white/20 bg-neutral-900 px-4 py-3 text-white outline-none transition focus:border-white"
            />
            <button
              type="submit"
              className="w-full rounded-2xl bg-white text-neutral-950 px-4 py-3 font-semibold transition hover:bg-neutral-200"
            >
              Desbloquear
            </button>
          </form>
          {tried && !authorized && (
            <p className="mt-4 text-sm text-rose-400">Llave incorrecta. Intenta de nuevo.</p>
          )}
          <p className="mt-6 text-xs text-neutral-500">
            Esta página está protegida. Solo usuarios con la llave correcta pueden acceder.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Volver al catalogo</span>
            </Link>
            <div className="h-6 w-px bg-border" />
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">I</span>
              </div>
              <span className="font-semibold text-foreground">Admin</span>
            </div>
          </div>
          <Button
            onClick={handleCreate}
            className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Nuevo Producto</span>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{products.length}</p>
                <p className="text-sm text-muted-foreground">Total productos</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                <span className="text-lg">✨</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {products.filter((p) => p.featured).length}
                </p>
                <p className="text-sm text-muted-foreground">Destacados</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <span className="text-lg">📦</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {new Set(products.map((p) => p.category)).size}
                </p>
                <p className="text-sm text-muted-foreground">Categorias</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Gestion de Productos</h1>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => mutate("/api/products")}
            className="gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Actualizar
          </Button>
        </div>

        {isLoading ? (
          <div className="flex h-64 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : error ? (
          <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-8 text-center">
            <p className="text-destructive">Error al cargar los productos</p>
          </div>
        ) : (
          <ProductTable
            products={products}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false)
            setEditingProduct(null)
          }}
          isLoading={isSubmitting}
        />
      )}

      {deletingProduct && (
        <DeleteConfirm
          productName={deletingProduct.name}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeletingProduct(null)}
          isLoading={isSubmitting}
        />
      )}
    </div>
  )
}