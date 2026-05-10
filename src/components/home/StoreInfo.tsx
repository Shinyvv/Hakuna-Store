import { MapPin, MessageCircle, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { STORE_CONFIG, buildWhatsAppGeneralUrl } from '@/lib/constants'

export function StoreInfo() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        {/* Left - Info */}
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">Visítanos</p>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-foreground">
              Encuéntranos
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground">Ubicación</p>
                <p className="text-sm text-muted-foreground">{STORE_CONFIG.address}</p>
                <p className="text-sm text-muted-foreground">{STORE_CONFIG.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card">
              <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground">Horario</p>
                <p className="text-sm text-muted-foreground">Lunes a Sábado: 10:00 - 20:00</p>
                <p className="text-sm text-muted-foreground">Domingo: 11:00 - 19:00</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card">
              <MessageCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground">WhatsApp</p>
                <p className="text-sm text-muted-foreground">{STORE_CONFIG.whatsappDisplay}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <a href={buildWhatsAppGeneralUrl()} target="_blank" rel="noopener noreferrer" className="flex-1">
              <Button className="w-full gap-2 font-bold">
                <MessageCircle className="w-4 h-4" />
                Contactar
              </Button>
            </a>
            <a
              href={`https://instagram.com/${STORE_CONFIG.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Button variant="outline" className="w-full gap-2 font-bold border-border">
                Instagram
              </Button>
            </a>
          </div>
        </div>

        {/* Right - Map placeholder */}
        <div className="relative h-80 lg:h-full min-h-64 rounded-2xl overflow-hidden border border-border bg-muted">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3328.5!2d-70.9307!3d-33.6667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662ce2a!2sBoulevard%20Talagante!5e0!3m2!1ses!2scl!4v1"
            className="w-full h-full"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Flow Hakuna Store location"
          />
        </div>
      </div>
    </section>
  )
}
