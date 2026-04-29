import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Check } from 'lucide-react'
import { useState } from 'react'

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(true)

  return (
    <section id="precos" className="w-full py-24 px-4 bg-white">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Planos simples e transparentes
          </h2>
          <p className="text-lg text-gray-500 mb-8">
            Escolha o plano ideal para o tamanho da sua operação atual.
          </p>

          <div className="flex items-center justify-center gap-4 bg-gray-50 w-fit mx-auto p-2 rounded-full border border-gray-100">
            <Label
              htmlFor="billing-toggle"
              className={`text-sm cursor-pointer px-4 py-2 rounded-full transition-colors ${!isAnnual ? 'bg-white shadow-sm font-semibold text-gray-900' : 'text-gray-500'}`}
            >
              Mensal
            </Label>
            <Switch
              id="billing-toggle"
              checked={isAnnual}
              onCheckedChange={setIsAnnual}
              className="data-[state=checked]:bg-primary"
            />
            <Label
              htmlFor="billing-toggle"
              className={`text-sm cursor-pointer flex items-center px-4 py-2 rounded-full transition-colors ${isAnnual ? 'bg-white shadow-sm font-semibold text-gray-900' : 'text-gray-500'}`}
            >
              Anual
              <span className="ml-2 text-[10px] bg-primary/10 text-primary font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                -20%
              </span>
            </Label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
          {/* Básico */}
          <Card className="flex flex-col border-gray-200 shadow-sm hover:shadow-md transition-shadow h-full justify-between bg-white">
            <CardHeader>
              <CardTitle className="text-2xl">Básico</CardTitle>
              <CardDescription className="text-sm mt-1">
                Para indivíduos e pequenos times.
              </CardDescription>
              <div className="mt-6 flex items-baseline text-4xl font-extrabold text-gray-900">
                R$ {isAnnual ? '49' : '59'}
                <span className="ml-1 text-base font-medium text-gray-500">/mês</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1 mt-4">
              <ul className="space-y-4">
                {[
                  'Até 3 usuários',
                  'Integrações básicas',
                  'Suporte por email',
                  'Relatórios mensais',
                ].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-600">
                    <Check className="w-5 h-5 text-primary shrink-0 bg-primary/10 p-1 rounded-full" />
                    <span className="font-medium">{feat}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="pt-6">
              <Button
                variant="outline"
                className="w-full h-12 border-gray-300 font-semibold text-gray-700 hover:bg-gray-50"
              >
                Começar Grátis
              </Button>
            </CardFooter>
          </Card>

          {/* Pro */}
          <Card className="flex flex-col border-primary shadow-xl relative transform md:-translate-y-4 z-10 h-[105%] justify-between bg-white">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
              Mais Popular
            </div>
            <CardHeader className="bg-primary/5 rounded-t-xl pb-8 border-b border-primary/10">
              <CardTitle className="text-2xl text-primary">Pro</CardTitle>
              <CardDescription className="text-sm mt-1 text-gray-600">
                Para empresas em rápido crescimento.
              </CardDescription>
              <div className="mt-6 flex items-baseline text-4xl font-extrabold text-gray-900">
                R$ {isAnnual ? '149' : '189'}
                <span className="ml-1 text-base font-medium text-gray-500">/mês</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1 mt-6">
              <ul className="space-y-4">
                {[
                  'Até 15 usuários',
                  'Integrações premium',
                  'Suporte prioritário 24/7',
                  'Relatórios em tempo real',
                  'Automações avançadas de IA',
                ].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-800">
                    <Check className="w-5 h-5 text-primary shrink-0 bg-primary/10 p-1 rounded-full" />
                    <span className="font-semibold">{feat}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="pt-6">
              <Button className="w-full h-12 shadow-md font-semibold text-base">
                Assinar Plano Pro
              </Button>
            </CardFooter>
          </Card>

          {/* Enterprise */}
          <Card className="flex flex-col border-gray-200 shadow-sm hover:shadow-md transition-shadow h-full justify-between bg-white">
            <CardHeader>
              <CardTitle className="text-2xl">Enterprise</CardTitle>
              <CardDescription className="text-sm mt-1">
                Para grandes operações escaláveis.
              </CardDescription>
              <div className="mt-6 flex items-baseline text-4xl font-extrabold text-gray-900">
                R$ {isAnnual ? '499' : '599'}
                <span className="ml-1 text-base font-medium text-gray-500">/mês</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1 mt-4">
              <ul className="space-y-4">
                {[
                  'Usuários ilimitados',
                  'API Dedicada & Webhooks',
                  'Gerente de sucesso (CSM)',
                  'SLA garantido de 99.9%',
                  'Segurança avançada (SSO)',
                ].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-600">
                    <Check className="w-5 h-5 text-gray-400 shrink-0 bg-gray-100 p-1 rounded-full" />
                    <span className="font-medium">{feat}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="pt-6">
              <Button
                variant="outline"
                className="w-full h-12 border-gray-300 font-semibold text-gray-700 hover:bg-gray-50"
              >
                Falar com Vendas
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  )
}
