import { AlertTriangle, TrendingDown, EyeOff } from 'lucide-react'

export function ProblemSection() {
  const problems = [
    {
      icon: TrendingDown,
      title: 'Perda de renda',
      desc: 'Veículo parado ou roubado significa menos dinheiro no seu bolso no fim do mês.',
    },
    {
      icon: EyeOff,
      title: 'Falta de controle do veículo',
      desc: 'Não saber onde o veículo está, como está sendo usado ou se está na rota correta.',
    },
    {
      icon: AlertTriangle,
      title: 'Insegurança no dia a dia',
      desc: 'Trabalhar com medo de assaltos e imprevistos, sem ter como reagir rápido.',
    },
  ]

  return (
    <section className="w-full py-24 px-4 bg-gray-50 border-y border-gray-100">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-red-500/10 to-transparent rounded-2xl transform -rotate-3 scale-105 z-0" />
            <img
              src="https://img.usecurling.com/p/800/800?q=worried%20driver%20car%20breakdown%20stress&color=gray&dpr=2"
              alt="Riscos de segurança veicular e roubo"
              className="relative z-10 rounded-2xl shadow-xl w-full object-cover aspect-square md:aspect-[4/3] border border-gray-200"
            />
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6 leading-tight">
              Você depende do seu veículo para trabalhar?
            </h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Não coloque sua ferramenta de trabalho e sua principal fonte de renda em risco.
            </p>

            <div className="space-y-6">
              {problems.map((problem, i) => (
                <div
                  key={i}
                  className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
                >
                  <div className="shrink-0 w-12 h-12 bg-red-50 text-red-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <problem.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-secondary mb-2">{problem.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{problem.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
