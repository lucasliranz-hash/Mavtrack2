import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Check, MessageCircle } from 'lucide-react'

export function PricingSection() {
  const whatsappUrl = 'https://wa.me/5515996134754'

  return (
    <section
      id="precos"
      className="w-full py-24 px-4 bg-primary text-white border-t border-primary/90"
    >
      <div className="container mx-auto max-w-4xl">
        <Card className="flex flex-col shadow-2xl relative overflow-hidden bg-white max-w-3xl mx-auto rounded-3xl border-0 pb-12">
          <div className="bg-primary text-white text-center py-4 font-bold text-xl w-full">
            PLANO SIMPLES, PROTEÇÃO COMPLETA
          </div>
          <div className="flex flex-col md:flex-row w-full p-8 md:p-12 gap-8 md:gap-0">
            <div className="flex-1 border-b md:border-b-0 md:border-r border-gray-200 pb-8 md:pb-0 text-center flex flex-col justify-center">
              <span className="text-primary font-bold text-lg uppercase block mb-3 tracking-wider">
                ADESÃO
              </span>
              <div className="text-5xl font-extrabold text-secondary mb-2">
                R$ 102<span className="text-2xl">,00</span>
              </div>
              <div className="text-gray-500 font-medium">Pagamento único</div>
            </div>

            <div className="flex-1 text-center flex flex-col justify-center">
              <span className="text-primary font-bold text-lg uppercase block mb-3 tracking-wider">
                MENSALIDADE
              </span>
              <div className="text-5xl font-extrabold text-secondary mb-2">
                R$ 39<span className="text-2xl">,90</span>
              </div>
              <div className="text-gray-500 font-medium">por mês</div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 w-full bg-secondary text-white text-center py-3 font-semibold flex items-center justify-center gap-2 text-sm sm:text-base">
            <Check className="w-5 h-5 text-primary" />
            SEM FIDELIDADE • CANCELE QUANDO QUISER
          </div>
        </Card>

        <div className="mt-12 flex justify-center w-full">
          <Button
            asChild
            className="w-full md:w-auto h-16 px-8 text-sm md:text-lg font-bold bg-[#25D366] hover:bg-[#1DA851] text-white transition-all hover:-translate-y-1 gap-2 rounded-full shadow-xl"
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-6 h-6 shrink-0" />
              <span className="text-center">
                FALE COM UM ESPECIALISTA E PROTEJA SEU CARRO AGORA!
              </span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
