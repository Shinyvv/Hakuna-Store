import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { getProductBySlug } from '@/lib/api'
import { buildWhatsAppUrl, formatPrice } from '@/lib/constants'
import type { ProductWithCategory } from '@/lib/database.types'

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const [product, setProduct] = useState<ProductWithCategory | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    if (!slug) return
    setLoading(true)
    getProductBySlug(slug)
      .then(setProduct)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <main className="min-h-svh pt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Skeleton className="w-24 h-8 mb-6" />
          <div className="grid md:grid-cols-2 gap-10">
            <Skeleton className="aspect-square rounded-xl" />
            <div className="space-y-4">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-8 w-32" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (!product) {
    return (
      <main className="min-h-svh pt-16 flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-6xl">🔍</p>
          <h2 className="text-2xl font-bold">Producto no encontrado</h2>
          <Link to="/catalogo">
            <Button variant="outline">Ver catálogo</Button>
          </Link>
        </div>
      </main>
    )
  }

  const images = product.imagenes?.length ? product.imagenes : [null]
  const hasMultipleImages = images.length > 1

  return (
    <main className="min-h-svh pt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back */}
        <Link
          to="/catalogo"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al catálogo
        </Link>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Image gallery */}
          <div className="space-y-3">
            {/* Main image */}
            <div className="relative aspect-square rounded-xl overflow-hidden bg-muted border border-border">
              {images[activeImage] ? (
                <img
                  src={images[activeImage]!}
                  alt={product.nombre}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground text-6xl">
                  👕
                </div>
              )}

              {!product.disponible && (
                <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
                  <Badge variant="destructive" className="text-sm font-bold px-4 py-2">
                    No disponible
                  </Badge>
                </div>
              )}

              {hasMultipleImages && (
                <>
                  <button
                    onClick={() => setActiveImage((i) => (i > 0 ? i - 1 : images.length - 1))}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-background transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveImage((i) => (i < images.length - 1 ? i + 1 : 0))}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-background transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {hasMultipleImages && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      i === activeImage ? 'border-primary' : 'border-border'
                    }`}
                  >
                    {img ? (
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-muted" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div className="space-y-5">
            {/* Category */}
            {product.categories && (
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary">
                {product.categories.nombre}
              </span>
            )}

            {/* Name */}
            <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-foreground leading-tight">
              {product.nombre}
            </h1>

            {/* Price */}
            <p className="text-3xl font-black text-foreground">
              {formatPrice(product.precio)}
            </p>

            {/* Availability badge */}
            {product.disponible ? (
              <Badge variant="outline" className="border-green-500/30 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-wider">
                Disponible
              </Badge>
            ) : (
              <Badge variant="destructive" className="text-xs font-bold uppercase tracking-wider">
                Agotado
              </Badge>
            )}

            {/* Description */}
            {product.descripcion && (
              <div className="border-t border-border pt-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Descripción
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                  {product.descripcion}
                </p>
              </div>
            )}

            {/* CTA */}
            <div className="pt-2">
              {product.disponible ? (
                <a
                  href={buildWhatsAppUrl(product.nombre)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" className="w-full gap-2 font-black text-base">
                    <MessageCircle className="w-5 h-5" />
                    Consultar por WhatsApp
                  </Button>
                </a>
              ) : (
                <Button size="lg" variant="outline" className="w-full" disabled>
                  Producto no disponible
                </Button>
              )}
              <p className="text-xs text-muted-foreground text-center mt-2">
                Te responderemos a la brevedad
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
