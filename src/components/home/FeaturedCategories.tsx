import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const categories = [
  {
    slug: 'gorras',
    nombre: 'Gorras',
    emoji: '🧢',
    description: 'Snapback, fitted, dad hat y más',
    gradient: 'from-primary/20 to-primary/5',
  },
  {
    slug: 'poleras',
    nombre: 'Poleras',
    emoji: '👕',
    description: 'Street style para el día a día',
    gradient: 'from-blue-500/20 to-blue-500/5',
  },
  {
    slug: 'mochilas',
    nombre: 'Mochilas',
    emoji: '🎒',
    description: 'Urbanas y funcionales',
    gradient: 'from-emerald-500/20 to-emerald-500/5',
  },
  {
    slug: 'bolsos',
    nombre: 'Bolsos',
    emoji: '👜',
    description: 'Estilo de calle',
    gradient: 'from-rose-500/20 to-rose-500/5',
  },
  {
    slug: 'accesorios',
    nombre: 'Accesorios',
    emoji: '🔮',
    description: 'Completa tu look',
    gradient: 'from-orange-500/20 to-orange-500/5',
  },
]

export function FeaturedCategories() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">Colecciones</p>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-foreground">
            Categorías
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

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            to={`/catalogo?categoria=${cat.slug}`}
            className="group relative flex flex-col items-center justify-center p-6 rounded-xl border border-border bg-card overflow-hidden hover:border-primary/50 transition-all duration-300"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            <span className="relative text-4xl mb-3">{cat.emoji}</span>
            <span className="relative text-sm font-bold uppercase tracking-wider text-foreground">{cat.nombre}</span>
            <span className="relative text-[10px] text-muted-foreground text-center mt-1">{cat.description}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
