import { useState } from 'react'
import AvatarSetup from './components/AvatarSetup'
import AvatarCanvas from './components/AvatarCanvas'
import CatalogPanel from './components/CatalogPanel'
import AIPanel from './components/AIPanel'

const SKIN_TONE_STORAGE_KEY = 'stylesync_onboarding'

export default function App() {
  const [config, setConfig] = useState(() => {
    const saved = localStorage.getItem(SKIN_TONE_STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  })
  const [selected, setSelected] = useState({ top: null, bottom: null, shoes: null, accessories: [] })

  if (!config) {
    return <AvatarSetup onComplete={(cfg) => { localStorage.setItem(SKIN_TONE_STORAGE_KEY, JSON.stringify(cfg)); setConfig(cfg) }} />
  }

  const handleSelect = (item) => {
    setSelected((prev) => {
      if (item.category === 'accessory') {
        const exists = prev.accessories.find((a) => a.id === item.id)
        return {
          ...prev,
          accessories: exists ? prev.accessories.filter((a) => a.id !== item.id) : [...prev.accessories, item],
        }
      }
      if (prev[item.category]?.id === item.id) {
        return { ...prev, [item.category]: null }
      }
      return { ...prev, [item.category]: item }
    })
  }

  const handleClear = () => setSelected({ top: null, bottom: null, shoes: null, accessories: [] })

  return (
    <div className="min-h-screen bg-cream">
      <header className="bg-navy text-cream px-6 py-3 flex items-center justify-between shadow-md">
        <h1 className="text-xl font-bold tracking-wide">
          <span className="text-gold">Style</span>Sync
        </h1>
        <div className="flex items-center gap-3 text-sm">
          <button
            onClick={() => { localStorage.removeItem(SKIN_TONE_STORAGE_KEY); setConfig(null) }}
            className="px-3 py-1 rounded border border-cream/30 hover:bg-cream/10"
          >
            Change Profile
          </button>
          <span className="text-cream/60">{config.gender} · {config.skin_tone} · {config.body_type}</span>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row gap-4 p-4 h-[calc(100vh-56px)]">
        <div className="w-full lg:w-72 xl:w-80 order-2 lg:order-1 overflow-y-auto">
          <CatalogPanel gender={config.gender} selected={selected} onSelect={handleSelect} />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center order-1 lg:order-2">
          <AvatarCanvas config={config} selected={selected} />
          <button
            onClick={handleClear}
            className="mt-3 px-4 py-1.5 text-sm border border-navy/20 rounded hover:bg-navy/5"
          >
            Clear All
          </button>
        </div>

        <div className="w-full lg:w-72 xl:w-80 order-3 overflow-y-auto">
          <AIPanel config={config} selected={selected} />
        </div>
      </div>
    </div>
  )
}
