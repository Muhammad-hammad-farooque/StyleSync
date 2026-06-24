import { User, Layers, Sparkles } from 'lucide-react'
import FadeIn from '../ui/FadeIn'

const steps = [
  {
    icon: User,
    title: 'Choose Your Tone',
    description:
      'Select your skin tone from our South Asian-calibrated palette — fair, wheatish, brown, or dark — with warm or cool undertone.',
  },
  {
    icon: Layers,
    title: 'Mix & Match',
    description:
      'Browse our catalog of men\'s and women\'s clothing — formal, casual, and traditional wear. Click to layer on your avatar instantly.',
  },
  {
    icon: Sparkles,
    title: 'Get AI Feedback',
    description:
      'Receive instant color combination ratings, outfit scores, and personalized suggestions based on your unique skin tone.',
  },
]

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-[#161616] px-6 md:px-10 py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto">
        <FadeIn y={20}>
          <p className="text-xs uppercase tracking-widest text-[#8A8580] text-center mb-4 font-sans">
            — The Process
          </p>
        </FadeIn>

        <FadeIn y={20} delay={0.1}>
          <h2 className="font-display font-bold gradient-heading text-center mb-16 sm:mb-20"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
            Three steps to your<br />perfect look.
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative">
          {steps.map((step, i) => (
            <FadeIn key={step.title} y={30} delay={i * 0.15}>
              <div className="glass-card p-8 h-full relative">
                <div className="font-display font-bold gradient-heading opacity-60 mb-4"
                     style={{ fontSize: 'clamp(3rem, 5vw, 4rem)' }}>
                  0{i + 1}
                </div>
                <step.icon size={28} className="text-[#C9A96E] mb-4" />
                <h3 className="font-sans font-medium text-[#F0EDE8] text-lg mb-3">{step.title}</h3>
                <p className="font-sans font-light text-[#8A8580] leading-relaxed text-sm">{step.description}</p>
              </div>
            </FadeIn>
          ))}

          {/* Desktop connector lines */}
          <div className="hidden sm:block absolute top-1/3 left-[18%] right-[18%] border-t border-dashed border-[#C9A96E]/20 pointer-events-none" />
        </div>
      </div>
    </section>
  )
}
