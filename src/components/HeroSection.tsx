import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MessageCircle } from 'lucide-react'

export function HeroSection() {
  const whatsappNumber = '5511999999999'
  const whatsappMsg = encodeURIComponent(
    'Olá! Gostaria de saber mais sobre o rastreamento da Mavtrack.',
  )
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`

  return (
    <section className="w-full pt-32 pb-20 md:pt-40 md:pb-32 px-4 flex flex-col items-center text-center bg-secondary relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-full bg-gradient-to-b from-secondary to-secondary/90 z-0" />

      <div className="relative z-10 flex flex-col items-center max-w-5xl mx-auto">
        <div className="mb-6 animate-fade-in-up">
          <img
            src="https://img.usecurling.com/i?q=map%20pin%20letter%20m&color=blue&shape=fill"
            alt="Mavtrack Logo"
            className="h-16 w-16 mx-auto mb-4 drop-shadow-lg"
          />
        </div>

        <Badge
          className="mb-8 rounded-full px-5 py-2 bg-white/10 text-white border-white/20 hover:bg-white/20 transition-colors cursor-pointer text-sm font-semibold tracking-wide shadow-sm animate-fade-in-up"
          style={{ animationDelay: '100ms' }}
        >
          <span className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            Adesão R$102,00 + mensalidade de R$35,00
          </span>
        </Badge>

        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight max-w-4xl animate-fade-in-up"
          style={{ animationDelay: '200ms' }}
        >
          Proteja seu veículo e <span className="text-primary">não fique na mão</span>
        </h1>

        <p
          className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed font-medium animate-fade-in-up"
          style={{ animationDelay: '300ms' }}
        >
          Rastreamento veicular 24h direto no seu celular, com instalação rápida e sem burocracia.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-fade-in-up"
          style={{ animationDelay: '400ms' }}
        >
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
            <Button
              size="lg"
              className="h-14 px-8 text-lg font-bold shadow-lg bg-whatsapp hover:bg-whatsapp-hover text-white w-full gap-2 transition-transform hover:-translate-y-1"
            >
              <MessageCircle className="w-5 h-5" />
              Fale agora no WhatsApp
            </Button>
          </a>
        </div>

        <div
          className="mt-16 w-full max-w-5xl mx-auto rounded-xl shadow-2xl relative animate-fade-in-up"
          style={{ animationDelay: '500ms' }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-secondary to-transparent z-10 bottom-0 h-1/3 pointer-events-none rounded-xl" />
          <img
            src="https://img.usecurling.com/p/1200/700?q=driver%20in%20modern%20car%20using%20smartphone%20gps&color=blue&dpr=2"
            alt="Aplicativo de Rastreamento Mavtrack no Celular e Veículo"
            className="rounded-xl w-full object-cover border border-white/10 aspect-video md:aspect-[21/9]"
          />
        </div>
      </div>
    </section>
  )
}
