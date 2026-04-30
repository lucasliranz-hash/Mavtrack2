import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Check, MessageCircle } from 'lucide-react'

export function PricingSection() {
  const whatsappUrl = 'https://wa.me/5515996134754'

  const benefits = [
    'Rastreamento em Tempo Real',
    'Aplicativo Android e iOS',
    'Bloqueio e Desbloqueio Remoto',
    'Alertas de Ignição e Movimento',
    'Cerca Virtual Inteligente',
    'Histórico de Rotas (30 dias)',
    'Suporte Técnico Humanizado',
  ]

  return (
    <section id="planos" className="w-full py-24 px-4 bg-white border-t border-gray-100">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#003B73]">
            Planos Transparentes, Sem Surpresas
          </h2>
          <p className="text-lg text-gray-600">
            A melhor relação custo-benefício do mercado para manter seu veículo protegido 24 horas
            por dia.
          </p>
        </div>

        <Card className="flex flex-col lg:flex-row shadow-2xl relative overflow-hidden bg-white max-w-4xl mx-auto rounded-3xl border border-gray-200">
          <div className="flex-1 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col justify-center bg-gray-50/50">
            <div className="inline-block bg-blue-100 text-[#003B73] font-bold px-4 py-2 rounded-full text-sm w-max mb-6">
              PLANO SIMPLES
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-6">Proteção Completa</h3>

            <ul className="space-y-4 mb-8">
              {benefits.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="bg-[#003B73]/10 p-1.5 rounded-full shrink-0">
                    <Check className="w-4 h-4 text-[#003B73]" />
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full lg:w-[400px] bg-[#003B73] p-8 md:p-12 flex flex-col items-center justify-center text-center">
            <div className="w-full mb-8 space-y-8">
              <div>
                <span className="text-blue-200 font-semibold text-sm uppercase tracking-wider block mb-2">
                  Adesão / Instalação
                </span>
                <div className="text-4xl font-extrabold text-white">
                  R$ 102<span className="text-xl text-blue-200 font-bold">,00</span>
                </div>
              </div>

              <div className="w-16 h-px bg-blue-400/30 mx-auto"></div>

              <div>
                <span className="text-blue-200 font-semibold text-sm uppercase tracking-wider block mb-2">
                  Mensalidade
                </span>
                <div className="text-5xl font-extrabold text-white">
                  R$ 39<span className="text-2xl text-blue-200 font-bold">,90</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 text-white px-6 py-2 rounded-full font-bold text-sm mb-8 flex items-center gap-2 border border-white/20">
              <Check className="w-4 h-4" />
              SEM FIDELIDADE
            </div>

            <Button
              asChild
              className="w-full h-14 text-base font-bold bg-[#25D366] hover:bg-[#1DA851] text-white transition-all hover:-translate-y-1 gap-2 rounded-xl shadow-lg"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5 shrink-0" />
                CONTRATAR AGORA
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  )
}
