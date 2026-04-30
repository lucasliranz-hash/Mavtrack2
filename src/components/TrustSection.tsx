import { Car, Truck, Bike, Users } from 'lucide-react'

export function TrustSection() {
  const categories = [
    {
      title: 'Carros de Passeio',
      desc: 'Proteção para o seu dia a dia e segurança total para sua família. Ideal para uso particular e motoristas de aplicativo.',
      icon: Car,
    },
    {
      title: 'Motocicletas',
      desc: 'Rastreamento discreto, de baixo consumo de bateria e altamente preciso para evitar roubos e furtos na cidade.',
      icon: Bike,
    },
    {
      title: 'Caminhões e Utilitários',
      desc: 'Monitoramento contínuo para a segurança da sua carga e do motorista, garantindo que o trajeto seja seguido à risca.',
      icon: Truck,
    },
    {
      title: 'Gestão de Frotas',
      desc: 'Controle logístico avançado, relatórios detalhados e telemetria para empresas de todos os tamanhos.',
      icon: Users,
    },
  ]

  return (
    <section id="para-quem" className="w-full py-24 px-4 bg-white border-t border-gray-100">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#003B73]">
            Perfeito para o seu veículo
          </h2>
          <p className="text-lg text-gray-600">
            Nossa plataforma é versátil e foi desenhada para atender a diferentes perfis de uso com
            a máxima eficiência.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="flex items-start gap-5 p-8 rounded-2xl bg-white border border-gray-200 hover:border-[#003B73]/30 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-14 h-14 shrink-0 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-[#003B73] group-hover:bg-[#003B73] group-hover:text-white transition-colors">
                <cat.icon className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{cat.title}</h3>
                <p className="text-gray-600 leading-relaxed">{cat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
