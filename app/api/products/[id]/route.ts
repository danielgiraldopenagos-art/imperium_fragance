import { NextRequest, NextResponse } from "next/server"
import { ProductService } from "@/services/product-service"

type RouteParams = { params: Promise<{ id: string }> }

// GET /api/products/[id] - Obtener producto por ID
export async function GET(request: NextRequest, { params }: RouteParams) {
  const { id } = await params
  
  try {
    const product = await ProductService.getProductById(id)
    
    if (!product) {
      return NextResponse.json(
        { success: false, error: "Producto no encontrado" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true, data: product })
  } catch {
    return NextResponse.json(
      { success: false, error: "Error al obtener producto" },
      { status: 500 }
    )
  }
}

// PUT /api/products/[id] - Actualizar producto
export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { id } = await params
  
  try {
    const body = await request.json()
    
    const updatedProduct = await ProductService.updateProduct(id, {
      name: body.name,
      description: body.description,
      price: body.price ? Number(body.price) : undefined,
      image: body.image,
      category: body.category,
      featured: body.featured,
    })

    if (!updatedProduct) {
      return NextResponse.json(
        { success: false, error: "Producto no encontrado" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true, data: updatedProduct })
  } catch {
    return NextResponse.json(
      { success: false, error: "Error al actualizar producto" },
      { status: 500 }
    )
  }
}

// DELETE /api/products/[id] - Eliminar producto
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const { id } = await params
  
  try {
    const deleted = await ProductService.deleteProduct(id)

    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Producto no encontrado" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true, message: "Producto eliminado" })
  } catch {
    return NextResponse.json(
      { success: false, error: "Error al eliminar producto" },
      { status: 500 }
    )
  }
}
