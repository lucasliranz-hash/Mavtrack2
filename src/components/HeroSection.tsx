import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MessageCircle, ShieldCheck } from 'lucide-react'

export function HeroSection() {
  const whatsappUrl = 'https://wa.me/5515996134754'

  return (
    <section
      id="inicio"
      className="relative w-full pt-32 pb-20 md:pt-40 md:pb-32 px-4 overflow-hidden bg-secondary min-h-[90vh] flex items-center"
    >
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-secondary via-secondary/95 to-primary/20" />

      <div className="container relative z-10 mx-auto max-w-4xl flex flex-col items-center justify-center text-center">
        <div className="flex flex-col items-center text-center max-w-3xl">
          <Badge className="mb-8 rounded-full px-5 py-2 bg-primary/20 text-blue-100 border-primary/30 hover:bg-primary/30 transition-colors text-sm font-medium backdrop-blur-sm animate-fade-in-up">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" />
              Simples de instalar, Fácil de confiar
            </span>
          </Badge>

          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-8 leading-[1.1] animate-fade-in-up"
            style={{ animationDelay: '100ms' }}
          >
            PROTEJA SEU CARRO.
            <br />
            <span className="text-primary">TENHA CONTROLE NA PALMA DA MÃO.</span>
          </h1>

          <p
            className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed font-medium animate-fade-in-up max-w-2xl"
            style={{ animationDelay: '200ms' }}
          >
            Solução completa de rastreamento para carros de passeio com tecnologia avançada e
            monitoramento 24h.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 w-full justify-center animate-fade-in-up"
            style={{ animationDelay: '300ms' }}
          >
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto h-16 px-10 text-sm md:text-base font-bold shadow-2xl bg-[#25D366] hover:bg-[#1DA851] text-white gap-3 transition-transform hover:-translate-y-1 rounded-full"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-6 h-6" />
                FALE COM UM ESPECIALISTA E PROTEJA SEU CARRO AGORA!
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
