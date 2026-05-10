import { useState, useEffect } from 'react'
import { X, Plus, Image as ImageIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { getCategories } from '@/lib/api'
import { generateSlug } from '@/lib/constants'
import type { Product, Category } from '@/lib/database.types'

interface ProductFormData {
  nombre: string
  slug: string
  descripcion: string
  precio: number
  categoria_id: string
  imagenes: string[]
  disponible: boolean
  visible: boolean
  destacado: boolean
}

interface ProductFormProps {
  initialData?: Partial<Product>
  onSubmit: (data: ProductFormData) => Promise<void>
  onCancel: () => void
  loading?: boolean
}

const emptyForm: ProductFormData = {
  nombre: '',
  slug: '',
  descripcion: '',
  precio: 0,
  categoria_id: '',
  imagenes: [],
  disponible: true,
  visible: true,
  destacado: false,
}

export function ProductForm({ initialData, onSubmit, onCancel, loading }: ProductFormProps) {
  const [form, setForm] = useState<ProductFormData>({
    ...emptyForm,
    ...initialData,
    precio: initialData?.precio ?? 0,
    imagenes: initialData?.imagenes ?? [],
    categoria_id: initialData?.categoria_id ?? '',
  })
  const [categories, setCategories] = useState<Category[]>([])
  const [imageInput, setImageInput] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error)
  }, [])

  function handleNameChange(nombre: string) {
    setForm((f) => ({
      ...f,
      nombre,
      slug: initialData?.slug ? f.slug : generateSlug(nombre),
    }))
  }

  function addImage() {
    const url = imageInput.trim()
    if (!url) return
    setForm((f) => ({ ...f, imagenes: [...f.imagenes, url] }))
    setImageInput('')
  }

  function removeImage(index: number) {
    setForm((f) => ({ ...f, imagenes: f.imagenes.filter((_, i) => i !== index) }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!form.nombre.trim()) { setError('El nombre es requerido'); return }
    if (!form.precio || form.precio <= 0) { setError('El precio debe ser mayor a 0'); return }
    try {
      await onSubmit(form)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Nombre */}
      <div className="space-y-1.5">
        <Label htmlFor="nombre" className="text-sm font-medium">Nombre *</Label>
        <Input
          id="nombre"
          value={form.nombre}
          onChange={(e) => handleNameChange(e.target.value)}
          placeholder="Ej: Gorra New Era NY Yankees"
          required
        />
      </div>

      {/* Slug */}
      <div className="space-y-1.5">
        <Label htmlFor="slug" className="text-sm font-medium">Slug (URL)</Label>
        <Input
          id="slug"
          value={form.slug}
          onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
          placeholder="gorra-new-era-ny-yankees"
        />
      </div>

      {/* Precio + Categoría */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="precio" className="text-sm font-medium">Precio CLP *</Label>
          <Input
            id="precio"
            type="number"
            min={0}
            value={form.precio}
            onChange={(e) => setForm((f) => ({ ...f, precio: Number(e.target.value) }))}
            placeholder="15000"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-medium">Categoría</Label>
          <Select
            value={form.categoria_id}
            onValueChange={(val) => setForm((f) => ({ ...f, categoria_id: val }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar..." />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.nombre}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Descripción */}
      <div className="space-y-1.5">
        <Label htmlFor="descripcion" className="text-sm font-medium">Descripción</Label>
        <Textarea
          id="descripcion"
          value={form.descripcion}
          onChange={(e) => setForm((f) => ({ ...f, descripcion: e.target.value }))}
          placeholder="Describe el producto..."
          rows={3}
        />
      </div>

      {/* Imágenes */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Imágenes (URLs)</Label>
        <div className="flex gap-2">
          <Input
            value={imageInput}
            onChange={(e) => setImageInput(e.target.value)}
            placeholder="https://..."
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addImage())}
          />
          <Button type="button" variant="outline" size="icon" onClick={addImage}>
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        {form.imagenes.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {form.imagenes.map((img, i) => (
              <div key={i} className="relative group">
                <div className="w-16 h-16 rounded-lg overflow-hidden border border-border bg-muted">
                  {img ? (
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ImageIcon className="w-6 h-6 text-muted-foreground" />
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-destructive text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Toggles */}
      <div className="space-y-3 pt-2">
        {[
          { key: 'disponible', label: 'Disponible', desc: 'El producto está en stock' },
          { key: 'visible', label: 'Visible', desc: 'Mostrar en el catálogo' },
          { key: 'destacado', label: 'Destacado', desc: 'Aparece en la sección de destacados' },
        ].map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
            <div>
              <p className="text-sm font-medium text-foreground">{label}</p>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </div>
            <Switch
              checked={form[key as keyof ProductFormData] as boolean}
              onCheckedChange={(val) => setForm((f) => ({ ...f, [key]: val }))}
            />
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          Cancelar
        </Button>
        <Button type="submit" disabled={loading} className="flex-1 font-bold">
          {loading ? 'Guardando...' : initialData?.id ? 'Guardar cambios' : 'Crear producto'}
        </Button>
      </div>
    </form>
  )
}
