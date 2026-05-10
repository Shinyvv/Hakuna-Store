import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { ProductCard, ProductCardSkeleton } from '@/components/products/ProductCard'
import { CategoryFilter } from '@/components/products/CategoryFilter'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from '@/components/ui/empty'
import { getPublicProducts, getCategories } from '@/lib/api'
import type { ProductWithCategory, Category } from '@/lib/database.types'

export function CatalogPage() {
  const [searchParams] = useSearchParams()
  const categorySlug = searchParams.get('categoria') ?? ''

  const [products, setProducts] = useState<ProductWithCategory[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error)
  }, [])

  useEffect(() => {
    setLoading(true)
    getPublicProducts(categorySlug || undefined)
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [categorySlug])

  const filtered = products.filter((p) =>
    p.nombre.toLowerCase().includes(search.toLowerCase()) ||
    p.descripcion?.toLowerCase().includes(search.toLowerCase())
  )

  const currentCategory = categories.find((c) => c.slug === categorySlug)

  return (
    <main className="min-h-svh pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">
            {currentCategory ? currentCategory.nombre : 'Todo'}
          </p>
          <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-foreground">
            {currentCategory ? currentCategory.nombre : 'Catálogo'}
          </h1>
        </div>

        {/* Search + Filter */}
        <div className="space-y-4 mb-8">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar productos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <CategoryFilter categories={categories} />
        </div>

        {/* Count */}
        {!loading && (
          <p className="text-sm text-muted-foreground mb-6">
            {filtered.length} producto{filtered.length !== 1 ? 's' : ''}
          </p>
        )}

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <Empty className="border-dashed border-border min-h-64">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <span className="text-xl">🛍️</span>
              </EmptyMedia>
              <EmptyTitle>Sin resultados</EmptyTitle>
              <EmptyDescription>
                No hay productos disponibles en esta categoría por ahora.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
