import { Star } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

export function TrustSection() {
  const testimonials = [
    {
      name: 'Carlos S.',
      role: 'Motorista de Aplicativo',
      image: 'https://img.usecurling.com/ppl/medium?gender=male&seed=12',
      text: 'Trabalho na rua o dia todo e a insegurança era grande. Desde que instalei o rastreador, dirijo muito mais tranquilo sabendo que posso bloquear o carro pelo celular em qualquer emergência.',
    },
    {
      name: 'Ana T.',
      role: 'Entregadora Autônoma',
      image: 'https://img.usecurling.com/ppl/medium?gender=female&seed=45',
      text: 'A instalação foi super rápida e o aplicativo é muito fácil de usar. Já precisei consultar o histórico de rotas para comprovar uma entrega e funcionou perfeitamente. Recomendo!',
    },
    {
      name: 'Roberto M.',
      role: 'Dono de Frota',
      image: 'https://img.usecurling.com/ppl/medium?gender=male&seed=33',
      text: 'Controlar as 3 vans da minha empresa ficou muito mais fácil. Consigo ver onde cada motorista está e se estão respeitando os limites de velocidade. O custo-benefício é excelente.',
    },
  ]

  return (
    <section className="w-full py-24 px-4 bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-secondary">
            Quem roda com a gente, aprova e recomenda
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Junte-se a centenas de motoristas profissionais que já protegem seus veículos com a
            Mavtrack.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <Card
              key={i}
              className="bg-white border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-6 text-yellow-400">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-8 italic leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={`Foto de ${testimonial.name}`}
                    className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                  />
                  <div>
                    <h4 className="font-bold text-secondary">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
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
