import { MapPin, Clock, Key, Focus, Smartphone, ShieldAlert } from 'lucide-react'

export function FeaturesSection() {
  const features = [
    {
      icon: MapPin,
      title: 'Cobertura Nacional',
      desc: 'Sinal contínuo e preciso em todo o território brasileiro, garantindo que seu veículo seja monitorado onde quer que esteja.',
    },
    {
      icon: Clock,
      title: 'Monitoramento 24h',
      desc: 'Central de operações ativa todos os dias do ano para dar suporte imediato em situações de emergência.',
    },
    {
      icon: Key,
      title: 'Alerta de Ignição',
      desc: 'Receba uma notificação no seu celular sempre que o motor do seu veículo for ligado ou desligado.',
    },
    {
      icon: Focus,
      title: 'Cerca Virtual',
      desc: 'Delimite áreas seguras no mapa e seja alertado instantaneamente se o veículo sair do perímetro.',
    },
    {
      icon: Smartphone,
      title: 'Aplicativo Exclusivo',
      desc: 'Controle tudo pelo celular: histórico de rotas, bloqueio remoto e localização em tempo real.',
    },
    {
      icon: ShieldAlert,
      title: 'Bloqueio Remoto',
      desc: 'Em caso de roubo ou furto, bloqueie o veículo em segundos através do nosso aplicativo.',
    },
  ]

  return (
    <section id="funcionalidades" className="w-full py-24 px-4 bg-white border-b border-gray-100">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#003B73]">
            Tecnologia de Ponta a Serviço da sua Segurança
          </h2>
          <p className="text-lg text-gray-600">
            Ferramentas profissionais projetadas para oferecer o máximo de controle e proteção.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="flex flex-col p-8 rounded-2xl bg-white border border-gray-100 hover:border-[#003B73]/20 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-[#003B73] mb-6 group-hover:bg-[#003B73] group-hover:text-white transition-colors">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
