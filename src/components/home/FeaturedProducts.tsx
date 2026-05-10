import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ProductCard, ProductCardSkeleton } from '@/components/products/ProductCard'
import { getFeaturedProducts } from '@/lib/api'
import type { ProductWithCategory } from '@/lib/database.types'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from '@/components/ui/empty'

export function FeaturedProducts() {
  const [products, setProducts] = useState<ProductWithCategory[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getFeaturedProducts()
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">Top</p>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-foreground">
            Destacados
          </h2>
        </div>
        <Link
          to="/catalogo"
          className="hidden sm:flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
        >
          Ver todo
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : products.length === 0 ? (
        <Empty className="border-dashed border-border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <span className="text-xl">🛍️</span>
            </EmptyMedia>
            <EmptyTitle>Sin productos destacados</EmptyTitle>
            <EmptyDescription>
              Pronto habrá productos disponibles.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <div className="mt-8 flex justify-center sm:hidden">
        <Link
          to="/catalogo"
          className="flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
        >
          Ver catálogo completo
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  )
}
