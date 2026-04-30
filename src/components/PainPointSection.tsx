import { AlertTriangle } from 'lucide-react'

export function PainPointSection() {
  return (
    <section className="w-full py-16 md:py-24 px-4 bg-gray-50 border-b border-gray-100 flex justify-center text-center relative">
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="inline-flex items-center justify-center p-4 bg-amber-100 text-amber-600 rounded-full mb-6 shadow-sm">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#0B1F3A] leading-tight max-w-3xl mx-auto">
          Quem depende do veículo pra trabalhar não pode correr o risco de ficar sem ele nem por um
          dia.
        </h2>
      </div>
    </section>
  )
}
