import { NextRequest, NextResponse } from "next/server"
import { ProductService } from "@/services/product-service"

// GET /api/products - Obtener productos
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const category = searchParams.get("category")

  try {
    let products

    if (category && category !== "todos") {
      products = await ProductService.getProductsByCategory(category)
    } else {
      products = await ProductService.getAllProducts()
    }

    return NextResponse.json({ success: true, data: products })
  } catch {
    return NextResponse.json(
      { success: false, error: "Error al obtener productos" },
      { status: 500 }
    )
  }
}

// POST /api/products - Crear producto
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validación básica
    if (!body.name || !body.price || !body.category) {
      return NextResponse.json(
        { success: false, error: "Nombre, precio y categoría son requeridos" },
        { status: 400 }
      )
    }

    const newProduct = await ProductService.createProduct({
      name: body.name,
      description: body.description || "",
      price: Number(body.price),
      image: body.image || "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&h=400&fit=crop",
      category: body.category,
      featured: body.featured || false,
    })

    return NextResponse.json({ success: true, data: newProduct }, { status: 201 })
  } catch {
    return NextResponse.json(
      { success: false, error: "Error al crear producto" },
      { status: 500 }
    )
  }
}
