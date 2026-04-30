import { HeroSection } from '@/components/HeroSection'
import { PainPointSection } from '@/components/PainPointSection'
import { FeaturesSection } from '@/components/FeaturesSection'
import { PricingSection } from '@/components/PricingSection'
import { HowItWorksSection } from '@/components/HowItWorksSection'
import { FinalCtaSection } from '@/components/FinalCtaSection'
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp'

export default function Index() {
  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-white">
      <HeroSection />
      <PainPointSection />
      <FeaturesSection />
      <PricingSection />
      <HowItWorksSection />
      <FinalCtaSection />
      <FloatingWhatsApp />
    </div>
  )
}
