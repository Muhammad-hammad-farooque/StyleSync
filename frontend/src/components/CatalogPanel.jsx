import { useState, useEffect } from 'react'
import { catalog as catalogApi } from '../services/api'

const STYLES = ['formal', 'casual', 'traditional']
const CATEGORIES = ['top', 'bottom', 'shoes', 'accessory']

export default function CatalogPanel({ gender, selected, onSelect }) {
  const [items, setItems] = useState([])
  const [filterStyle, setFilterStyle] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    catalogApi.getAll({ gender })
      .then((res) => setItems(res.data))
      .catch(() => setItems([]))
      .finally(() => setLoading(false))
  }, [gender])

  const filtered = items.filter((item) => {
    if (filterStyle !== 'all' && item.style !== filterStyle) return false
    if (filterCategory !== 'all' && item.category_id !== CATEGORIES.indexOf(filterCategory) + 1) {
      try {
        const catMatch = { top: [1, 2, 3, 12, 13, 14], bottom: [4, 5, 6, 15, 16, 17], shoes: [7, 8, 9, 18, 19, 20], accessory: [10, 11, 21, 22, 23] }
        if (!catMatch[filterCategory]?.includes(item.category_id)) return false
      } catch { return false }
    }
    return true
  }).slice(0, 50)

  const isSelected = (item) => {
    if (item.category_id >= 10 && item.category_id <= 11) {
      return selected.accessories?.some((a) => a.id === item.id) || false
    }
    if (item.category_id >= 21 && item.category_id <= 23) {
      return selected.accessories?.some((a) => a.id === item.id) || false
    }
    const catMap = { top: [1, 2, 3, 12, 13, 14], bottom: [4, 5, 6, 15, 16, 17], shoes: [7, 8, 9, 18, 19, 20] }
    for (const [cat, ids] of Object.entries(catMap)) {
      if (ids.includes(item.category_id)) {
        return selected[cat]?.id === item.id
      }
    }
    return false
  }

  const getCategoryLabel = (catId) => {
    if ([1, 2, 3, 12, 13, 14].includes(catId)) return 'top'
    if ([4, 5, 6, 15, 16, 17].includes(catId)) return 'bottom'
    if ([7, 8, 9, 18, 19, 20].includes(catId)) return 'shoes'
    return 'accessory'
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-4">
      <h2 className="font-semibold text-navy mb-3">Catalog</h2>

      {/* Filters */}
      <div className="flex gap-2 mb-3 flex-wrap">
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}
          className="text-xs p-1.5 border rounded bg-cream flex-1 min-w-0">
          <option value="all">All</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={filterStyle} onChange={(e) => setFilterStyle(e.target.value)}
          className="text-xs p-1.5 border rounded bg-cream flex-1 min-w-0">
          <option value="all">All Styles</option>
          {STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="text-center text-dark/40 text-sm py-8">Loading catalog...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center text-dark/40 text-sm py-8">No items match your filters</div>
      ) : (
        <div className="space-y-1">
          {filtered.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelect({ ...item, category: getCategoryLabel(item.category_id) })}
              className={`w-full flex items-center gap-3 p-2 rounded-lg text-left transition text-sm ${
                isSelected(item) ? 'bg-gold/20 border border-gold/40' : 'hover:bg-cream border border-transparent'
              }`}
            >
              <div
                className="w-8 h-8 rounded border flex-shrink-0"
                style={{ backgroundColor: item.hex_code }}
                title={item.hex_code}
              />
              <div className="min-w-0 flex-1">
                <div className="font-medium truncate">{item.color_name}</div>
                <div className="text-xs text-dark/50 truncate">{item.type}</div>
              </div>
              {isSelected(item) && <span className="text-gold text-xs font-bold">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
