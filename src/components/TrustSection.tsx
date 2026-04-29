import { Card, CardContent } from '@/components/ui/card'

export function TrustSection() {
  const testimonials = [
    {
      name: 'Carlos S.',
      role: 'Motorista de App',
      text: 'Trabalho na rua o dia todo e a insegurança era grande. Desde que instalei o rastreador Mavtrack, dirijo muito mais tranquilo sabendo que posso bloquear o carro pelo celular.',
    },
    {
      name: 'Ana T.',
      role: 'Entregadora',
      text: 'A instalação foi super rápida e o aplicativo é muito fácil. Já precisei consultar o histórico de rotas para comprovar uma entrega e funcionou perfeitamente.',
    },
    {
      name: 'Roberto M.',
      role: 'Dono de Frota',
      text: 'Controlar as 3 vans da minha pequena empresa ficou muito mais simples. Consigo ver onde cada motorista está. O custo-benefício é excelente.',
    },
  ]

  const categories = [
    {
      title: 'Carros de Passeio e App',
      desc: 'Proteção essencial para o uso diário e segurança para motoristas de aplicativos.',
    },
    {
      title: 'Caminhões e Frotas',
      desc: 'Monitoramento em tempo real para controle logístico e proteção de cargas.',
    },
    {
      title: 'Motocicletas',
      desc: 'Rastreamento discreto e preciso para evitar roubos e furtos na cidade.',
    },
  ]

  return (
    <section className="w-full py-24 px-4 bg-secondary text-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Quem usa nossa tecnologia, trabalha com mais tranquilidade
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Nossa plataforma atende diferentes necessidades com a mesma eficiência. Sem complicação,
            apenas resultados reais de segurança.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {categories.map((cat, i) => (
            <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-xl font-bold text-primary mb-3">{cat.title}</h3>
              <p className="text-gray-300 leading-relaxed">{cat.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <Card
              key={i}
              className="bg-white/10 border-white/10 backdrop-blur-sm hover:bg-white/15 transition-colors"
            >
              <CardContent className="pt-8">
                <p className="text-gray-200 mb-8 italic leading-relaxed">"{testimonial.text}"</p>
                <div className="flex flex-col">
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
