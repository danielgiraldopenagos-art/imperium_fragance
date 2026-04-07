import { Product, Category } from "@/types/product"

export const categories: Category[] = [
  { id: "1", name: "Todos", slug: "todos" },
  { id: "2", name: "Masculinos", slug: "masculinos" },
  { id: "3", name: "Femeninos", slug: "femeninos" },
  { id: "4", name: "Unisex", slug: "unisex" },
]

// Store mutable para permitir operaciones CRUD en memoria
let productsStore: Product[] = [
  {
    id: "1",
    name: "Imperium Noir",
    description: "Fragancia masculina con notas de madera y ámbar. Audaz y sofisticado.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&h=400&fit=crop",
    category: "masculinos",
    featured: true,
  },
  {
    id: "2",
    name: "Royal Essence",
    description: "Perfume femenino con toques de rosa y vainilla. Elegancia pura.",
    price: 95.99,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop",
    category: "femeninos",
    featured: true,
  },
  {
    id: "3",
    name: "Golden Oud",
    description: "Fragancia unisex con oud árabe y notas cítricas. Lujo absoluto.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=400&h=400&fit=crop",
    category: "unisex",
    featured: true,
  },
  {
    id: "4",
    name: "Velvet Rose",
    description: "Eau de parfum femenino con pétalos de rosa búlgara y pachulí.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=400&h=400&fit=crop",
    category: "femeninos",
  },
  {
    id: "5",
    name: "Intense Thunder",
    description: "Colonia masculina intensa con bergamota, cuero y sándalo.",
    price: 75.99,
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400&h=400&fit=crop",
    category: "masculinos",
  },
  {
    id: "6",
    name: "Mystic Amber",
    description: "Fragancia unisex con ámbar, incienso y notas especiadas.",
    price: 110.99,
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=400&fit=crop",
    category: "unisex",
  },
  {
    id: "7",
    name: "Fleur de Nuit",
    description: "Perfume nocturno femenino con jazmín, ylang-ylang y almizcle.",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1595425964071-2c1ecb10b52d?w=400&h=400&fit=crop",
    category: "femeninos",
  },
  {
    id: "8",
    name: "Emperor Classic",
    description: "Eau de toilette masculino clásico con lavanda, vetiver y cedro.",
    price: 65.99,
    image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&h=400&fit=crop",
    category: "masculinos",
  },
]

// Exportar productos como getter para mantener referencia actualizada
export const products = productsStore

// Funciones para modificar el store
export const getProducts = () => productsStore

export const addProduct = (product: Omit<Product, "id">): Product => {
  const newProduct = {
    ...product,
    id: Date.now().toString(),
  }
  productsStore = [...productsStore, newProduct]
  return newProduct
}

export const updateProduct = (id: string, data: Partial<Product>): Product | null => {
  const index = productsStore.findIndex((p) => p.id === id)
  if (index === -1) return null
  
  productsStore[index] = { ...productsStore[index], ...data }
  return productsStore[index]
}

export const deleteProduct = (id: string): boolean => {
  const initialLength = productsStore.length
  productsStore = productsStore.filter((p) => p.id !== id)
  return productsStore.length < initialLength
}
