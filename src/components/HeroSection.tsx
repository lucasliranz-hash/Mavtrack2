import { Button } from '@/components/ui/button'
import { MessageCircle, ShieldCheck } from 'lucide-react'

export function HeroSection() {
  const whatsappUrl = 'https://wa.me/5515996134754'

  return (
    <section
      id="inicio"
      className="relative w-full pt-32 pb-20 md:pt-40 md:pb-32 px-4 bg-[#003B73] overflow-hidden min-h-[85vh] flex items-center"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-400/10 via-[#003B73] to-[#003B73] pointer-events-none" />

      <div className="container relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white mb-6 backdrop-blur-sm animate-fade-in-up">
              <ShieldCheck className="w-5 h-5 text-[#00A859]" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide uppercase">
                Simples de instalar, Fácil de confiar
              </span>
            </div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight animate-fade-in-up"
              style={{ animationDelay: '100ms' }}
            >
              Proteção em Tempo Real para o seu Veículo.
            </h1>

            <p
              className="text-lg md:text-xl text-blue-100 mb-10 leading-relaxed max-w-2xl animate-fade-in-up"
              style={{ animationDelay: '200ms' }}
            >
              Tenha o controle total na palma da sua mão com a tecnologia mais avançada de
              rastreamento veicular do mercado. Segurança para você e seu patrimônio.
            </p>

            <div
              className="w-full sm:w-auto animate-fade-in-up"
              style={{ animationDelay: '300ms' }}
            >
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto h-16 px-8 text-base font-bold shadow-xl bg-[#25D366] hover:bg-[#1DA851] text-white gap-3 transition-all hover:-translate-y-1 rounded-xl"
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-6 h-6 shrink-0" />
                  SOLICITAR COTAÇÃO AGORA
                </a>
              </Button>
            </div>
          </div>

          <div
            className="flex-1 w-full max-w-md lg:max-w-none flex justify-center lg:justify-end animate-fade-in-up relative mt-8 lg:mt-0"
            style={{ animationDelay: '400ms' }}
          >
            <div className="absolute inset-0 bg-[#00A859]/20 blur-3xl rounded-full transform scale-150" />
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
