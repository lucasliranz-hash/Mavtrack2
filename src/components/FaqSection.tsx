import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function FaqSection() {
  return (
    <>
      <section id="faq" className="w-full py-24 px-4 bg-gray-50/50 border-t border-gray-100">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Perguntas Frequentes
            </h2>
            <p className="text-lg text-gray-500">
              Tudo que você precisa saber sobre nosso produto e serviços.
            </p>
          </div>

          <Accordion
            type="single"
            collapsible
            className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-4 md:p-6"
          >
            <AccordionItem value="item-1" className="border-b border-gray-100 px-2">
              <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-primary py-5">
                Posso cancelar minha assinatura a qualquer momento?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 leading-relaxed text-base pb-5">
                Sim, a flexibilidade é garantida. Você pode cancelar sua assinatura quando desejar
                diretamente pelo painel, sem burocracias, multas ou taxas adicionais. O serviço
                continuará ativo até o término exato do período que já foi pago.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border-b border-gray-100 px-2">
              <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-primary py-5">
                Como funciona o período de teste grátis?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 leading-relaxed text-base pb-5">
                Você tem 14 dias para testar absolutamente todas as funcionalidades do plano Pro sem
                nenhum custo. Não exigimos cartão de crédito para iniciar o teste, assim você avalia
                o valor real antes de tomar qualquer decisão.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-b border-gray-100 px-2">
              <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-primary py-5">
                Quais formas de pagamento são aceitas pela plataforma?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 leading-relaxed text-base pb-5">
                Aceitamos todos os principais cartões de crédito globais (Visa, Mastercard, Amex),
                opções locais como PIX, e também boleto bancário (este último disponível apenas para
                contratação de planos anuais).
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border-b-0 px-2">
              <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-primary py-5">
                Vocês oferecem suporte ou treinamento para minha equipe?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 leading-relaxed text-base pb-5">
                Com certeza! Assinantes do plano Enterprise recebem integração guiada e treinamento
                dedicado. Para os demais planos, oferecemos suporte ágil via chat/email, além de uma
                vasta biblioteca de vídeos, tutoriais passo a passo e webinars semanais gratuitos.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <section className="w-full py-24 px-4 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-[600px] h-[600px] bg-black/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Pronto para começar sua transformação?
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Junte-se a mais de 10.000 empresas de sucesso que já revolucionaram seus resultados.
            Crie sua conta gratuita em menos de 2 minutos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="h-14 px-8 text-base font-bold shadow-xl hover:-translate-y-1 transition-all bg-white text-primary hover:bg-gray-50 w-full sm:w-auto"
            >
              Começar Agora Gratuitamente
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-base text-white border-white/30 hover:bg-white/10 hover:border-white bg-transparent gap-2 w-full sm:w-auto transition-all"
            >
              Falar com Consultor <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
