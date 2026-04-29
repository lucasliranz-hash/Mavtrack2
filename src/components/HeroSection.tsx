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
      <div className="absolute inset-0 z-0">
        <img
          src="https://img.usecurling.com/p/1600/900?q=blue%20sedan%20driving%20highway&dpr=2"
          alt="Monitoramento de veículo"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col items-start text-left max-w-2xl">
          <Badge className="mb-6 rounded-full px-4 py-1.5 bg-primary/20 text-blue-100 border-primary/30 hover:bg-primary/30 transition-colors text-sm font-medium backdrop-blur-sm animate-fade-in-up">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              Simples de instalar, Fácil de confiar
            </span>
          </Badge>

          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.1] animate-fade-in-up"
            style={{ animationDelay: '100ms' }}
          >
            PROTEJA SEU CARRO.
            <br />
            <span className="text-primary">TENHA CONTROLE NA PALMA DA MÃO.</span>
          </h1>

          <p
            className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed font-medium animate-fade-in-up"
            style={{ animationDelay: '200ms' }}
          >
            Solução completa de rastreamento para carros de passeio com tecnologia avançada e
            monitoramento 24h.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-fade-in-up"
            style={{ animationDelay: '300ms' }}
          >
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto h-16 px-8 text-sm md:text-base font-bold shadow-xl bg-[#25D366] hover:bg-[#1DA851] text-white gap-2 transition-transform hover:-translate-y-1 rounded-full"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-6 h-6" />
                FALE COM UM ESPECIALISTA E PROTEJA SEU CARRO AGORA!
              </a>
            </Button>
          </div>
        </div>

        <div
          className="hidden lg:block relative animate-fade-in-up"
          style={{ animationDelay: '400ms' }}
        >
          <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-3xl -z-10" />
          <img
            src="https://img.usecurling.com/p/800/1000?q=smartphone%20gps%20map%20real&dpr=2"
            alt="Aplicativo Mavtrack de rastreamento"
            className="rounded-2xl border border-white/10 shadow-2xl mx-auto w-[80%] object-cover hover:-translate-y-2 transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  )
}
