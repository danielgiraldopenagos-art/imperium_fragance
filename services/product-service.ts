import { Product, Category } from "@/types/product"

const API_URL = "http://localhost:8000"

export const ProductService = {
  getAllProducts: async (): Promise<Product[]> => {
    const res = await fetch(`${API_URL}/products`)
    const json = await res.json()
    return json.data
  },

  getProductsByCategory: async (categorySlug: string): Promise<Product[]> => {
    const url =
      categorySlug === "todos"
        ? `${API_URL}/products`
        : `${API_URL}/products?category=${categorySlug}`
    const res = await fetch(url)
    const json = await res.json()
    return json.data
  },

  getProductById: async (id: string): Promise<Product | undefined> => {
    const res = await fetch(`${API_URL}/products/${id}`)
    if (res.status === 404) return undefined
    const json = await res.json()
    return json.data
  },

  getFeaturedProducts: async (): Promise<Product[]> => {
    const res = await fetch(`${API_URL}/products`)
    const json = await res.json()
    return (json.data as Product[]).filter((p) => p.featured)
  },

  getAllCategories: async (): Promise<Category[]> => {
    const res = await fetch(`${API_URL}/categories`)
    const json = await res.json()
    return json.data
  },

  createProduct: async (data: Omit<Product, "id">): Promise<Product> => {
    const res = await fetch(`${API_URL}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    const json = await res.json()
    return json.data
  },

  updateProduct: async (id: string, data: Partial<Product>): Promise<Product | null> => {
    const res = await fetch(`${API_URL}/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (res.status === 404) return null
    const json = await res.json()
    return json.data
  },

  deleteProduct: async (id: string): Promise<boolean> => {
    const res = await fetch(`${API_URL}/products/${id}`, { method: "DELETE" })
    return res.ok
  },
}
