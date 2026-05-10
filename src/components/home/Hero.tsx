import { Link } from 'react-router-dom'
import { MessageCircle, ArrowRight, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { buildWhatsAppGeneralUrl, STORE_CONFIG } from '@/lib/constants'

export function Hero() {
  return (
    <section className="relative min-h-svh flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-primary/6 blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text content */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 text-xs font-semibold uppercase tracking-widest py-1">
                Streetwear Urbano
              </Badge>
            </div>

            <div className="space-y-2">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter text-foreground leading-none">
                Flow
                <br />
                <span className="text-gradient">Hakuna</span>
                <br />
                Store
              </h1>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground max-w-md leading-relaxed">
              Gorras, poleras, mochilas y accesorios de street style.
              La cultura urbana directamente desde Talagante.
            </p>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span>{STORE_CONFIG.address}, {STORE_CONFIG.location}</span>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/catalogo">
                <Button size="lg" variant="outline" className="gap-2 font-bold border-border hover:border-primary/50">
                  Ver Catálogo
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a href={buildWhatsAppGeneralUrl()} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="gap-2 font-bold">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>

          {/* Right - Image / Visual */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-square">
              {/* Main image */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden border border-border">
                <img
                  src="/imagen_2026-05-10_174006948.png"
                  alt="Flow Hakuna Store Instagram"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl p-3 shadow-xl">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Síguenos</p>
                <p className="text-sm font-bold text-foreground">@{STORE_CONFIG.instagram}</p>
              </div>
              <div className="absolute -top-4 -right-4 bg-primary rounded-xl p-3 shadow-xl">
                <p className="text-xs font-black text-primary-foreground uppercase tracking-wider">Talagante</p>
                <p className="text-xs font-semibold text-primary-foreground/80">Chile</p>
              </div>
            </div>
          </div>
        </div>

        {/* Category chips */}
        <div className="mt-12 flex flex-wrap gap-2">
          {['Gorras', 'Poleras', 'Mochilas', 'Bolsos', 'Accesorios'].map((cat) => (
            <Link
              key={cat}
              to={`/catalogo?categoria=${cat.toLowerCase()}`}
              className="px-4 py-1.5 rounded-full border border-border text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all"
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
