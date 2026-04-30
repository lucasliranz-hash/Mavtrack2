import { HeroSection } from '@/components/HeroSection'
import { FeaturesSection } from '@/components/FeaturesSection'
import { TrustSection } from '@/components/TrustSection'
import { HowItWorksSection } from '@/components/HowItWorksSection'
import { PricingSection } from '@/components/PricingSection'
import { FaqSection } from '@/components/FaqSection'
import { FinalCtaSection } from '@/components/FinalCtaSection'
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp'

export default function Index() {
  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-white">
      <HeroSection />
      <FeaturesSection />
      <TrustSection />
      <HowItWorksSection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
      <FloatingWhatsApp />
    </div>
  )
}
