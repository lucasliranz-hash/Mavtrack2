import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MapPin, Route, Gauge, BellRing, Lock, Smartphone } from 'lucide-react'

export function FeaturesSection() {
  return (
    <section id="funcionalidades" className="w-full py-24 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-secondary">
            Com a Mavtrack você tem controle total na palma da mão
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Mais do que rastreamento, entregamos uma plataforma completa para garantir a segurança e
            eficiência do seu veículo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: MapPin,
              title: 'Localização em tempo real',
              desc: 'Saiba exatamente onde o seu veículo está a qualquer momento com atualizações precisas.',
            },
            {
              icon: Route,
              title: 'Histórico de rotas',
              desc: 'Consulte os trajetos realizados, paradas e distâncias percorridas nos últimos dias.',
            },
            {
              icon: Gauge,
              title: 'Controle de velocidade',
              desc: 'Monitore se o veículo está trafegando dentro dos limites de velocidade estabelecidos.',
            },
            {
              icon: BellRing,
              title: 'Alertas de movimento',
              desc: 'Receba notificações no celular se o veículo for ligado ou se mover sem sua autorização.',
            },
            {
              icon: Lock,
              title: 'Opção de bloqueio do veículo',
              desc: 'Em caso de emergência ou roubo, envie um comando para bloquear o funcionamento do motor.',
            },
            {
              icon: Smartphone,
              title: 'Acesso via celular ou computador',
              desc: 'Gerencie seu veículo facilmente pelo nosso aplicativo intuitivo ou pela plataforma web.',
            },
          ].map((feature, i) => (
            <Card
              key={i}
              className="border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group bg-white overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="relative z-10 pb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                  <feature.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <CardTitle className="text-xl font-bold text-secondary">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
