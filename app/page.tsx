import { CapsuleRailHeader } from '@/components/layout/capsule-rail-header'
import { StackedUtilityFooter } from '@/components/layout/stacked-utility-footer'
import { HeroSection } from '@/components/home/hero-section'
import { ToolsGridSection } from '@/components/home/tools-grid-section'
import { HowItWorksSection } from '@/components/home/how-it-works-section'
import { SecuritySection } from '@/components/home/security-section'
import { PricingSection } from '@/components/home/pricing-section'
import { FAQSection } from '@/components/home/faq-section'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <CapsuleRailHeader />
      <main className="pt-32">
        <HeroSection />
        <ToolsGridSection />
        <HowItWorksSection />
        <SecuritySection />
        <PricingSection />
        <FAQSection />
      </main>
      <StackedUtilityFooter />
    </div>
  )
}
