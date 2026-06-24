import { useState } from 'react'
import { Share2, Sparkles } from 'lucide-react'
import TryButton from '../ui/TryButton'
import SkinToneButton from '../ui/SkinToneButton'
import ClothingTile from '../ui/ClothingTile'
import RatingBar from '../ui/RatingBar'
import FadeIn from '../ui/FadeIn'

const skinTones = [
  { color: '#F5DEB3', label: 'Fair' },
  { color: '#D4A574', label: 'Wheatish' },
  { color: '#8B5E3C', label: 'Brown' },
  { color: '#4A2C17', label: 'Dark' },
]

const bodyTypes = ['Slim', 'Medium', 'Plus Size']

const mensItems = {
  Tops: [
    { name: 'Formal Shirt', colorName: 'Navy Blue', hex: '#1B2A4A' },
    { name: 'Formal Shirt', colorName: 'White', hex: '#FFFFFF' },
    { name: 'T-Shirt', colorName: 'Black', hex: '#000000' },
    { name: 'Kurta', colorName: 'White', hex: '#FFFFFF' },
    { name: 'Sherwani', colorName: 'Black', hex: '#000000' },
  ],
  Bottoms: [
    { name: 'Formal Pant', colorName: 'Light Grey', hex: '#D3D3D3' },
    { name: 'Jeans', colorName: 'Blue', hex: '#4169E1' },
    { name: 'Shalwar', colorName: 'White', hex: '#FFFFFF' },
  ],
  Shoes: [
    { name: 'Oxford Shoes', colorName: 'Brown', hex: '#8B4513' },
    { name: 'Sneakers', colorName: 'White', hex: '#FFFFFF' },
    { name: 'Khussa', colorName: 'Gold', hex: '#FFD700' },
  ],
  Accessories: [
    { name: 'Belt', colorName: 'Brown', hex: '#8B4513' },
    { name: 'Watch', colorName: 'Silver', hex: '#C0C0C0' },
  ],
}

const womensItems = {
  Tops: [
    { name: 'Kameez', colorName: 'Red', hex: '#FF0000' },
    { name: 'Kameez', colorName: 'Gold', hex: '#FFD700' },
    { name: 'Kurti', colorName: 'Maroon', hex: '#800020' },
    { name: 'Top', colorName: 'Black', hex: '#000000' },
    { name: 'Blouse', colorName: 'Teal', hex: '#008080' },
  ],
  Bottoms: [
    { name: 'Shalwar', colorName: 'White', hex: '#FFFFFF' },
    { name: 'Trouser', colorName: 'Grey', hex: '#808080' },
    { name: 'Jeans', colorName: 'Blue', hex: '#4169E1' },
  ],
  Shoes: [
    { name: 'Heels', colorName: 'Black', hex: '#000000' },
    { name: 'Flats', colorName: 'White', hex: '#FFFFFF' },
    { name: 'Khussa', colorName: 'Gold', hex: '#FFD700' },
  ],
  Accessories: [
    { name: 'Dupatta', colorName: 'Gold', hex: '#FFD700' },
    { name: 'Earrings', colorName: 'Gold', hex: '#FFD700' },
    { name: 'Bag', colorName: 'Black', hex: '#000000' },
    { name: 'Bangles', colorName: 'Gold', hex: '#FFD700' },
  ],
}

const occasions = ['Casual', 'Formal', 'Wedding', 'Eid', 'Date', 'Gym']

