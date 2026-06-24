import FadeIn from '../ui/FadeIn'

const testimonials = [
  { quote: "Finally an app that understands my skin tone! As a wheatish woman, most color guides never worked for me.", name: 'Zara K.', tag: 'Karachi' },
  { quote: "The AI suggested olive green for me and I got so many compliments at my cousin's wedding.", name: 'Ahsan M.', tag: 'Lahore' },
  { quote: 'I used to spend 30 mins asking friends "does this match?" Now StyleSync tells me in seconds.', name: 'Priya S.', tag: 'Mumbai' },
  { quote: 'The shalwar kameez coordination feature is brilliant. Finally something for traditional wear!', name: 'Fatima R.', tag: 'Islamabad' },
  { quote: "As a guy who knows nothing about fashion, this changed everything. My outfits are actually good now.", name: 'Omar T.', tag: 'Dubai' },
  { quote: 'The dupatta color matching alone is worth it. Nothing else does this for Pakistani/Indian fashion.', name: 'Sana B.', tag: 'Karachi' },
]

function TestimonialCard({ quote, name, tag }: { quote: string; name: string; tag: string }) {
  return (
    <div className="glass-card p-6 min-w-[280px] sm:min-w-[320px] flex-shrink-0">
      <p className="font-sans font-light text-[#F0EDE8] text-sm leading-relaxed mb-4">&ldquo;{quote}&rdquo;</p>
      <div className="flex gap-3 items-center">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C9A96E]/40 to-[#C9A96E]/10" />
        <div>
          <p className="font-sans font-medium text-sm text-[#F0EDE8]">{name}</p>
          <p className="text-xs text-[#8A8580] font-sans">{tag}</p>
        </div>
      </div>
      <div className="flex gap-0.5 mt-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="text-[#C9A96E]" style={{ fontSize: 12 }}>★</span>
        ))}
      </div>
    </div>
  )
}

export default function TestimonialsSection() {
  const doubled = [...testimonials, ...testimonials, ...testimonials]

  return (
    <section className="bg-[#0F0F0F] px-6 md:px-10 py-24 overflow-hidden">
      <FadeIn y={20}>
        <h2 className="font-display font-bold text-center mb-16"
             style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>
          Loved by fashion{' '}
          <span className="gradient-heading">enthusiasts</span>
        </h2>
      </FadeIn>

      <div className="space-y-4">
        {/* Row 1 — scroll left */}
        <div className="marquee-left flex gap-4 w-max">
          {doubled.map((t, i) => (
            <TestimonialCard key={`r1-${i}`} {...t} />
          ))}
        </div>

        {/* Row 2 — scroll right */}
        <div className="marquee-right flex gap-4 w-max">
          {doubled.map((t, i) => (
            <TestimonialCard key={`r2-${i}`} {...t} />
          ))}
        </div>
      </div>
    </section>
  )
}
