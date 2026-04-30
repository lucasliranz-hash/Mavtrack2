import { MessageCircle, CalendarDays, Rocket } from 'lucide-react'

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="w-full py-24 px-4 bg-white border-b border-gray-100">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-[#0B1F3A]">
            Como funciona?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-[3.5rem] left-[16%] right-[16%] h-1 bg-gray-100 -z-10 rounded-full"></div>

          {[
            {
              step: '1',
              title: 'Clique no WhatsApp',
              icon: MessageCircle,
            },
            {
              step: '2',
              title: 'Agende a instalação',
              icon: CalendarDays,
            },
            {
              step: '3',
              title: 'Comece a usar no mesmo dia',
              icon: Rocket,
            },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center relative group">
              <div className="w-24 h-24 rounded-full bg-white border-4 border-[#1E6BFF]/20 shadow-sm flex items-center justify-center text-[#1E6BFF] mb-6 relative z-10 group-hover:border-[#1E6BFF] transition-colors duration-300">
                <item.icon className="w-10 h-10" />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#0B1F3A] text-white rounded-full flex items-center justify-center font-bold border-2 border-white">
                  {item.step}
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#0B1F3A] max-w-[200px]">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
