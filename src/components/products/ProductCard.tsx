import { Link } from 'react-router-dom'
import { MessageCircle, Eye, EyeOff } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { buildWhatsAppUrl, formatPrice } from '@/lib/constants'
import type { ProductWithCategory } from '@/lib/database.types'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  product: ProductWithCategory
  showAdminControls?: boolean
  onToggleVisibility?: (id: string, visible: boolean) => void
  onEdit?: (product: ProductWithCategory) => void
  onDelete?: (id: string) => void
}

export function ProductCard({
  product,
  showAdminControls = false,
  onToggleVisibility,
  onEdit,
  onDelete,
}: ProductCardProps) {
  const mainImage = product.imagenes?.[0] ?? null
  const whatsappUrl = buildWhatsAppUrl(product.nombre)

  return (
    <div
      className={cn(
        'group relative flex flex-col bg-card border border-border rounded-xl overflow-hidden transition-all duration-300',
        'hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5',
        !product.visible && showAdminControls && 'opacity-60'
      )}
    >
      {/* Image */}
      <Link to={`/producto/${product.slug}`} className="block relative overflow-hidden aspect-square bg-muted">
        {mainImage ? (
          <img
            src={mainImage}
            alt={product.nombre}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted">
            <div className="text-muted-foreground text-4xl select-none">👕</div>
          </div>
        )}

        {/* Badges overlay */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.destacado && (
            <Badge className="text-[10px] font-bold uppercase tracking-wider bg-primary text-primary-foreground border-0 shadow-sm">
              Destacado
            </Badge>
          )}
          {!product.disponible && (
            <Badge variant="destructive" className="text-[10px] font-bold uppercase tracking-wider">
              Agotado
            </Badge>
          )}
          {!product.visible && showAdminControls && (
            <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-wider">
              Oculto
            </Badge>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-3 gap-2">
        {/* Category */}
        {product.categories && (
          <span className="text-[10px] font-semibold uppercase tracking-widest text-primary">
            {product.categories.nombre}
          </span>
        )}

        {/* Name */}
        <Link to={`/producto/${product.slug}`}>
          <h3 className="text-sm font-semibold text-foreground leading-snug line-clamp-2 hover:text-primary transition-colors">
            {product.nombre}
          </h3>
        </Link>

        {/* Price */}
        <p className="text-base font-black text-foreground">
          {formatPrice(product.precio)}
        </p>

        {/* CTA */}
        {!showAdminControls ? (
          product.disponible ? (
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-auto">
              <Button size="sm" className="w-full gap-1.5 text-xs font-bold">
                <MessageCircle className="w-3.5 h-3.5" />
                Consultar
              </Button>
            </a>
          ) : (
            <Button size="sm" variant="outline" className="w-full text-xs font-bold mt-auto" disabled>
              No disponible
            </Button>
          )
        ) : (
          <div className="flex gap-1 mt-auto flex-wrap">
            <Button
              size="icon-sm"
              variant="outline"
              title={product.visible ? 'Ocultar' : 'Mostrar'}
              onClick={() => onToggleVisibility?.(product.id, !product.visible)}
            >
              {product.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="text-xs flex-1"
              onClick={() => onEdit?.(product)}
            >
              Editar
            </Button>
            <Button
              size="sm"
              variant="destructive"
              className="text-xs"
              onClick={() => onDelete?.(product.id)}
            >
              Eliminar
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col bg-card border border-border rounded-xl overflow-hidden">
      <Skeleton className="aspect-square w-full" />
      <div className="p-3 space-y-2">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-5 w-20" />
        <Skeleton className="h-8 w-full mt-2" />
      </div>
    </div>
  )
}
