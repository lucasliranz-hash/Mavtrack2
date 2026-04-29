import { Car, Truck, Bike, Users } from 'lucide-react'

export function TrustSection() {
  const categories = [
    {
      title: 'Carros de Passeio',
      desc: 'Proteção para o seu dia a dia e segurança total para sua família.',
      img: 'https://img.usecurling.com/p/600/400?q=sedan%20car%20street',
      icon: Car,
    },
    {
      title: 'Motocicletas',
      desc: 'Rastreamento discreto e preciso para evitar roubos na cidade.',
      img: 'https://img.usecurling.com/p/600/400?q=motorcycle%20city',
      icon: Bike,
    },
    {
      title: 'Caminhões',
      desc: 'Monitoramento contínuo para segurança da carga e do motorista.',
      img: 'https://img.usecurling.com/p/600/400?q=truck%20highway',
      icon: Truck,
    },
    {
      title: 'Gestão de Frotas',
      desc: 'Controle logístico avançado para empresas de todos os tamanhos.',
      img: 'https://img.usecurling.com/p/600/400?q=fleet%20vans%20logistics',
      icon: Users,
    },
  ]

  return (
    <section id="para-quem" className="w-full py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#003B73]">
            Soluções para todos os tipos de veículos
          </h2>
          <p className="text-lg text-gray-600">
            Nossa plataforma é adaptável para diferentes perfis e necessidades.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-[#003B73]/20 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-[#003B73]/10 text-[#003B73] rounded-md">
                    <cat.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{cat.title}</h3>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{cat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
