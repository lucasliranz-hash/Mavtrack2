import { Button } from '@/components/ui/button'
import { MessageCircle } from 'lucide-react'

export function FinalCtaSection() {
  const whatsappNumber = '5515996134754'
  const whatsappMsg = encodeURIComponent('Olá! Quero proteger meu veículo agora com a Mavtrack.')
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`

  return (
    <section className="w-full py-24 px-4 bg-primary text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto max-w-4xl text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight text-white">
          Proteja seu veículo e sua ferramenta de trabalho
        </h2>
        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
          Rastreamento profissional, sem fidelidade e com instalação rápida. Fale com nossa equipe
          agora mesmo e rode com tranquilidade.
        </p>
        <div className="flex justify-center">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="h-14 px-10 text-lg font-bold shadow-xl hover:-translate-y-1 transition-all bg-whatsapp text-white hover:bg-whatsapp-hover w-full sm:w-auto gap-2"
            >
              <MessageCircle className="w-6 h-6" />
              Falar no WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
