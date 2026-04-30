import { MapPin, Route, Bell, Gauge, LockKeyhole } from 'lucide-react'

export function FeaturesSection() {
  const features = [
    {
      icon: MapPin,
      title: 'Acompanhe em tempo real',
    },
    {
      icon: Route,
      title: 'Veja todo o histórico de rotas',
    },
    {
      icon: Bell,
      title: 'Receba alertas de movimentação',
    },
    {
      icon: Gauge,
      title: 'Controle velocidade',
    },
    {
      icon: LockKeyhole,
      title: 'Opção de bloqueio do veículo',
    },
  ]

  return (
    <section id="beneficios" className="w-full py-24 px-4 bg-white border-b border-gray-100">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-[#0B1F3A]">
            Tudo o que você precisa na palma da mão
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {features.map((feature, i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:border-[#1E6BFF] hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[#1E6BFF]/10 flex items-center justify-center text-[#1E6BFF] shrink-0">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1F3A]">{feature.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
