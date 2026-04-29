import { Star } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

export function TrustSection() {
  const testimonials = [
    {
      name: 'Carlos S.',
      role: 'Motorista de App',
      image: 'https://img.usecurling.com/ppl/medium?gender=male&seed=12',
      text: 'Trabalho na rua o dia todo e a insegurança era grande. Desde que instalei o rastreador Mavtrack, dirijo muito mais tranquilo sabendo que posso bloquear o carro pelo celular.',
    },
    {
      name: 'Ana T.',
      role: 'Entregadora',
      image: 'https://img.usecurling.com/ppl/medium?gender=female&seed=45',
      text: 'A instalação foi super rápida e o aplicativo é muito fácil. Já precisei consultar o histórico de rotas para comprovar uma entrega e funcionou perfeitamente.',
    },
    {
      name: 'Roberto M.',
      role: 'Dono de Frota',
      image: 'https://img.usecurling.com/ppl/medium?gender=male&seed=33',
      text: 'Controlar as 3 vans da minha pequena empresa ficou muito mais simples. Consigo ver onde cada motorista está. O custo-benefício é excelente.',
    },
  ]

  return (
    <section className="w-full py-24 px-4 bg-secondary text-white">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Quem usa nossa tecnologia, trabalha com mais tranquilidade
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              Centenas de motoristas e proprietários de veículos já confiam na Mavtrack para
              proteger seu patrimônio. Veja o que eles dizem.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://img.usecurling.com/p/400/400?q=real%20truck%20highway&dpr=2"
                alt="Caminhão"
                className="rounded-2xl object-cover w-full aspect-square shadow-lg"
              />
              <img
                src="https://img.usecurling.com/p/400/400?q=black%20gps%20tracker%20device&dpr=2"
                alt="Rastreador GPS Mavtrack"
                className="rounded-2xl object-cover w-full aspect-square shadow-lg"
              />
            </div>
            <div className="space-y-4 mt-8">
              <img
                src="https://img.usecurling.com/p/400/400?q=white%20cars%20street&dpr=2"
                alt="Carros"
                className="rounded-2xl object-cover w-full aspect-square shadow-lg"
              />
              <img
                src="https://img.usecurling.com/p/400/400?q=motorcycle%20parked&dpr=2"
                alt="Motocicleta"
                className="rounded-2xl object-cover w-full aspect-square shadow-lg"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <Card
              key={i}
              className="bg-white/10 border-white/10 backdrop-blur-sm hover:bg-white/15 transition-colors"
            >
              <CardContent className="pt-8">
                <div className="flex gap-1 mb-6 text-yellow-400">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-gray-200 mb-8 italic leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={`Foto de ${testimonial.name}`}
                    className="w-14 h-14 rounded-full object-cover border-2 border-primary"
                  />
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
