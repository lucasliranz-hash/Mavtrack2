import { Button } from '@/components/ui/button'
import { ShieldCheck, Zap, Clock, ThumbsUp } from 'lucide-react'

export function HeroSection() {
  const whatsappUrl = 'https://wa.me/5515996134754'

  return (
    <section
      id="inicio"
      className="relative w-full pt-32 pb-20 md:pt-40 md:pb-32 px-4 bg-[#0B1F3A] overflow-hidden min-h-[85vh] flex items-center"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E6BFF]/20 via-[#0B1F3A] to-[#0B1F3A] pointer-events-none" />

      <div className="container relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.1] animate-fade-in-up">
              Não fique sem seu veículo: proteja e acompanhe em tempo real
            </h1>

            <p
              className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl animate-fade-in-up"
              style={{ animationDelay: '100ms' }}
            >
              Veja seu veículo pelo celular, receba alertas e tenha controle total onde estiver.
            </p>

            <div
              className="bg-[#1E6BFF]/10 border border-[#1E6BFF]/30 rounded-2xl p-6 mb-8 animate-fade-in-up w-full max-w-lg"
              style={{ animationDelay: '200ms' }}
            >
              <p className="text-xl md:text-2xl font-bold text-white mb-4">
                Adesão <span className="text-[#1E6BFF]">R$102,00</span> +{' '}
                <span className="text-[#1E6BFF]">R$35,00</span> por mês
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-medium text-gray-300 justify-center lg:justify-start">
                <span className="flex items-center gap-1">
                  <ThumbsUp className="w-4 h-4 text-[#1E6BFF]" /> Sem fidelidade
                </span>
                <span className="flex items-center gap-1">
                  <Zap className="w-4 h-4 text-[#1E6BFF]" /> Instalação rápida
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-[#1E6BFF]" /> Suporte direto
                </span>
              </div>
            </div>

            <div
              className="w-full sm:w-auto animate-fade-in-up"
              style={{ animationDelay: '300ms' }}
            >
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto h-16 px-8 text-base md:text-lg font-bold shadow-xl bg-[#25D366] hover:bg-[#1DA851] text-white transition-all hover:-translate-y-1 rounded-xl"
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  👉 Falar no WhatsApp agora
                </a>
              </Button>
            </div>
          </div>

          <div
            className="flex-1 w-full max-w-md lg:max-w-none flex justify-center lg:justify-end animate-fade-in-up relative mt-8 lg:mt-0"
            style={{ animationDelay: '400ms' }}
          >
            <div className="absolute inset-0 bg-[#1E6BFF]/20 blur-3xl rounded-full transform scale-150" />
            <img
              src="https://img.usecurling.com/p/600/1000?q=smartphone%20gps%20tracking%20map&color=blue"
              alt="Aplicativo de Rastreamento no Celular"
              className="relative z-10 w-full max-w-[260px] md:max-w-[320px] rounded-[2.5rem] border-[8px] border-gray-900 shadow-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
