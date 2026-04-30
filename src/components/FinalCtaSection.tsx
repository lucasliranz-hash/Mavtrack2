import { Button } from '@/components/ui/button'
import { MessageCircle, ShieldCheck } from 'lucide-react'

export function FinalCtaSection() {
  const whatsappUrl = 'https://wa.me/5515996134754'

  return (
    <section className="w-full py-24 px-4 bg-[#003B73] text-white relative overflow-hidden border-t border-white/10">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto max-w-4xl text-center relative z-10 border border-white/10 bg-[#002B54]/50 backdrop-blur-md rounded-3xl p-10 md:p-16 shadow-2xl">
        <div className="flex justify-center mb-6">
          <ShieldCheck className="w-16 h-16 text-[#00A859]" />
        </div>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight text-white uppercase">
          PROTEJA HOJE.
          <br className="md:hidden" />
          <span className="text-blue-300 md:ml-2">TENHA TRANQUILIDADE SEMPRE.</span>
        </h2>
        <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
          Fale com nossa equipe especializada e garanta a segurança do seu veículo e do seu
          patrimônio agora mesmo.
        </p>
        <div className="flex justify-center w-full">
          <Button
            asChild
            size="lg"
            className="w-full md:w-auto h-16 px-8 text-xs sm:text-sm md:text-lg font-bold shadow-xl hover:-translate-y-1 transition-all bg-[#25D366] text-white hover:bg-[#1DA851] gap-3 rounded-full"
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5 md:w-8 md:h-8 shrink-0" />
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
