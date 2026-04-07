import { NextResponse } from "next/server"
import { ProductService } from "@/services/product-service"

// GET /api/categories - Obtener categorías
export async function GET() {
  try {
    const categories = await ProductService.getAllCategories()
    return NextResponse.json({ success: true, data: categories })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Error al obtener categorías" },
      { status: 500 }
    )
  }
}
