import { Button } from '@/components/ui/button'

export function FinalCtaSection() {
  const whatsappUrl = 'https://wa.me/5515996134754'

  return (
    <section className="w-full py-24 px-4 bg-[#1E6BFF] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0B1F3A]/20 pointer-events-none"></div>

      <div className="container mx-auto max-w-4xl text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight text-white">
          Fale agora e proteja seu veículo hoje mesmo
        </h2>
        <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
          Fale agora e veja como é simples ter controle total do seu veículo
        </p>
        <div className="flex justify-center w-full">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto h-16 px-10 text-lg md:text-xl font-bold shadow-2xl hover:-translate-y-1 transition-all bg-[#25D366] text-white hover:bg-[#1DA851] rounded-full"
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              👉 Falar no WhatsApp agora
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