export default function TryOnSection() {
  const [gender, setGender] = useState<'men' | 'women'>('men')
  const [skinTone, setSkinTone] = useState('wheatish')
  const [undertone, setUndertone] = useState<'warm' | 'cool'>('warm')
  const [bodyType, setBodyType] = useState('Medium')
  const [styleFilter, setStyleFilter] = useState('All')
  const [selectedOccasion, setSelectedOccasion] = useState('Casual')

  const items = gender === 'men' ? mensItems : womensItems
  const skinColorMap: Record<string, string> = {
    fair: '#F5DEB3',
    wheatish: '#D4A574',
    brown: '#8B5E3C',
    dark: '#4A2C17',
  }

  return (
    <section id="try-on" className="bg-[#0F0F0F] min-h-screen">
      <div className="px-6 md:px-10 py-20 text-center">
        <FadeIn y={20}>
          <p className="text-xs uppercase tracking-widest text-[#8A8580] mb-4 font-sans">— Virtual Try-On Studio</p>
          <h2 className="font-display font-bold text-[#F0EDE8] mb-16"
               style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            Your Personal{' '}
            <span className="gradient-heading">Style Mirror</span>
          </h2>
        </FadeIn>
      </div>

      {/* 3-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_300px]">

        {/* Left Panel — Catalog */}
        <div className="bg-[#161616] border-r border-[#C9A96E]/10 p-5 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto catalog-scroll">

          {/* Gender Toggle */}
          <div className="rounded-full bg-[#1A1A1A] p-1 flex w-fit mx-auto mb-4">
            {(['men', 'women'] as const).map((g) => (
              <button
                key={g}
                onClick={() => setGender(g)}
                className={`rounded-full px-5 py-1.5 text-sm font-sans font-medium capitalize transition-all duration-200 ${
                  gender === g
                    ? 'bg-[#C9A96E]/15 border border-[#C9A96E]/40 text-[#C9A96E]'
                    : 'text-[#8A8580]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Style Filter Tabs */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
            {['All', 'Formal', 'Casual', 'Traditional'].map((s) => (
              <button
                key={s}
                onClick={() => setStyleFilter(s)}
                className={`rounded-full text-xs px-4 py-1.5 font-sans whitespace-nowrap transition-all duration-200 ${
                  styleFilter === s
                    ? 'bg-[#C9A96E]/12 border border-[#C9A96E]/30 text-[#C9A96E]'
                    : 'border border-white/5 text-[#8A8580]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Category Sections */}
          <div className="mt-6 space-y-6">
            {Object.entries(items).map(([category, categoryItems]) => (
              <div key={category}>
                <p className="text-xs uppercase tracking-widest text-[#8A8580]/60 mb-2 font-sans">
                  {category}
                </p>
                <div className="space-y-1.5">
                  {categoryItems.map((item) => (
                    <ClothingTile
                      key={`${item.name}-${item.hex}`}
                      name={item.name}
                      colorName={item.colorName}
                      hexColor={item.hex}
                      isSelected={false}
                      onClick={() => {}}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center Panel — Avatar Canvas */}
        <div className="bg-[#0F0F0F] relative min-h-[600px] sm:min-h-[800px]">
          {/* Dot grid bg */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(rgba(201,169,110,0.06) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          {/* Avatar Display */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div
              className="w-[180px] sm:w-[240px] md:w-[300px] lg:w-[320px] aspect-[3/4] rounded-2xl transition-colors duration-200"
              style={{
                backgroundColor: skinColorMap[skinTone] || '#D4A574',
                backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.2))',
              }}
            />
            <div className="mt-4 rounded-full border border-white/8 bg-white/3 text-xs font-sans text-[#8A8580] px-3 py-1">
              {gender === 'men' ? 'Men' : 'Women'} · {skinTone.charAt(0).toUpperCase() + skinTone.slice(1)} · {bodyType}
            </div>
          </div>

          {/* Skin Tone Selector - Top Left */}
          <div className="absolute top-6 left-6 glass-card p-4 w-44 z-10">
            <p className="text-xs uppercase tracking-widest text-[#8A8580] mb-3 font-sans">Skin Tone</p>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {skinTones.map((s) => (
                <SkinToneButton
                  key={s.label}
                  color={s.color}
                  label={s.label}
                  selected={skinTone === s.label.toLowerCase()}
                  onClick={() => setSkinTone(s.label.toLowerCase())}
                />
              ))}
            </div>
            <div className="flex gap-1.5">
              {(['warm', 'cool'] as const).map((u) => (
                <button
                  key={u}
                  onClick={() => setUndertone(u)}
                  className={`flex-1 rounded-full text-[11px] font-sans py-1.5 capitalize transition-all duration-200 ${
                    undertone === u
                      ? 'bg-[#C9A96E]/12 border border-[#C9A96E]/30 text-[#C9A96E]'
                      : 'border border-white/8 text-[#8A8580]'
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          {/* Body Type Selector - Top Right */}
          <div className="absolute top-6 right-6 glass-card p-4 w-36 z-10">
            <p className="text-xs uppercase tracking-widest text-[#8A8580] mb-3 font-sans">Body Type</p>
            {bodyTypes.map((b) => (
              <button
                key={b}
                onClick={() => setBodyType(b)}
                className={`w-full text-xs font-sans text-left py-2 px-3 rounded-lg transition-all duration-200 ${
                  bodyType === b
                    ? 'bg-[#C9A96E]/12 text-[#C9A96E]'
                    : 'text-[#8A8580] hover:bg-[#C9A96E]/8 hover:text-[#C9A96E]'
                }`}
              >
                {b}
              </button>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-10">
            <button className="rounded-full border border-white/10 text-xs font-sans text-[#8A8580] px-5 py-2 hover:border-[#C9A96E]/30 hover:text-[#C9A96E] transition-all duration-200">
              Clear All
            </button>
            <TryButton size="sm">Save Outfit</TryButton>
            <button className="rounded-full border border-white/10 text-[#8A8580] p-2 hover:border-[#C9A96E]/30 hover:text-[#C9A96E] transition-all duration-200">
              <Share2 size={16} />
            </button>
          </div>
        </div>

        {/* Right Panel — AI Color Intelligence */}
        <div className="bg-[#161616] border-l border-[#C9A96E]/10 p-5 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto catalog-scroll">
          <p className="text-xs uppercase tracking-widest text-[#8A8580] mb-5 font-sans">AI Color Intelligence</p>

          {/* Rating Card */}
          <div className="glass-card p-5 mb-5">
            <p className="text-xs text-[#8A8580] mb-2 font-sans">Current Rating</p>
            <div className="flex items-baseline gap-1">
              <span className="font-display font-bold gradient-heading text-[clamp(3rem,4vw,3.5rem)]">8.5</span>
              <span className="font-sans text-lg text-[#8A8580]">/10</span>
            </div>
            <RatingBar score={8.5} />
            <p className="font-sans text-xs text-[#8A8580] leading-relaxed mt-3">
              Great combination! Navy + grey with brown accessories suits warm undertones perfectly.
            </p>
          </div>

          {/* Color Palette Card */}
          <div className="glass-card p-5 mb-5">
            <p className="text-xs text-[#8A8580] mb-3 font-sans">Your Color Palette</p>
            <p className="text-xs text-[#C9A96E]/70 font-sans mb-3">Based on: Wheatish · Warm</p>

            <p className="text-xs uppercase tracking-widest text-[#C9A96E] mb-2 mt-3 font-sans">✦ Suits You</p>
            <div className="flex gap-2 mb-4">
              {['#E1AD01', '#808000', '#800020', '#8B4513', '#C19A6B'].map((hex) => (
                <div
                  key={hex}
                  className="w-8 h-8 rounded-full border border-white/10 cursor-default"
                  style={{ backgroundColor: hex }}
                  title={hex}
                />
              ))}
            </div>

            <p className="text-xs uppercase tracking-widest text-[#8A8580]/60 mb-2 mt-4 font-sans">✕ Avoid These</p>
            <div className="flex gap-2">
              {['#808080', '#FFC0CB', '#C0C0C0', '#B57EDC'].map((hex) => (
                <div
                  key={hex}
                  className="w-8 h-8 rounded-full border border-white/10 relative cursor-default overflow-hidden"
                  style={{ backgroundColor: hex }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[10px] text-red-400/70 font-bold">✕</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Suggestions Card */}
          <div className="glass-card p-5 mb-5">
            <p className="text-xs text-[#8A8580] mb-3 font-sans">Suggestions</p>
            <div className="space-y-3">
              {[
                'Try olive green pants — creates warm earth tone harmony',
                'Brown leather accessories enhance warm undertone',
                'Add a mustard pocket square for a finishing touch',
              ].map((s, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <Sparkles size={14} className="text-[#C9A96E] mt-0.5 flex-shrink-0" />
                  <p className="font-sans text-xs text-[#8A8580] leading-relaxed">{s}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Occasion Selector */}
          <div className="glass-card p-5">
            <p className="text-xs text-[#8A8580] mb-3 font-sans">Style For</p>
            <div className="grid grid-cols-2 gap-2">
              {occasions.map((occ) => (
                <button
                  key={occ}
                  onClick={() => setSelectedOccasion(occ)}
                  className={`rounded-xl border text-xs font-sans py-2 px-3 text-center transition-all duration-200 ${
                    selectedOccasion === occ
                      ? 'bg-[#C9A96E]/10 border-[#C9A96E]/40 text-[#C9A96E]'
                      : 'border-white/8 text-[#8A8580] hover:border-[#C9A96E]/30 hover:text-[#C9A96E]'
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
