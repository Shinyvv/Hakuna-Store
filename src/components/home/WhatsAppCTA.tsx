import { MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { buildWhatsAppGeneralUrl } from '@/lib/constants'

export function WhatsAppCTA() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-card p-8 sm:p-12 text-center">
          {/* Background elements */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-primary/5 blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-primary/5 blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20 mx-auto">
              <MessageCircle className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-foreground">
              ¿Tienes alguna consulta?
            </h2>
            <p className="text-base text-muted-foreground max-w-md mx-auto">
              Escríbenos por WhatsApp y te respondemos al instante. Consulta disponibilidad, precios y más.
            </p>
            <a href={buildWhatsAppGeneralUrl()} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="gap-2 font-bold mt-2">
                <MessageCircle className="w-5 h-5" />
                Contactar por WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
