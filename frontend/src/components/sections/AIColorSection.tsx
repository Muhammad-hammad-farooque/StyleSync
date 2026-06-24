import { Eye, Palette, Star } from 'lucide-react'
import FadeIn from '../ui/FadeIn'

const features = [
  {
    icon: Eye,
    title: 'Undertone Analysis',
    description:
      'Detects warm, cool, and neutral undertones to find colors that truly complement — not just match.',
  },
  {
    icon: Palette,
    title: 'Color Harmony Engine',
    description:
      'Applies classical color theory — complementary, analogous, and triadic — specifically calibrated for fabric colors.',
  },
  {
    icon: Star,
    title: 'Cultural Fashion Context',
    description:
      'Understands traditional South Asian fashion, dupatta pairings, and bridal color conventions.',
  },
]

const skinCircles = [
  { color: '#F5DEB3', label: 'Fair' },
  { color: '#D4A574', label: 'Wheatish' },
  { color: '#8B5E3C', label: 'Brown' },
  { color: '#4A2C17', label: 'Dark' },
]

const colorRows = [
  { hex: '#C9A96E', name: 'Gold', badge: 'Perfect', badgeStyle: 'bg-green-500/15 border-green-500/30 text-green-400' },
  { hex: '#556B2F', name: 'Olive', badge: 'Perfect', badgeStyle: 'bg-green-500/15 border-green-500/30 text-green-400' },
  { hex: '#800020', name: 'Burgundy', badge: 'Good', badgeStyle: 'bg-[#C9A96E]/15 border-[#C9A96E]/30 text-[#C9A96E]' },
]

export default function AIColorSection() {
  return (
    <section id="about" className="bg-[#161616] px-6 md:px-10 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <FadeIn y={20}>
          <p className="text-xs uppercase tracking-widest text-[#8A8580] text-center mb-4 font-sans">— The Intelligence</p>
          <h2 className="font-display font-bold gradient-heading text-center"
               style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>
            Behind the Magic
          </h2>
          <p className="font-sans font-light text-[#8A8580] text-center max-w-2xl mx-auto mt-4 leading-relaxed"
             style={{ fontSize: 'clamp(0.9rem, 1.4vw, 1.1rem)' }}>
            Our AI understands South Asian skin tones the way no other tool does — analyzing undertones,
            color harmony, and cultural fashion context.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mt-16">
          {/* Left Column */}
          <FadeIn x={-80} delay={0.1}>
            <div className="flex items-center mb-6">
              {skinCircles.map((s, i) => (
                <div
                  key={s.label}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#C9A96E]/30 shadow-lg ${i > 0 ? '-ml-4' : ''}`}
                  style={{ backgroundColor: s.color, zIndex: 4 - i }}
                  title={s.label}
                />
              ))}
            </div>
            <p className="font-sans text-sm text-[#8A8580] mb-8">4 South Asian skin tones supported</p>

            {/* Compatibility Card */}
            <div className="glass-card p-6">
              <h3 className="font-sans text-sm font-medium text-[#F0EDE8] mb-4">Color Compatibility</h3>
              <div className="space-y-3">
                {colorRows.map((row) => (
                  <div key={row.name} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: row.hex }} />
                    <span className="font-sans text-xs text-[#F0EDE8] flex-1">{row.name}</span>
                    <span className={`text-xs rounded-full px-2 py-0.5 border font-sans ${row.badgeStyle}`}>
                      {row.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right Column */}
          <FadeIn x={80} delay={0.3} className="space-y-4">
            {features.map((f) => (
              <div key={f.title} className="glass-card p-6">
                <f.icon size={20} className="text-[#C9A96E] mb-3" />
                <h3 className="font-sans font-medium text-[#F0EDE8] mb-2">{f.title}</h3>
                <p className="font-sans font-light text-[#8A8580] text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
