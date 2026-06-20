import { useState } from 'react'
import { ai as aiApi, outfits as outfitsApi, catalog as catalogApi } from '../services/api'

export default function AIPanel({ config, selected }) {
  const [rating, setRating] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [palette, setPalette] = useState(null)
  const [saved, setSaved] = useState(false)

  const hasSelection = selected.top || selected.bottom || selected.shoes || selected.accessories?.length > 0

  const handleRate = async () => {
    if (!selected.top) return
    setLoading(true)
    setError('')
    try {
      const res = await aiApi.rateOutfit({
        top_id: selected.top.id,
        bottom_id: selected.bottom?.id || null,
        shoes_id: selected.shoes?.id || null,
        accessory_ids: selected.accessories?.map((a) => a.id) || [],
        skin_tone: config.skin_tone,
        undertone: config.undertone,
        occasion: 'casual',
      })
      setRating(res.data)
    } catch {
      setError('Could not get rating. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  const handlePalette = async () => {
    setLoading(true)
    try {
      const res = await catalogApi.getPalette(config.skin_tone, config.undertone)
      setPalette(res.data)
    } catch {
      setError('Could not load color palette.')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!selected.top) return
    setLoading(true)
    try {
      await outfitsApi.save({
        top_id: selected.top.id,
        bottom_id: selected.bottom?.id || null,
        shoes_id: selected.shoes?.id || null,
        accessory_ids: selected.accessories?.map((a) => a.id) || [],
      })
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch {
      setError('Could not save outfit.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 space-y-4">
      <h2 className="font-semibold text-navy">AI Stylist</h2>

      {!hasSelection && (
        <div className="text-sm text-dark/40 text-center py-6">
          Select items from the catalog to get AI-powered styling advice
        </div>
      )}

      {/* Rating */}
      {hasSelection && (
        <div>
          <button
            onClick={handleRate}
            disabled={loading || !selected.top}
            className="w-full py-2 bg-gold text-white rounded-lg font-medium text-sm hover:bg-gold/90 disabled:opacity-50"
          >
            {loading ? 'Analyzing...' : 'Rate This Outfit'}
          </button>

          {rating && (
            <div className="mt-3 p-3 bg-cream rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl font-bold text-navy">{rating.rating.toFixed(1)}</span>
                <span className="text-xs text-dark/50">/ 10</span>
              </div>
              <p className="text-sm text-dark/70 mb-2">{rating.feedback}</p>
              {rating.breakdown && (
                <div className="space-y-1 text-xs">
                  {Object.entries(rating.breakdown).map(([key, val]) => (
                    <div key={key} className="flex items-center gap-2">
                      <span className="text-dark/50 capitalize w-28">{key.replace(/_/g, ' ')}</span>
                      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gold rounded-full" style={{ width: `${(val / 10) * 100}%` }} />
                      </div>
                      <span className="text-dark/50 w-4 text-right">{val.toFixed(1)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Color Palette */}
      <div>
        <button
          onClick={handlePalette}
          disabled={loading}
          className="w-full py-2 border border-navy/20 text-navy rounded-lg font-medium text-sm hover:bg-navy/5 disabled:opacity-50"
        >
          Best Colors for Your Tone
        </button>

        {palette && (
          <div className="mt-3 p-3 bg-cream rounded-xl">
            <p className="text-xs font-medium text-dark/60 mb-2">✓ Recommended</p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {palette.best_colors?.map((hex, i) => (
                <div key={i} className="w-7 h-7 rounded-full border" style={{ backgroundColor: hex }} title={hex} />
              ))}
            </div>
            <p className="text-xs font-medium text-red-500/60 mb-2">✗ Avoid</p>
            <div className="flex flex-wrap gap-1.5">
              {palette.avoid_colors?.map((hex, i) => (
                <div key={i} className="w-7 h-7 rounded-full border" style={{ backgroundColor: hex }} title={hex} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Save Outfit */}
      {hasSelection && (
        <button
          onClick={handleSave}
          disabled={loading || !selected.top}
          className={`w-full py-2 rounded-lg font-medium text-sm ${
            saved ? 'bg-green-500 text-white' : 'bg-navy text-cream hover:bg-navy/90'
          } disabled:opacity-50`}
        >
          {saved ? '✓ Saved!' : 'Save Outfit'}
        </button>
      )}

      {error && <p className="text-xs text-red-500 text-center">{error}</p>}
    </div>
  )
}
