import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Check } from 'lucide-react'

export function PricingSection() {
  const whatsappUrl = 'https://wa.me/5515996134754'

  const benefits = ['Sem contrato', 'Funciona em carros, vans e utilitários', 'Fácil de usar']

  return (
    <section id="planos" className="w-full py-24 px-4 bg-gray-50 border-b border-gray-100">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-[#0B1F3A]">
            Simples, acessível e sem complicação
          </h2>
        </div>

        <Card className="flex flex-col lg:flex-row shadow-xl relative overflow-hidden bg-white max-w-3xl mx-auto rounded-3xl border border-gray-200">
          <div className="flex-1 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-[#0B1F3A] mb-8">O que está incluso:</h3>

            <ul className="space-y-5 mb-8">
              {benefits.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="bg-[#1E6BFF]/10 p-1.5 rounded-full shrink-0">
                    <Check className="w-5 h-5 text-[#1E6BFF]" />
                  </div>
                  <span className="text-gray-700 font-medium text-lg">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-6 border-t border-gray-100">
              <p className="text-sm text-gray-500 font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#25D366]"></span>
                Usado por motoristas e transportadores no dia a dia
              </p>
            </div>
          </div>

          <div className="w-full lg:w-[350px] bg-[#0B1F3A] p-8 flex flex-col items-center justify-center text-center">
            <div className="w-full space-y-6">
              <div className="bg-[#1E6BFF]/20 text-blue-200 text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full inline-block mb-2">
                Mais barato que um dia parado
              </div>
              <div>
                <span className="text-blue-200 font-medium text-sm uppercase tracking-wider block mb-1">
                  Adesão
                </span>
                <div className="text-3xl font-extrabold text-white">R$ 102,00</div>
              </div>

              <div className="w-16 h-px bg-blue-500/30 mx-auto"></div>

              <div>
                <span className="text-blue-200 font-medium text-sm uppercase tracking-wider block mb-1">
                  Mensalidade
                </span>
                <div className="text-4xl font-extrabold text-[#1E6BFF]">R$ 35,00</div>
              </div>
            </div>

            <Button
              asChild
              className="w-full mt-10 h-14 text-base font-bold bg-[#25D366] hover:bg-[#1DA851] text-white transition-all hover:-translate-y-1 rounded-xl shadow-lg"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                👉 Falar no WhatsApp agora
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  )
}
