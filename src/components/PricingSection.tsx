import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Check, MessageCircle } from 'lucide-react'

export function PricingSection() {
  const whatsappNumber = '5515996134754'
  const whatsappMsg = encodeURIComponent('Olá! Quero proteger meu veículo agora com a Mavtrack.')
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`

  return (
    <section id="precos" className="w-full py-24 px-4 bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-secondary">
            Proteção que cabe no seu bolso
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Condições transparentes para você trabalhar com tranquilidade.
          </p>
        </div>

        <Card className="flex flex-col md:flex-row border-primary shadow-2xl relative overflow-hidden bg-white max-w-3xl mx-auto">
          <div className="absolute top-0 left-0 w-2 h-full bg-primary" />

          <div className="flex-1 p-8 md:p-10 border-b md:border-b-0 md:border-r border-gray-100">
            <h3 className="text-2xl font-bold text-secondary mb-2">Plano Rastreador</h3>
            <p className="text-gray-500 mb-8">
              Ideal para motoristas de aplicativo, autônomos e uso particular.
            </p>

            <ul className="space-y-4">
              {[
                'Sem fidelidade',
                'Instalação rápida',
                'Suporte especializado',
                'Acesso ao aplicativo 24h',
                'Bloqueio remoto',
              ].map((feat, i) => (
                <li key={i} className="flex items-center gap-3 text-base text-gray-700">
                  <Check className="w-5 h-5 text-whatsapp shrink-0 bg-whatsapp/10 p-1 rounded-full" />
                  <span className="font-semibold">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-[0.8] p-8 md:p-10 bg-gray-50/50 flex flex-col justify-center items-center text-center">
            <div className="mb-2">
              <span className="text-gray-500 text-sm font-semibold uppercase tracking-wider">
                Adesão
              </span>
              <div className="text-2xl font-bold text-secondary">R$ 102,00</div>
            </div>

            <div className="my-4 text-gray-400 font-light">+</div>

            <div className="mb-8">
              <span className="text-gray-500 text-sm font-semibold uppercase tracking-wider">
                Mensalidade
              </span>
              <div className="flex items-baseline justify-center text-4xl font-extrabold text-primary">
                R$ 35<span className="text-lg text-primary/80 font-bold">,00</span>
                <span className="ml-1 text-base font-medium text-gray-500">/mês</span>
              </div>
            </div>

            <Button
              asChild
              className="w-full h-14 shadow-lg font-bold text-base bg-[#25D366] hover:bg-[#1DA851] text-white transition-all hover:-translate-y-1 gap-2"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5" />
                Quero proteger meu veículo agora
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  )
}
