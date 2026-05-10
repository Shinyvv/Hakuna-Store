export interface Database {
  public: {
    Tables: {
      categories: {
        Row: Category
        Insert: Omit<Category, 'id' | 'created_at'>
        Update: Partial<Omit<Category, 'id' | 'created_at'>>
      }
      products: {
        Row: Product
        Insert: Omit<Product, 'id' | 'created_at'>
        Update: Partial<Omit<Product, 'id' | 'created_at'>>
      }
    }
  }
}

export interface Category {
  id: string
  nombre: string
  slug: string
  descripcion: string
  orden: number
  created_at: string
}

export interface Product {
  id: string
  nombre: string
  slug: string
  descripcion: string
  precio: number
  categoria_id: string | null
  imagenes: string[]
  disponible: boolean
  visible: boolean
  destacado: boolean
  created_at: string
}

export interface ProductWithCategory extends Product {
  categories?: Category | null
}
