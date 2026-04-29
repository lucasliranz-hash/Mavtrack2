import { HeroSection } from '@/components/HeroSection'
import { PersonaSection } from '@/components/PersonaSection'
import { FeaturesSection } from '@/components/FeaturesSection'
import { TrustSection } from '@/components/TrustSection'
import { PricingSection } from '@/components/PricingSection'
import { HowItWorksSection } from '@/components/HowItWorksSection'
import { FaqSection } from '@/components/FaqSection'
import { FinalCtaSection } from '@/components/FinalCtaSection'
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp'

export default function Index() {
  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-white">
      <HeroSection />
      <PersonaSection />
      <FeaturesSection />
      <TrustSection />
      <PricingSection />
      <HowItWorksSection />
      <FaqSection />
      <FinalCtaSection />
      <FloatingWhatsApp />
    </div>
  )
}
