import { Card, CardContent } from '@/components/ui/card'
import { MapPin, ShieldAlert, Smartphone, PowerOff, Route, Clock } from 'lucide-react'

export function FeaturesSection() {
  return (
    <section id="funcionalidades" className="w-full py-24 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-secondary leading-tight">
              Tecnologia de ponta para a sua <span className="text-primary">segurança</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              O rastreador Mavtrack oferece tudo que você precisa para proteger seu veículo e
              gerenciar suas rotas, através de um aplicativo intuitivo e em português.
            </p>
            <ul className="space-y-4">
              {[
                'Acesso simultâneo em múltiplos dispositivos',
                'Atualizações de posição a cada poucos segundos',
                'Cobertura nacional via rede móvel',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-2xl transform rotate-3 scale-105 z-0" />
            <img
              src="https://img.usecurling.com/p/800/600?q=person%20holding%20smartphone%20tracking%20interface&color=blue&dpr=2"
              alt="Pessoa usando o aplicativo Mavtrack"
              className="relative z-10 rounded-2xl shadow-xl w-full object-cover aspect-video md:aspect-[4/3] border border-gray-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: MapPin,
              title: 'Rastreamento em Tempo Real',
              desc: 'Acompanhe a exata localização do seu veículo no mapa 24 horas por dia, 7 dias por semana.',
            },
            {
              icon: PowerOff,
              title: 'Bloqueio Remoto',
              desc: 'Em caso de roubo ou furto, corte o funcionamento do motor do veículo com um clique no aplicativo.',
            },
            {
              icon: Smartphone,
              title: 'Aplicativo Exclusivo',
              desc: 'Plataforma leve, fácil de usar e disponível para Android e iOS, colocando o controle nas suas mãos.',
            },
            {
              icon: ShieldAlert,
              title: 'Alertas de Ignição',
              desc: 'Seja notificado imediatamente no celular caso o seu veículo seja ligado sem a sua permissão.',
            },
            {
              icon: Route,
              title: 'Histórico de Rotas',
              desc: 'Consulte os trajetos feitos pelo veículo, com ruas, horários e locais de parada dos últimos dias.',
            },
            {
              icon: Clock,
              title: 'Cerca Virtual',
              desc: 'Defina áreas de segurança no mapa. Se o veículo sair dessa área, você receberá um alerta na hora.',
            },
          ].map((feature, i) => (
            <Card
              key={i}
              className="border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:border-primary/30 group bg-white"
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-xl bg-gray-50 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <feature.icon className="w-7 h-7 text-secondary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
