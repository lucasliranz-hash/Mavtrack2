import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export function FaqSection() {
  return (
    <section id="faq" className="w-full py-24 px-4 bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#003B73]">
            Perguntas Frequentes
          </h2>
          <p className="text-lg text-gray-600">
            Tire suas principais dúvidas sobre o nosso serviço.
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-4 md:p-6"
        >
          <AccordionItem value="item-1" className="border-b border-gray-100 px-2">
            <AccordionTrigger className="text-left font-bold text-[#003B73] hover:text-[#002B54] py-5">
              Precisa de contrato?
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 leading-relaxed text-base pb-5">
              Não, sem fidelidade. Você pode utilizar nossos serviços pelo tempo que desejar sem se
              preocupar com multas de cancelamento ou contratos de longo prazo.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="border-b border-gray-100 px-2">
            <AccordionTrigger className="text-left font-bold text-[#003B73] hover:text-[#002B54] py-5">
              Funciona no meu veículo?
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 leading-relaxed text-base pb-5">
              Sim, o nosso rastreador é compatível com carros, motos, vans e utilitários. A
              instalação é feita de forma segura para não interferir na elétrica original do seu
              veículo.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3" className="border-b-0 px-2">
            <AccordionTrigger className="text-left font-bold text-[#003B73] hover:text-[#002B54] py-5">
              É difícil usar?
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 leading-relaxed text-base pb-5">
              Não, é simples e intuitivo. Nosso aplicativo foi desenvolvido pensando na facilidade
              de uso, permitindo que você visualize a localização e envie comandos com poucos toques
              na tela do seu celular.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}
