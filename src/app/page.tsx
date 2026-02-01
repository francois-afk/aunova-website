import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import FeaturesSection from '@/components/FeaturesSection'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Aunova - Simple, Modular EHR Software',
  description: 'Bespoke EHR software that fits your practice. Choose only the features you need.',
}

export default function Home() {
  return (
    <>
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </>
  )
}
