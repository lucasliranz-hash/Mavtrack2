import { MessageCircle } from 'lucide-react'

export function FloatingWhatsApp() {
  const whatsappNumber = '5515996134754'
  const whatsappMsg = encodeURIComponent('Olá! Gostaria de proteger meu veículo com a Mavtrack.')
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-6 z-50 flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 hover:bg-[#1DA851] transition-all duration-300 animate-fade-in-up"
      style={{
        bottom: 'calc(1.5rem + env(safe-area-inset-bottom, 0px))',
        WebkitTapHighlightColor: 'transparent',
      }}
      aria-label="Falar conosco no WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
      <span className="absolute -top-1 -right-1 flex h-4 w-4">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
      </span>
    </a>
  )
}
