import LandingSection from './components/sections/LandingSection'
import HowItWorksSection from './components/sections/HowItWorksSection'
import TryOnSection from './components/sections/TryOnSection'
import AIColorSection from './components/sections/AIColorSection'
import TestimonialsSection from './components/sections/TestimonialsSection'
import FooterSection from './components/sections/FooterSection'

export default function App() {
  return (
    <div className="main-wrapper">
      <LandingSection />
      <HowItWorksSection />
      <TryOnSection />
      <AIColorSection />
      <TestimonialsSection />
      <FooterSection />
    </div>
  )
}
