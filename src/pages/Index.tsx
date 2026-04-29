import { HeroSection } from '@/components/HeroSection'
import { ProblemSection } from '@/components/ProblemSection'
import { FeaturesSection } from '@/components/FeaturesSection'
import { PricingSection } from '@/components/PricingSection'
import { HowItWorksSection } from '@/components/HowItWorksSection'
import { FaqSection } from '@/components/FaqSection'
import { FinalCtaSection } from '@/components/FinalCtaSection'
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp'

export default function Index() {
  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-white">
      <HeroSection />
      <ProblemSection />
      <FeaturesSection />
      <PricingSection />
      <HowItWorksSection />
      <FaqSection />
      <FinalCtaSection />
      <FloatingWhatsApp />
    </div>
  )
}
