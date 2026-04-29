import { Card, CardHeader, CardFooter } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Star } from 'lucide-react'

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Ana Silva',
      role: 'Diretora de Operações',
      company: 'TechCorp',
      text: 'A plataforma economizou mais de 20 horas semanais da minha equipe. A interface é incrivelmente intuitiva e o suporte é verdadeiramente excepcional.',
      img: 'https://img.usecurling.com/ppl/thumbnail?gender=female&seed=1',
    },
    {
      name: 'Carlos Mendes',
      role: 'CEO',
      company: 'StartupX',
      text: 'Testamos várias soluções antes de encontrar essa. É a única que realmente entrega o que promete no quesito automação inteligente e escalabilidade.',
      img: 'https://img.usecurling.com/ppl/thumbnail?gender=male&seed=2',
    },
    {
      name: 'Marina Costa',
      role: 'Product Manager',
      company: 'InovaSoft',
      text: 'Os relatórios gerados pela plataforma mudaram completamente nossa forma de tomar decisões estratégicas. Recomendo de olhos fechados.',
      img: 'https://img.usecurling.com/ppl/thumbnail?gender=female&seed=3',
    },
  ]

  return (
    <section id="depoimentos" className="w-full py-24 px-4 bg-gray-50/50 border-t border-gray-100">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-gray-500">
            Milhares de profissionais já transformaram suas rotinas diárias.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <Card
              key={i}
              className="bg-white border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between h-full"
            >
              <CardHeader className="pb-6">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic flex-1 leading-relaxed text-base">
                  "{testimonial.text}"
                </p>
              </CardHeader>
              <CardFooter className="flex items-center gap-4 pt-4 border-t border-gray-50 bg-gray-50/30 rounded-b-xl">
                <Avatar className="h-10 w-10 border border-gray-200">
                  <AvatarImage src={testimonial.img} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-sm text-gray-900">{testimonial.name}</p>
                  <p className="text-xs text-gray-500">
                    {testimonial.role} na {testimonial.company}
                  </p>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
