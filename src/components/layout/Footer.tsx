import { Link } from 'react-router-dom'
import { MapPin, MessageCircle, ShoppingBag } from 'lucide-react'
import { STORE_CONFIG, buildWhatsAppGeneralUrl } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-primary">
                <ShoppingBag className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-black text-base tracking-tighter uppercase text-foreground">
                  Flow Hakuna
                </span>
                <span className="text-[10px] font-medium tracking-widest text-primary uppercase">
                  Store
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Tu tienda de streetwear en Talagante. Gorras, poleras, mochilas y más.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground">
              Navegación
            </h3>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Inicio
              </Link>
              <Link to="/catalogo" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Catálogo
              </Link>
              <Link to="/catalogo?categoria=gorras" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Gorras
              </Link>
              <Link to="/catalogo?categoria=poleras" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Poleras
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground">
              Contacto
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-primary" />
                <div>
                  <p>{STORE_CONFIG.address}</p>
                  <p>{STORE_CONFIG.location}</p>
                </div>
              </div>
              <a
                href={buildWhatsAppGeneralUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0 text-primary" />
                {STORE_CONFIG.whatsappDisplay}
              </a>
              <a
                href={`https://instagram.com/${STORE_CONFIG.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                @{STORE_CONFIG.instagram}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Flow Hakuna Store. Todos los derechos reservados.
          </p>
          <p className="text-xs text-muted-foreground">
            Talagante, Chile
          </p>
        </div>
      </div>
    </footer>
  )
}
