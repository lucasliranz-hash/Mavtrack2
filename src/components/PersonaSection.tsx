import { CarFront, Briefcase, ShieldCheck } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

export function PersonaSection() {
  const personas = [
    {
      icon: CarFront,
      title: 'Motoristas de App',
      desc: 'Trabalhe com Uber, 99 e outros com tranquilidade. Monitore seu veículo 24h e tenha a opção de bloqueio remoto em caso de emergência.',
      image: 'https://img.usecurling.com/p/600/400?q=uber%20driver%20in%20car&color=blue',
    },
    {
      icon: Briefcase,
      title: 'Autônomos e Entregadores',
      desc: 'Proteja sua principal ferramenta de trabalho. Acompanhe rotas, histórico de viagens e garanta a segurança da sua renda diária.',
      image: 'https://img.usecurling.com/p/600/400?q=delivery%20worker%20van&color=blue',
    },
    {
      icon: ShieldCheck,
      title: 'Uso Particular',
      desc: 'Mais segurança para sua família. Saiba exatamente onde seu carro está e receba alertas de movimentação suspeita direto no celular.',
      image: 'https://img.usecurling.com/p/600/400?q=family%20car%20safety&color=blue',
    },
  ]

  return (
    <section id="para-voce" className="w-full py-24 px-4 bg-gray-50 border-b border-gray-100">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-secondary">
            Feito para quem não pode parar
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Entendemos a sua necessidade. Nossa plataforma foi desenhada para oferecer segurança
            real para o seu dia a dia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {personas.map((persona, i) => (
            <Card
              key={i}
              className="overflow-hidden border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 group"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={persona.image}
                  alt={persona.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                  <persona.icon className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-bold">{persona.title}</h3>
                </div>
              </div>
              <CardContent className="pt-6">
                <p className="text-gray-600 leading-relaxed">{persona.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
