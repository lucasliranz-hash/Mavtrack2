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
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            Você depende do seu veículo para trabalhar?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Não coloque sua ferramenta de trabalho e sua principal fonte de renda em risco.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((problem, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
            >
              <div className="w-14 h-14 bg-red-50 text-red-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <problem.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">{problem.title}</h3>
              <p className="text-gray-600 leading-relaxed">{problem.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
