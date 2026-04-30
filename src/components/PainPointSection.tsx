import { AlertTriangle } from 'lucide-react'

export function PainPointSection() {
  return (
    <section className="w-full py-20 px-4 bg-gray-50 border-b border-gray-100">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 text-red-600 mb-8">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#0B1F3A] mb-6 leading-tight">
          Se você depende do seu veículo, não pode correr esse risco
        </h2>
        <p className="text-xl text-gray-700 leading-relaxed">
          Ficar sem o veículo significa parar de trabalhar e perder dinheiro. Hoje, com o aumento de
          roubos e furtos, ter controle não é mais opcional.
        </p>
      </div>
    </section>
  )
}
