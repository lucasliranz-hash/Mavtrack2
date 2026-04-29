import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart3, Zap, Shield, Smartphone, Globe, Layers } from 'lucide-react'

export function FeaturesSection() {
  return (
    <>
      <section id="funcionalidades" className="w-full py-24 px-4 bg-gray-50/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Tudo que você precisa em um só lugar
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed">
              Substitua dezenas de ferramentas fragmentadas por uma plataforma unificada e poderosa,
              pensada para escalar seu negócio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: BarChart3,
                title: 'Análise Avançada',
                desc: 'Visualize métricas em tempo real com dashboards personalizáveis e relatórios automatizados de alta precisão.',
              },
              {
                icon: Zap,
                title: 'Automações Inteligentes',
                desc: 'Crie fluxos de trabalho que economizam horas de trabalho manual com o poder da nossa nova IA generativa.',
              },
              {
                icon: Shield,
                title: 'Segurança Empresarial',
                desc: 'Seus dados totalmente protegidos com criptografia ponta a ponta e total conformidade com a LGPD e GDPR.',
              },
              {
                icon: Smartphone,
                title: 'Experiência Mobile',
                desc: 'Acesse e gerencie seus projetos de qualquer lugar com nossos aplicativos nativos para iOS e Android.',
              },
              {
                icon: Globe,
                title: 'Colaboração Global',
                desc: 'Trabalhe em perfeita sincronia com sua equipe distribuída, sem atrasos, limites geográficos ou ruídos.',
              },
              {
                icon: Layers,
                title: 'Integrações Nativas',
                desc: 'Conecte-se facilmente com mais de 100 ferramentas que você já usa no seu dia a dia profissional.',
              },
            ].map((feature, i) => (
              <Card
                key={i}
                className="border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 group bg-white overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-24 px-4 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Como funciona</h2>
            <p className="text-lg text-gray-500">
              Três passos simples para transformar sua operação de vez.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-[4.5rem] left-[16%] right-[16%] h-0.5 bg-gray-100 -z-10"></div>

            {[
              {
                step: '01',
                title: 'Crie sua conta',
                desc: 'Cadastro rápido em menos de 2 minutos. Sem necessidade de cartão de crédito para iniciar o teste.',
              },
              {
                step: '02',
                title: 'Conecte seus dados',
                desc: 'Integre suas ferramentas atuais com apenas um clique e importe seu histórico perfeitamente.',
              },
              {
                step: '03',
                title: 'Automatize e cresça',
                desc: 'Deixe a plataforma trabalhar por você enquanto sua equipe foca no que realmente importa.',
              },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center relative group">
                <div className="w-20 h-20 rounded-2xl bg-white border-2 border-gray-100 shadow-sm flex items-center justify-center text-xl font-bold text-gray-400 mb-6 relative z-10 group-hover:border-primary group-hover:text-primary transition-colors duration-300">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h3>
                <p className="text-gray-500 px-4 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
