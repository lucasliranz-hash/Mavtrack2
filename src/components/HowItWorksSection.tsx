import { MessageCircle, CalendarCheck, Smartphone } from 'lucide-react'

export function HowItWorksSection() {
  return (
    <section className="w-full py-24 px-4 bg-white">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-secondary">Como começar?</h2>
          <p className="text-lg text-gray-600">
            Três passos simples para ter o controle do seu veículo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-[4.5rem] left-[16%] right-[16%] h-0.5 bg-gray-100 -z-10"></div>

          {[
            {
              step: '01',
              title: 'Fala no WhatsApp',
              desc: 'Tire suas dúvidas e solicite a contratação direto com nossa equipe.',
              icon: MessageCircle,
            },
            {
              step: '02',
              title: 'Agenda instalação',
              desc: 'Marcamos o melhor dia e horário para instalar o rastreador no seu veículo.',
              icon: CalendarCheck,
            },
            {
              step: '03',
              title: 'Começa a usar pelo celular',
              desc: 'Tudo pronto! Você já pode monitorar e controlar seu veículo pelo app.',
              icon: Smartphone,
            },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center relative group">
              <div className="w-20 h-20 rounded-2xl bg-white border-2 border-gray-100 shadow-sm flex items-center justify-center text-secondary mb-6 relative z-10 group-hover:border-primary group-hover:text-primary transition-colors duration-300">
                <item.icon className="w-8 h-8" />
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold border-2 border-white shadow-sm">
                  {item.step}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-secondary">{item.title}</h3>
              <p className="text-gray-600 px-4 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
