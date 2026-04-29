import { Outlet } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { Menu, Hexagon, Twitter, Instagram, Linkedin, Send } from 'lucide-react'
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { useToast } from '@/hooks/use-toast'

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: 'Inscrição confirmada!',
      description: 'Obrigado por assinar nossa newsletter.',
    })
  }

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Funcionalidades', href: '#funcionalidades' },
    { name: 'Preços', href: '#precos' },
    { name: 'FAQ', href: '#faq' },
  ]

  return (
    <div className="flex min-h-screen flex-col font-sans selection:bg-primary/20">
      <header
        className={cn(
          'fixed top-0 z-50 w-full transition-all duration-300 border-b border-transparent',
          isScrolled
            ? 'bg-white/80 backdrop-blur-md border-gray-200 shadow-sm py-2'
            : 'bg-transparent py-4',
        )}
      >
        <div className="container mx-auto px-4 h-12 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-2">
            <img
              src="https://img.usecurling.com/i?q=map%20pin%20letter%20m&color=blue&shape=fill"
              alt="Mavtrack Logo"
              className="h-8 w-8 object-contain drop-shadow-sm"
            />
            <span className="font-bold text-xl tracking-tight text-secondary">Mavtrack</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" className="font-medium text-gray-700">
              Entrar
            </Button>
            <Button className="font-medium shadow-sm hover:scale-[0.98] transition-transform">
              Começar Agora
            </Button>
          </div>

          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-gray-700">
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
                  <Button variant="outline" className="w-full justify-center">
                    Entrar
                  </Button>
                  <Button className="w-full justify-center">Começar Agora</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-gray-50 border-t py-16 mt-auto">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img
                src="https://img.usecurling.com/i?q=map%20pin%20letter%20m&color=blue&shape=fill"
                alt="Mavtrack Logo"
                className="h-8 w-8 object-contain drop-shadow-sm"
              />
              <span className="font-bold text-xl tracking-tight text-secondary">Mavtrack</span>
            </div>
            <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
              Transformando a maneira como equipes modernas trabalham, colaboram e entregam
              resultados excepcionais todos os dias.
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
            <h4 className="font-semibold text-gray-900 mb-4">Produto</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li>
                <a href="#funcionalidades" className="hover:text-primary transition-colors">
                  Funcionalidades
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Integrações
                </a>
              </li>
              <li>
                <a href="#precos" className="hover:text-primary transition-colors">
                  Preços
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Changelog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Empresa</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Sobre nós
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Carreiras
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Fique por dentro</h4>
            <p className="text-sm text-gray-500 mb-4">
              Assine nossa newsletter para receber dicas e as últimas novidades.
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <Input
                type="email"
                placeholder="Seu melhor e-mail"
                required
                className="bg-white border-gray-200"
              />
              <Button type="submit" size="icon" className="shrink-0 shadow-sm">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="container mx-auto px-4 mt-16 pt-8 border-t border-gray-200 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} Mavtrack. Todos os direitos reservados.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-900 transition-colors">
              Privacidade
            </a>
            <a href="#" className="hover:text-gray-900 transition-colors">
              Termos de Serviço
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
