import { Github, Twitter, Instagram } from 'lucide-react'
import TryButton from '../ui/TryButton'

export default function FooterSection() {
  return (
    <footer className="bg-[#0F0F0F] border-t border-[#C9A96E]/10 px-6 md:px-10 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto">
        {/* Top Row */}
        <div className="flex justify-between items-start">
          <div>
            <span className="font-display font-bold text-xl md:text-2xl gradient-heading">StyleSync</span>
            <p className="font-sans font-light text-sm text-[#8A8580] mt-2 max-w-[200px]">
              Dress with confidence. Style with intelligence.
            </p>
          </div>
          <TryButton size="sm" onClick={() => document.getElementById('try-on')?.scrollIntoView({ behavior: 'smooth' })}>
            Start Styling Free →
          </TryButton>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-16">
          <p className="font-sans text-xs text-[#8A8580] order-3 sm:order-1">
            © 2026 StyleSync. All rights reserved.
          </p>

          <p className="font-sans text-xs text-[#8A8580]/50 tracking-widest order-2">
            Built with AI · Made for South Asia · Loved Worldwide
          </p>

          <div className="flex gap-4 order-1 sm:order-3">
            {[Github, Twitter, Instagram].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="text-[#8A8580] hover:text-[#C9A96E] transition-colors duration-200"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
