import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { CheckCircle2, MessageCircle } from 'lucide-react'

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
    <section id="planos" className="w-full py-24 px-4 bg-[#003B73] relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://img.usecurling.com/p/1920/1080?q=technology%20network')] bg-cover bg-center" />

      <div className="container relative z-10 mx-auto max-w-5xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            Planos Transparentes, Sem Surpresas
          </h2>
          <p className="text-lg text-blue-200">
            A melhor relação custo-benefício do mercado para manter seu veículo protegido 24h.
          </p>
        </div>

        <Card className="flex flex-col md:flex-row shadow-2xl relative overflow-hidden bg-white max-w-4xl mx-auto rounded-2xl border-0">
          <div className="flex-1 p-8 md:p-12 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col justify-center">
            <div className="inline-block bg-blue-100 text-[#003B73] font-bold px-4 py-1.5 rounded-full text-sm w-max mb-6">
              PLANO SIMPLES
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-6">Proteção Completa</h3>

            <div className="space-y-4 mb-8">
              {benefits.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00A859] shrink-0" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full md:w-[400px] bg-gray-50 p-8 md:p-12 flex flex-col items-center justify-center text-center">
            <div className="w-full mb-8 space-y-6">
              <div>
                <span className="text-gray-500 font-semibold text-sm uppercase tracking-wider block mb-1">
                  Adesão / Instalação
                </span>
                <div className="text-4xl font-extrabold text-gray-900">
                  R$ 102<span className="text-xl text-gray-500 font-bold">,00</span>
                </div>
              </div>

              <div className="w-12 h-px bg-gray-300 mx-auto"></div>

              <div>
                <span className="text-gray-500 font-semibold text-sm uppercase tracking-wider block mb-1">
                  Mensalidade
                </span>
                <div className="text-5xl font-extrabold text-[#003B73]">
                  R$ 39<span className="text-2xl text-[#003B73]/80 font-bold">,90</span>
                </div>
              </div>
            </div>

            <div className="bg-[#00A859]/10 text-[#00A859] px-6 py-2 rounded-full font-bold text-sm mb-8 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              SEM FIDELIDADE
            </div>

            <Button
              asChild
              className="w-full h-14 text-base font-bold bg-whatsapp hover:bg-whatsapp-hover text-white transition-all hover:-translate-y-1 gap-2 rounded-lg shadow-md"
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
