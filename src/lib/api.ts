import { supabase } from './supabase'
import type { Product, ProductWithCategory, Category } from './database.types'

// ---- CATEGORIES ----

export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('orden', { ascending: true })
  if (error) throw error
  return (data ?? []) as unknown as Category[]
}

// ---- PRODUCTS (PUBLIC) ----

export async function getPublicProducts(categorySlug?: string): Promise<ProductWithCategory[]> {
  let categoryId: string | null = null

  if (categorySlug) {
    const { data: category } = await supabase
      .from('categories')
      .select('id')
      .eq('slug', categorySlug)
      .maybeSingle()
    categoryId = (category as { id: string } | null)?.id ?? null
  }

  let query = supabase
    .from('products')
    .select('*, categories(*)')
    .eq('visible', true)
    .order('created_at', { ascending: false })

  if (categoryId) {
    query = query.eq('categoria_id', categoryId)
  }

  const { data, error } = await query
  if (error) throw error
  return (data ?? []) as unknown as ProductWithCategory[]
}

export async function getFeaturedProducts(): Promise<ProductWithCategory[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(*)')
    .eq('visible', true)
    .eq('destacado', true)
    .order('created_at', { ascending: false })
    .limit(8)
  if (error) throw error
  return (data ?? []) as unknown as ProductWithCategory[]
}

export async function getProductBySlug(slug: string): Promise<ProductWithCategory | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(*)')
    .eq('slug', slug)
    .eq('visible', true)
    .maybeSingle()
  if (error) throw error
  return data as unknown as ProductWithCategory | null
}

// ---- PRODUCTS (ADMIN) ----

export async function getAllProducts(): Promise<ProductWithCategory[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(*)')
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data ?? []) as unknown as ProductWithCategory[]
}

export async function createProduct(product: Omit<Product, 'id' | 'created_at'>): Promise<Product> {
  const { data, error } = await supabase
    .from('products')
    .insert(product as never)
    .select()
    .single()
  if (error) throw error
  return data as unknown as Product
}

export async function updateProduct(id: string, updates: Partial<Omit<Product, 'id' | 'created_at'>>): Promise<Product> {
  const { data, error } = await supabase
    .from('products')
    .update(updates as never)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data as unknown as Product
}

export async function deleteProduct(id: string): Promise<void> {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)
  if (error) throw error
}

export async function toggleProductVisibility(id: string, visible: boolean): Promise<void> {
  const { error } = await supabase
    .from('products')
    .update({ visible } as never)
    .eq('id', id)
  if (error) throw error
}

export async function toggleProductAvailability(id: string, disponible: boolean): Promise<void> {
  const { error } = await supabase
    .from('products')
    .update({ disponible } as never)
    .eq('id', id)
  if (error) throw error
}
