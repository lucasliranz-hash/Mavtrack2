import { Button } from '@/components/ui/button'
import { MessageCircle, ShieldCheck } from 'lucide-react'

export function HeroSection() {
  const whatsappUrl = 'https://wa.me/5515996134754'

  return (
    <section
      id="inicio"
      className="relative w-full pt-32 pb-20 md:pt-48 md:pb-32 px-4 overflow-hidden min-h-[85vh] flex items-center bg-gray-900"
    >
      <div
        className="absolute inset-0 z-0 opacity-40 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://img.usecurling.com/p/1920/1080?q=highway%20car%20driving%20professional')",
        }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#003B73]/90 to-[#003B73]/50" />

      <div className="container relative z-20 mx-auto max-w-5xl flex flex-col items-start justify-center text-left">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white mb-6 backdrop-blur-sm animate-fade-in-up">
          <ShieldCheck className="w-5 h-5 text-accent" />
          <span className="text-sm font-semibold tracking-wide uppercase">
            Simples de instalar, Fácil de confiar
          </span>
        </div>

        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight animate-fade-in-up"
          style={{ animationDelay: '100ms' }}
        >
          Proteção em Tempo Real para o seu Veículo.
        </h1>

        <p
          className="text-lg md:text-2xl text-gray-200 mb-10 leading-relaxed max-w-2xl animate-fade-in-up"
          style={{ animationDelay: '200ms' }}
        >
          Tenha o controle total na palma da sua mão com a tecnologia mais avançada de rastreamento
          veicular do mercado. Segurança para você e seu patrimônio.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-fade-in-up"
          style={{ animationDelay: '300ms' }}
        >
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto h-16 px-8 text-base font-bold shadow-lg bg-whatsapp hover:bg-whatsapp-hover text-white gap-3 transition-transform hover:-translate-y-1 rounded-md"
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-6 h-6" />
              SOLICITAR COTAÇÃO PELO WHATSAPP
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
