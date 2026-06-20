import { useState } from 'react'

const SKIN_TONES = [
  { id: 'fair', label: 'Fair', hex: '#F5D0C5' },
  { id: 'wheatish', label: 'Wheatish', hex: '#D4A574' },
  { id: 'brown', label: 'Brown', hex: '#8D6B4E' },
  { id: 'dark', label: 'Dark', hex: '#4A2C1A' },
]

const UNDERTONES = [
  { id: 'warm', label: 'Warm', desc: 'Yellow/golden undertones' },
  { id: 'cool', label: 'Cool', desc: 'Blue/pink undertones' },
  { id: 'neutral', label: 'Neutral', desc: 'Balanced undertones' },
]

const BODY_TYPES = ['slim', 'medium', 'plus']

export default function AvatarSetup({ onComplete }) {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({ gender: 'men', skin_tone: 'wheatish', undertone: 'warm', body_type: 'medium' })

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-navy">
            <span className="text-gold">Style</span>Sync
          </h1>
          <p className="text-dark/60 mt-1">Set up your virtual avatar</p>
        </div>

        {/* Step indicators */}
        <div className="flex justify-center gap-2 mb-6">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step === i ? 'bg-gold text-white' : step > i ? 'bg-navy text-white' : 'bg-gray-200 text-gray-400'}`}>
              {i + 1}
            </div>
          ))}
        </div>

        {step === 0 && (
          <div>
            <h2 className="text-lg font-semibold text-center mb-4">Select Gender</h2>
            <div className="grid grid-cols-2 gap-4">
              {['men', 'women'].map((g) => (
                <button key={g} onClick={() => { update('gender', g); setStep(1) }}
                  className={`p-6 rounded-xl border-2 text-center capitalize font-medium transition ${form.gender === g ? 'border-gold bg-gold/5' : 'border-gray-200 hover:border-gold/50'}`}>
                  <span className="text-3xl block mb-1">{g === 'men' ? '👨' : '👩'}</span>
                  {g}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="text-lg font-semibold text-center mb-4">Select Skin Tone</h2>
            <div className="grid grid-cols-2 gap-3">
              {SKIN_TONES.map((s) => (
                <button key={s.id} onClick={() => { update('skin_tone', s.id); setStep(2) }}
                  className={`p-4 rounded-xl border-2 text-center transition ${form.skin_tone === s.id ? 'border-gold bg-gold/5' : 'border-gray-200 hover:border-gold/50'}`}>
                  <div className="w-10 h-10 rounded-full mx-auto mb-2 border" style={{ backgroundColor: s.hex }} />
                  <span className="text-sm font-medium">{s.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-lg font-semibold text-center mb-4">Select Undertone</h2>
            <div className="space-y-2">
              {UNDERTONES.map((u) => (
                <button key={u.id} onClick={() => { update('undertone', u.id); setStep(3) }}
                  className={`w-full p-3 rounded-xl border-2 text-left transition ${form.undertone === u.id ? 'border-gold bg-gold/5' : 'border-gray-200 hover:border-gold/50'}`}>
                  <div className="font-medium capitalize">{u.label}</div>
                  <div className="text-xs text-dark/50">{u.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-lg font-semibold text-center mb-4">Select Body Type</h2>
            <div className="grid grid-cols-3 gap-3">
              {BODY_TYPES.map((b) => (
                <button key={b} onClick={() => { update('body_type', b); onComplete(form) }}
                  className={`p-4 rounded-xl border-2 text-center capitalize font-medium transition ${form.body_type === b ? 'border-gold bg-gold/5' : 'border-gray-200 hover:border-gold/50'}`}>
                  <span className="text-2xl block mb-1">
                    {b === 'slim' ? '🧑' : b === 'medium' ? '🧑' : '🧑'}
                  </span>
                  {b}
                </button>
              ))}
            </div>
            <button
              onClick={() => onComplete(form)}
              className="w-full mt-4 py-2 bg-navy text-cream rounded-lg font-medium hover:bg-navy/90"
            >
              Start Styling →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
