import { useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { Category } from '@/lib/database.types'
import { cn } from '@/lib/utils'

interface CategoryFilterProps {
  categories: Category[]
}

export function CategoryFilter({ categories }: CategoryFilterProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const active = searchParams.get('categoria') ?? ''

  function setCategory(slug: string) {
    const params = new URLSearchParams(searchParams)
    if (slug === '') {
      params.delete('categoria')
    } else {
      params.set('categoria', slug)
    }
    setSearchParams(params)
  }

  return (
    <div className="w-full">
      <ScrollArea className="w-full">
        <div className="flex gap-2 pb-2">
          <Button
            size="sm"
            variant={active === '' ? 'default' : 'outline'}
            onClick={() => setCategory('')}
            className={cn(
              'shrink-0 text-xs font-bold uppercase tracking-wider',
              active === '' ? '' : 'border-border text-muted-foreground hover:text-foreground'
            )}
          >
            Todos
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat.id}
              size="sm"
              variant={active === cat.slug ? 'default' : 'outline'}
              onClick={() => setCategory(cat.slug)}
              className={cn(
                'shrink-0 text-xs font-bold uppercase tracking-wider',
                active === cat.slug ? '' : 'border-border text-muted-foreground hover:text-foreground'
              )}
            >
              {cat.nombre}
            </Button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
