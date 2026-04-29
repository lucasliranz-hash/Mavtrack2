import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MessageCircle, ShieldCheck } from 'lucide-react'

export function HeroSection() {
  const whatsappNumber = '5515996134754'
  const whatsappMsg = encodeURIComponent(
    'Olá! Quero mais segurança para o meu veículo com a Mavtrack.',
  )
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`

  return (
    <section
      id="inicio"
      className="relative w-full pt-32 pb-20 md:pt-40 md:pb-32 px-4 overflow-hidden bg-secondary min-h-[90vh] flex items-center"
    >
      <div className="absolute inset-0 z-0">
        <img
          src="https://img.usecurling.com/p/1600/900?q=uber%20driver%20safe%20smiling%20car&color=blue&dpr=2"
          alt="Motorista seguro"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col items-start text-left max-w-2xl">
          <Badge className="mb-6 rounded-full px-4 py-1.5 bg-primary/20 text-blue-100 border-primary/30 hover:bg-primary/30 transition-colors text-sm font-medium backdrop-blur-sm animate-fade-in-up">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              Monitoramento 24h para o seu veículo
            </span>
          </Badge>

          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.1] animate-fade-in-up"
            style={{ animationDelay: '100ms' }}
          >
            Proteção e Controle Total <span className="text-primary">na Palma da Mão</span>
          </h1>

          <p
            className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed font-medium animate-fade-in-up"
            style={{ animationDelay: '200ms' }}
          >
            Seja você motorista de aplicativo, autônomo ou dono de veículo particular. Saiba onde
            seu carro está em tempo real, sem contratos e sem burocracia.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-fade-in-up"
            style={{ animationDelay: '300ms' }}
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                className="h-14 px-8 text-lg font-bold shadow-xl bg-whatsapp hover:bg-whatsapp-hover text-white w-full gap-2 transition-transform hover:-translate-y-1"
              >
                <MessageCircle className="w-6 h-6" />
                Proteger meu veículo agora
              </Button>
            </a>
          </div>

          <div
            className="mt-8 flex items-center gap-4 text-sm text-gray-400 animate-fade-in-up"
            style={{ animationDelay: '400ms' }}
          >
            <div className="flex -space-x-2">
              <img
                src="https://img.usecurling.com/ppl/thumbnail?gender=male&seed=1"
                className="w-8 h-8 rounded-full border-2 border-secondary"
                alt="User"
              />
              <img
                src="https://img.usecurling.com/ppl/thumbnail?gender=female&seed=2"
                className="w-8 h-8 rounded-full border-2 border-secondary"
                alt="User"
              />
              <img
                src="https://img.usecurling.com/ppl/thumbnail?gender=male&seed=3"
                className="w-8 h-8 rounded-full border-2 border-secondary"
                alt="User"
              />
            </div>
            <p>
              Mais de <span className="text-white font-semibold">1.000 veículos</span> já
              protegidos.
            </p>
          </div>
        </div>

        <div
          className="hidden lg:block relative animate-fade-in-up"
          style={{ animationDelay: '400ms' }}
        >
          <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-3xl -z-10" />
          <img
            src="https://img.usecurling.com/p/800/1000?q=smartphone%20showing%20tracking%20map%20app&color=blue&dpr=2"
            alt="Aplicativo Mavtrack"
            className="rounded-2xl border border-white/10 shadow-2xl mx-auto w-[80%] object-cover rotate-2 hover:rotate-0 transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  )
}
