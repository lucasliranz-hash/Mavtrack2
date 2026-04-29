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
  Twitter,
  Instagram,
  Linkedin,
  Send,
  ShieldCheck,
  MapPin,
  Smartphone,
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
    { name: 'Para Você', href: '#para-voce' },
    { name: 'Funcionalidades', href: '#funcionalidades' },
    { name: 'Preços', href: '#precos' },
    { name: 'FAQ', href: '#faq' },
  ]

  return (
    <div className="flex min-h-screen flex-col font-sans selection:bg-primary/20">
      <header
        className={cn(
          'fixed top-0 z-50 w-full transition-all duration-300 border-b',
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-gray-200 shadow-sm py-2'
            : 'bg-secondary border-transparent py-4',
        )}
      >
        <div className="container mx-auto px-4 h-12 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-2">
            <img
              src="https://img.usecurling.com/i?q=map%20pin%20letter%20m&color=blue&shape=fill"
              alt="Mavtrack Logo"
              className={cn(
                'h-8 w-8 object-contain drop-shadow-sm transition-all',
                isScrolled ? '' : 'brightness-200',
              )}
            />
            <span
              className={cn(
                'font-bold text-xl tracking-tight transition-colors',
                isScrolled ? 'text-secondary' : 'text-white',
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
                  'text-sm font-semibold transition-colors hover:text-primary',
                  isScrolled ? 'text-gray-700' : 'text-gray-200',
                )}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button
              asChild
              className="font-bold shadow-sm hover:scale-[0.98] transition-transform bg-whatsapp hover:bg-whatsapp-hover text-white"
            >
              <a href="https://wa.me/5515996134754" target="_blank" rel="noopener noreferrer">
                Fale com um Especialista
              </a>
            </Button>
          </div>

          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                className={isScrolled ? 'text-gray-700' : 'text-white'}
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <SheetTitle className="sr-only">Menu de Navegação</SheetTitle>
              <SheetDescription className="sr-only">
                Acesse os links de navegação da página
              </SheetDescription>
              <div className="flex flex-col gap-6 mt-8">
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="text-lg font-medium text-gray-800 hover:text-primary"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
                <div className="flex flex-col gap-3 mt-4">
                  <Button
                    asChild
                    className="w-full justify-center font-bold bg-whatsapp hover:bg-whatsapp-hover text-white"
                  >
                    <a
                      href="https://wa.me/5515996134754"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full"
                    >
                      Fale com um Especialista
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-secondary text-gray-300 border-t border-secondary/80 py-16 mt-auto">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img
                src="https://img.usecurling.com/i?q=map%20pin%20letter%20m&color=blue&shape=fill"
                alt="Mavtrack Logo"
                className="h-8 w-8 object-contain drop-shadow-sm brightness-200"
              />
              <span className="font-bold text-xl tracking-tight text-white">Mavtrack</span>
            </div>
            <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
              Proteção e tecnologia para o seu veículo. Tranquilidade para você rodar com segurança
              todos os dias.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Navegação</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href="#inicio" className="hover:text-primary transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#para-voce" className="hover:text-primary transition-colors">
                  Para Quem É
                </a>
              </li>
              <li>
                <a href="#funcionalidades" className="hover:text-primary transition-colors">
                  Funcionalidades
                </a>
              </li>
              <li>
                <a href="#precos" className="hover:text-primary transition-colors">
                  Preços
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Contato</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a
                  href="https://wa.me/5515996134754"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-whatsapp transition-colors flex items-center gap-2 font-medium"
                >
                  (15) 99613-4754
                </a>
              </li>
              <li>
                <span>contato@mavtrack.com.br</span>
              </li>
              <li>
                <span>Sorocaba, SP</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Atendimento</h4>
            <p className="text-sm text-gray-400 mb-4">
              Tire suas dúvidas ou solicite a contratação direto pelo WhatsApp.
            </p>
            <Button
              asChild
              className="w-full bg-whatsapp hover:bg-whatsapp-hover text-white font-bold shadow-sm gap-2"
            >
              <a href="https://wa.me/5515996134754" target="_blank" rel="noopener noreferrer">
                <Send className="h-4 w-4" />
                Falar com Consultor
              </a>
            </Button>
          </div>
        </div>

        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-sm text-gray-400">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 text-white font-medium">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <ShieldCheck className="w-5 h-5" />
              </div>
              SEUS DADOS PROTEGIDOS
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3 text-white font-medium">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <MapPin className="w-5 h-5" />
              </div>
              COBERTURA NACIONAL
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3 text-white font-medium">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <Smartphone className="w-5 h-5" />
              </div>
              TECNOLOGIA AVANÇADA
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-8">
            <p>© {new Date().getFullYear()} Mavtrack. Todos os direitos reservados.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">
                Políticas de Privacidade
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
