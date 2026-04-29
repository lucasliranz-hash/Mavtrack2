import { Outlet } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import {
  Menu,
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  ShieldCheck,
  Smartphone,
  Phone,
  Mail,
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Funcionalidades', href: '#funcionalidades' },
    { name: 'Para Quem É', href: '#para-quem' },
    { name: 'Planos', href: '#planos' },
  ]

  const whatsappUrl = 'https://wa.me/5515996134754'

  return (
    <div className="flex min-h-screen flex-col font-sans selection:bg-[#003B73]/20">
      <header
        className={cn(
          'fixed top-0 z-50 w-full transition-all duration-300 border-b',
          isScrolled
            ? 'bg-white shadow-md border-gray-200 py-3'
            : 'bg-[#003B73] border-transparent py-4',
        )}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-2 group">
            <div
              className={cn(
                'w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xl',
                isScrolled ? 'bg-[#003B73] text-white' : 'bg-white text-[#003B73]',
              )}
            >
              M
            </div>
            <span
              className={cn(
                'font-extrabold text-2xl tracking-tight transition-colors',
                isScrolled ? 'text-[#003B73]' : 'text-white',
              )}
            >
              Mavtrack
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  'text-sm font-semibold transition-colors hover:text-[#00A859]',
                  isScrolled ? 'text-gray-700' : 'text-gray-100',
                )}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button
              asChild
              className="font-bold shadow-md hover:scale-105 transition-transform bg-whatsapp hover:bg-whatsapp-hover text-white px-6 rounded-md"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Fale Conosco
              </a>
            </Button>
          </div>

          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                className={isScrolled ? 'text-gray-900' : 'text-white'}
              >
                <Menu className="h-7 w-7" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-white">
              <SheetTitle className="sr-only">Menu de Navegação</SheetTitle>
              <SheetDescription className="sr-only">
                Navegue pelas seções da página.
              </SheetDescription>
              <div className="flex flex-col gap-8 mt-10">
                <nav className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="text-lg font-bold text-gray-800 hover:text-[#003B73]"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
                <div className="pt-6 border-t border-gray-100">
                  <Button
                    asChild
                    className="w-full justify-center font-bold bg-whatsapp hover:bg-whatsapp-hover text-white h-12"
                  >
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      Fale Conosco
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1 w-full mt-0">
        <Outlet />
      </main>

      <footer className="bg-[#002B54] text-white pt-20 pb-10 border-t-4 border-[#00A859]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center font-bold text-xl text-[#002B54]">
                  M
                </div>
                <span className="font-extrabold text-2xl tracking-tight">Mavtrack</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed max-w-sm">
                Soluções avançadas em rastreamento veicular. Tecnologia, segurança e confiança para
                o seu patrimônio.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00A859] transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00A859] transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00A859] transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 border-b border-white/20 pb-2 inline-block">
                Navegação
              </h4>
              <ul className="space-y-4 text-sm text-gray-300 font-medium">
                <li>
                  <a href="#inicio" className="hover:text-white transition-colors">
                    Início
                  </a>
                </li>
                <li>
                  <a href="#funcionalidades" className="hover:text-white transition-colors">
                    Benefícios
                  </a>
                </li>
                <li>
                  <a href="#planos" className="hover:text-white transition-colors">
                    Planos e Preços
                  </a>
                </li>
                <li>
                  <a href="#para-quem" className="hover:text-white transition-colors">
                    Para Quem É
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 border-b border-white/20 pb-2 inline-block">
                Contato
              </h4>
              <ul className="space-y-4 text-sm text-gray-300">
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#00A859] shrink-0" />
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    (15) 99613-4754
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#00A859] shrink-0" />
                  <span>contato@mavtrack.com.br</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#00A859] shrink-0" />
                  <span>Sorocaba, SP - Brasil</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 border-b border-white/20 pb-2 inline-block">
                Certificações
              </h4>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 bg-[#001D38] p-3 rounded-lg border border-white/10">
                  <ShieldCheck className="w-6 h-6 text-[#00A859]" />
                  <div className="text-sm">
                    <p className="font-bold">Dados Protegidos</p>
                    <p className="text-xs text-gray-400">Segurança SSL 256 bits</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-[#001D38] p-3 rounded-lg border border-white/10">
                  <MapPin className="w-6 h-6 text-[#00A859]" />
                  <div className="text-sm">
                    <p className="font-bold">Cobertura Nacional</p>
                    <p className="text-xs text-gray-400">Sinal em todo o Brasil</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-[#001D38] p-3 rounded-lg border border-white/10">
                  <Smartphone className="w-6 h-6 text-[#00A859]" />
                  <div className="text-sm">
                    <p className="font-bold">Homologado</p>
                    <p className="text-xs text-gray-400">Equipamentos certificados</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400 text-center md:text-left">
            <p>© {new Date().getFullYear()} Mavtrack Rastreamento. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Política de Privacidade
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
