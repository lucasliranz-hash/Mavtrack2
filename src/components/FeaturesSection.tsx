import {
  MapPin,
  ShieldAlert,
  ShieldCheck,
  Route,
  Clock,
  Cloud,
  Wrench,
  Headphones,
} from 'lucide-react'

export function FeaturesSection() {
  return (
    <section id="funcionalidades" className="w-full py-24 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-secondary leading-tight">
            Mais Segurança. <span className="text-primary">Mais Tranquilidade.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {[
            {
              icon: MapPin,
              title: 'RASTREAMENTO EM TEMPO REAL',
              desc: 'Acompanhe seu veículo onde estiver, 24 horas por dia.',
            },
            {
              icon: ShieldAlert,
              title: 'ALERTAS INTELIGENTES',
              desc: 'Receba notificações de movimento, ignição ligada, excesso de velocidade e muito mais.',
            },
            {
              icon: ShieldCheck,
              title: 'MAIS SEGURANÇA',
              desc: 'Aumente as chances de recuperação em caso de roubo ou furto.',
            },
            {
              icon: Route,
              title: 'HISTÓRICO DE ROTAS',
              desc: 'Consulte deslocamentos, paradas e rotas percorridas.',
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="flex gap-6 items-start p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-14 h-14 shrink-0 rounded-full bg-white border border-gray-200 flex items-center justify-center text-primary shadow-sm">
                <feature.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-secondary mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-12 border-t border-gray-100">
          {[
            {
              icon: Clock,
              title: 'MONITORAMENTO 24H',
              desc: 'Equipe especializada pronta para agir.',
            },
            {
              icon: Cloud,
              title: 'PLATAFORMA COMPLETA',
              desc: 'Acesse pelo app ou web de onde estiver.',
            },
            {
              icon: Wrench,
              title: 'INSTALAÇÃO RÁPIDA',
              desc: 'Profissional e discreta em até 2 horas.*',
            },
            {
              icon: Headphones,
              title: 'SUPORTE PREMIUM',
              desc: 'Atendimento humanizado sempre que precisar.',
            },
          ].map((benefit, i) => (
            <div key={i} className="flex flex-col items-center text-center p-4">
              <benefit.icon className="w-10 h-10 text-primary mb-4" />
              <h4 className="font-bold text-secondary mb-2 text-base">{benefit.title}</h4>
              <p className="text-sm text-gray-500">{benefit.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 text-center mt-8">
          *Consulte disponibilidade na sua região.
        </p>
      </div>
    </section>
  )
}
