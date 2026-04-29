import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Play } from 'lucide-react'

export function HeroSection() {
  return (
    <>
      <section
        id="inicio"
        className="w-full pt-32 pb-20 md:pt-48 md:pb-32 px-4 flex flex-col items-center text-center bg-gradient-to-b from-white to-gray-50/50 relative overflow-hidden"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10" />

        <Badge
          variant="secondary"
          className="mb-6 rounded-full px-4 py-1.5 border border-primary/20 bg-primary/10 text-primary hover:bg-primary/20 transition-colors cursor-pointer animate-fade-in-up"
          style={{ animationDelay: '0ms' }}
        >
          <span className="flex items-center gap-2 text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Novidade: Nexa AI Versão 2.0 liberada
          </span>
        </Badge>

        <h1
          className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl text-gray-900 mb-6 animate-fade-in-up"
          style={{ animationDelay: '100ms' }}
        >
          Transforme sua produtividade com{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-violet-500">
            inteligência
          </span>
        </h1>

        <p
          className="text-lg md:text-xl text-gray-500 max-w-2xl mb-10 animate-fade-in-up leading-relaxed"
          style={{ animationDelay: '200ms' }}
        >
          A plataforma definitiva que unifica suas ferramentas, automatiza tarefas repetitivas e
          impulsiona o crescimento do seu negócio em tempo recorde.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-fade-in-up"
          style={{ animationDelay: '300ms' }}
        >
          <Button
            size="lg"
            className="h-14 px-8 text-base shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-all"
          >
            Teste Grátis por 14 dias
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-14 px-8 text-base bg-white hover:bg-gray-50 gap-2 border-gray-200"
          >
            <Play className="w-4 h-4 fill-current text-gray-700" /> Ver Demonstração
          </Button>
        </div>

        <div className="mt-20 w-full max-w-5xl rounded-2xl border bg-white shadow-2xl p-2 md:p-3 animate-float relative z-10 mx-auto">
          <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent rounded-2xl pointer-events-none" />
          <img
            src="https://img.usecurling.com/p/1200/800?q=dashboard%20ui&color=gray"
            alt="Interface do Dashboard NexaSaaS"
            className="rounded-xl border border-gray-100/50 w-full object-cover shadow-inner"
          />
        </div>
      </section>

      <section className="w-full py-12 border-b border-gray-100 bg-white overflow-hidden">
        <p className="text-center text-xs font-semibold text-gray-400 mb-8 tracking-widest uppercase">
          Empresas inovadoras que confiam em nós
        </p>
        <div className="relative flex overflow-x-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="animate-marquee whitespace-nowrap flex items-center gap-16 px-8 min-w-max group-hover:[animation-play-state:paused]">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex gap-16 items-center">
                <img
                  src="https://img.usecurling.com/i?q=google&color=gray"
                  alt="Google"
                  className="h-7 opacity-40 hover:opacity-100 transition-opacity grayscale"
                />
                <img
                  src="https://img.usecurling.com/i?q=microsoft&color=gray"
                  alt="Microsoft"
                  className="h-7 opacity-40 hover:opacity-100 transition-opacity grayscale"
                />
                <img
                  src="https://img.usecurling.com/i?q=amazon&color=gray"
                  alt="Amazon"
                  className="h-7 opacity-40 hover:opacity-100 transition-opacity grayscale"
                />
                <img
                  src="https://img.usecurling.com/i?q=meta&color=gray"
                  alt="Meta"
                  className="h-7 opacity-40 hover:opacity-100 transition-opacity grayscale"
                />
                <img
                  src="https://img.usecurling.com/i?q=netflix&color=gray"
                  alt="Netflix"
                  className="h-7 opacity-40 hover:opacity-100 transition-opacity grayscale"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
