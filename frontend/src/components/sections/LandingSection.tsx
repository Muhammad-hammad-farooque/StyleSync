import { ArrowDown, Share2 } from 'lucide-react'
import TryButton from '../ui/TryButton'
import FadeIn from '../ui/FadeIn'
import Magnet from '../ui/Magnet'

const skinTones = [
  { color: '#F5DEB3', label: 'Fair' },
  { color: '#D4A574', label: 'Wheatish' },
  { color: '#8B5E3C', label: 'Brown' },
  { color: '#4A2C17', label: 'Dark' },
]

export default function LandingSection() {
  return (
    <section className="h-screen flex flex-col bg-[#0F0F0F] px-6 md:px-10 pt-6 md:pt-8 relative overflow-hidden">
      {/* Background dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(201,169,110,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Navbar */}
      <nav className="relative z-10 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-xl md:text-2xl gradient-heading">
            StyleSync
          </span>
          <span className="text-[#8A8580] text-xs hidden sm:inline">· Virtual Try-On</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['How it works', 'Try On', 'About'].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
              className="font-sans font-medium text-sm text-[#8A8580] hover:text-[#C9A96E] transition-colors duration-200"
            >
              {link}
            </a>
          ))}
          <button className="rounded-full border border-[#C9A96E]/40 text-[#C9A96E] px-5 py-2 text-sm font-sans font-medium hover:bg-[#C9A96E]/10 transition-all duration-200">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center mt-20 sm:mt-24 md:mt-16 flex-1">
        <FadeIn delay={0} y={20}>
          <span className="inline-block rounded-full border border-[#C9A96E]/30 bg-[#C9A96E]/8 text-[#C9A96E] text-xs tracking-widest uppercase px-4 py-2 mb-6 font-sans">
            ✦ AI-Powered Color Intelligence
          </span>
        </FadeIn>

        <FadeIn delay={0.15} y={40}>
          <h1 className="font-display font-bold text-[#F0EDE8] text-center leading-none tracking-tight">
            <span className="block text-[11vw] sm:text-[9vw] md:text-[8vw] lg:text-[7vw]">Dress with</span>
            <span className="block text-[11vw] sm:text-[9vw] md:text-[8vw] lg:text-[7vw] gradient-heading">Confidence.</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.3} y={20}>
          <p className="font-sans font-light text-[#8A8580] text-center max-w-[480px] leading-relaxed mt-4"
             style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.15rem)' }}>
            Virtual try-on meets AI color intelligence.<br />
            Discover what suits your skin tone — before you buy.
          </p>
        </FadeIn>

        <FadeIn delay={0.45} y={20}>
          <div className="flex gap-4 justify-center mt-8">
            <TryButton onClick={() => document.getElementById('try-on')?.scrollIntoView({ behavior: 'smooth' })}>
              Try It Free
            </TryButton>
            <a
              href="#how-it-works"
              className="font-sans text-sm text-[#8A8580] hover:text-[#C9A96E] underline-offset-4 underline transition-colors duration-200 flex items-center gap-1"
            >
              See how it works <ArrowDown size={14} />
            </a>
          </div>
        </FadeIn>

        {/* Hero Visual Card */}
        <FadeIn delay={0.6} y={30} duration={0.9} className="w-full max-w-[900px] mx-auto mt-16 sm:mt-20 px-4">
          <div className="glass-card skin-glow p-4 sm:p-6 md:p-8">
            <div className="hidden sm:grid grid-cols-[180px_1fr_180px] lg:grid-cols-[200px_1fr_220px] gap-4">

              {/* Left — Mini Catalog */}
              <div>
                <p className="text-xs uppercase tracking-widest text-[#8A8580] mb-3 font-sans">Tops</p>
                <div className="space-y-2">
                  {['Navy Formal', 'White Shirt', 'Blue Kurta'].map((name, i) => (
                    <div
                      key={name}
                      className={`rounded-xl bg-[#1E1E1E] h-14 border cursor-pointer transition-all duration-150 flex items-center px-3 text-xs text-[#F0EDE8] font-sans ${
                        i === 0 ? 'border-[#C9A96E]/40' : 'border-transparent hover:border-[#C9A96E]/30'
                      }`}
                    >
                      {name}
                    </div>
                  ))}
                </div>
              </div>

              {/* Center — Avatar Preview */}
              <div className="rounded-2xl bg-gradient-to-b from-[#1A1A1A] to-[#111111] min-h-[400px] sm:min-h-[500px] relative overflow-hidden">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0px, transparent 1px)',
                    backgroundSize: '100% 40px',
                  }}
                />
                <Magnet className="absolute inset-0 flex items-center justify-center" padding={80} strength={4}>
                  <div className="w-32 h-48 sm:w-40 sm:h-56 rounded-full bg-gradient-to-b from-[#D4A574] to-[#C49560] opacity-80" />
                </Magnet>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 backdrop-blur-sm border border-[#C9A96E]/30 px-5 py-2 text-xs font-sans text-[#C9A96E] whitespace-nowrap">
                  Outfit Rating: 8.5/10 ✦
                </div>
              </div>

              {/* Right — AI Panel */}
              <div>
                <p className="text-xs uppercase tracking-widest text-[#8A8580] mb-3 font-sans">AI Suggestions</p>
                <div className="space-y-2">
                  {[
                    '✦ Navy suits you',
                    '✦ Try olive green',
                    '✦ Avoid cool grey',
                  ].map((s) => (
                    <div
                      key={s}
                      className="rounded-full bg-[#C9A96E]/10 border border-[#C9A96E]/20 text-xs text-[#C9A96E] px-3 py-1.5 font-sans"
                    >
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile preview placeholder */}
            <div className="sm:hidden flex flex-col items-center py-8">
              <div className="w-28 h-40 rounded-full bg-gradient-to-b from-[#D4A574] to-[#C49560] opacity-80 mb-4" />
              <p className="text-xs text-[#C9A96E] font-sans">Outfit Rating: 8.5/10 ✦</p>
            </div>
          </div>
        </FadeIn>

        {/* Stats */}
        <FadeIn delay={0.8} y={20} className="mt-6 pb-8">
          <div className="flex gap-8 justify-center">
            {[
              { num: '644+', label: 'Colors' },
              { num: '2', label: 'Genders' },
              { num: 'AI', label: 'Rated' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display font-bold gradient-heading text-[clamp(1.8rem,4vw,2.5rem)]">
                  {stat.num}
                </div>
                <div className="font-sans text-xs uppercase tracking-widest text-[#8A8580]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
