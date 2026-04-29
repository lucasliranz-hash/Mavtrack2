import { HeroSection } from '@/components/HeroSection'
import { FeaturesSection } from '@/components/FeaturesSection'
import { TrustSection } from '@/components/TrustSection'
import { PricingSection } from '@/components/PricingSection'
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp'

export default function Index() {
  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-gray-50">
      <HeroSection />
      <FeaturesSection />
      <TrustSection />
      <PricingSection />
      <FloatingWhatsApp />
    </div>
  )
}
