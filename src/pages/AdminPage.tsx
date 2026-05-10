import { useEffect, useState } from 'react'
import { Plus, Search, Eye, EyeOff, CircleCheck as CheckCircle, Circle as XCircle, Pencil, Trash2, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from '@/components/ui/alert-dialog'
import { Switch } from '@/components/ui/switch'
import { Skeleton } from '@/components/ui/skeleton'
import { ProductForm } from '@/components/admin/ProductForm'
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  toggleProductVisibility,
  toggleProductAvailability,
} from '@/lib/api'
import { formatPrice } from '@/lib/constants'
import type { ProductWithCategory } from '@/lib/database.types'
import { cn } from '@/lib/utils'

export function AdminPage() {
  const [products, setProducts] = useState<ProductWithCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editProduct, setEditProduct] = useState<ProductWithCategory | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  async function loadProducts() {
    setLoading(true)
    try {
      const data = await getAllProducts()
      setProducts(data)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadProducts() }, [])

  const filtered = products.filter((p) =>
    p.nombre.toLowerCase().includes(search.toLowerCase())
  )

  async function handleSubmit(data: Parameters<typeof createProduct>[0]) {
    setSaving(true)
    try {
      if (editProduct) {
        await updateProduct(editProduct.id, data)
      } else {
        await createProduct(data)
      }
      await loadProducts()
      setFormOpen(false)
      setEditProduct(null)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!deleteId) return
    await deleteProduct(deleteId)
    setDeleteId(null)
    await loadProducts()
  }

  async function handleToggleVisibility(id: string, visible: boolean) {
    await toggleProductVisibility(id, visible)
    setProducts((ps) => ps.map((p) => (p.id === id ? { ...p, visible } : p)))
  }

  async function handleToggleAvailability(id: string, disponible: boolean) {
    await toggleProductAvailability(id, disponible)
    setProducts((ps) => ps.map((p) => (p.id === id ? { ...p, disponible } : p)))
  }

  function openEdit(product: ProductWithCategory) {
    setEditProduct(product)
    setFormOpen(true)
  }

  function openNew() {
    setEditProduct(null)
    setFormOpen(true)
  }

  return (
    <main className="min-h-svh pt-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary">
              <ShoppingBag className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-black uppercase tracking-tight text-foreground">
                Panel Admin
              </h1>
              <p className="text-xs text-muted-foreground">Flow Hakuna Store</p>
            </div>
          </div>
          <Button onClick={openNew} className="gap-2 font-bold">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Nuevo producto</span>
            <span className="sm:hidden">Nuevo</span>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: 'Total', value: products.length, color: 'text-foreground' },
            { label: 'Disponibles', value: products.filter((p) => p.disponible).length, color: 'text-green-400' },
            { label: 'Agotados', value: products.filter((p) => !p.disponible).length, color: 'text-destructive' },
            { label: 'Ocultos', value: products.filter((p) => !p.visible).length, color: 'text-muted-foreground' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-card border border-border rounded-xl p-4">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
              <p className={cn('text-2xl font-black mt-1', color)}>{value}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative max-w-sm mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar producto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Products table / list */}
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-full rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-4xl mb-3">📦</p>
            <p className="text-lg font-semibold text-foreground">Sin productos</p>
            <p className="text-sm text-muted-foreground mt-1">Agrega tu primer producto con el botón de arriba</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((product) => (
              <div
                key={product.id}
                className={cn(
                  'flex items-center gap-3 p-3 sm:p-4 rounded-xl border border-border bg-card transition-all',
                  !product.visible && 'opacity-60'
                )}
              >
                {/* Thumbnail */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden bg-muted border border-border shrink-0">
                  {product.imagenes?.[0] ? (
                    <img src={product.imagenes[0]} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xl">👕</div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{product.nombre}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="text-xs font-bold text-primary">{formatPrice(product.precio)}</span>
                    {product.categories && (
                      <span className="text-[10px] text-muted-foreground">{product.categories.nombre}</span>
                    )}
                    {product.destacado && (
                      <Badge className="text-[9px] py-0 h-4 font-bold bg-primary/20 text-primary border-0">
                        Destacado
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-2 shrink-0">
                  {/* Disponible toggle */}
                  <div className="hidden sm:flex items-center gap-1.5">
                    <span className="text-[10px] text-muted-foreground">Stock</span>
                    <Switch
                      checked={product.disponible}
                      onCheckedChange={(val) => handleToggleAvailability(product.id, val)}
                      size="sm"
                    />
                  </div>

                  {/* Visible toggle */}
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    title={product.visible ? 'Ocultar' : 'Mostrar'}
                    onClick={() => handleToggleVisibility(product.id, !product.visible)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {product.visible ? (
                      <Eye className="w-4 h-4" />
                    ) : (
                      <EyeOff className="w-4 h-4" />
                    )}
                  </Button>

                  {/* Status icon (mobile only availability) */}
                  <div className="sm:hidden">
                    {product.disponible ? (
                      <CheckCircle className="w-4 h-4 text-green-400" />
                    ) : (
                      <XCircle className="w-4 h-4 text-destructive" />
                    )}
                  </div>

                  {/* Edit */}
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    onClick={() => openEdit(product)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>

                  {/* Delete */}
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    onClick={() => setDeleteId(product.id)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product form dialog */}
      <Dialog
        open={formOpen}
        onOpenChange={(v) => {
          setFormOpen(v)
          if (!v) setEditProduct(null)
        }}
      >
        <DialogContent className="max-w-lg max-h-[90svh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-black uppercase tracking-tight">
              {editProduct ? 'Editar producto' : 'Nuevo producto'}
            </DialogTitle>
          </DialogHeader>
          <ProductForm
            initialData={editProduct ?? undefined}
            onSubmit={handleSubmit}
            onCancel={() => { setFormOpen(false); setEditProduct(null) }}
            loading={saving}
          />
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={(v) => !v && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar producto?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. El producto se eliminará permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={handleDelete}
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  )
}
