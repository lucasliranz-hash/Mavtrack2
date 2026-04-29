import { Card, CardContent } from '@/components/ui/card'

export function PersonaSection() {
  const personas = [
    {
      title: 'Motoristas de App',
      desc: 'Trabalhe com Uber, 99 e outros com tranquilidade. Monitore seu veículo 24h e tenha a opção de bloqueio remoto em caso de emergência.',
    },
    {
      title: 'Autônomos e Entregadores',
      desc: 'Proteja sua principal ferramenta de trabalho. Acompanhe rotas, histórico de viagens e garanta a segurança da sua renda diária.',
    },
    {
      title: 'Uso Particular',
      desc: 'Mais segurança para sua família. Saiba exatamente onde seu carro está e receba alertas de movimentação suspeita direto no celular.',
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
              className="border-gray-200 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-secondary mb-4">{persona.title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">{persona.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
