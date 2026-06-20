import { useCallback, useRef, useEffect, useState } from 'react'
import { recolorSVG } from '../services/recolor'
import { applyBodyTransform, getGarmentScale } from '../utils/bodyScaling'

const SKIN_COLORS = {
  fair: '#F5D0C5',
  wheatish: '#D4A574',
  brown: '#8D6B4E',
  dark: '#4A2C1A',
}

const LAYER_Z = { body: 0, bottom: 1, top: 2, shoes: 3, accessories: 4 }

const SHAPES_BASE = '/assets/shapes'

function shapeUrl(gender, category, typeName, ext = 'svg') {
  const slug = typeName?.toLowerCase().replace(/[\s/]+/g, '_')
  return `${SHAPES_BASE}/${gender}/${category}/${slug}.${ext}`
}

/**
 * Load an SVG, recolor it, and return a blob URL for use as <img> src.
 */
async function loadRecoloredSVG(url, hexColor) {
  const resp = await fetch(url)
  if (!resp.ok) return null
  const text = await resp.text()
  const recolored = recolorSVG(text, hexColor)
  const blob = new Blob([recolored], { type: 'image/svg+xml' })
  return URL.createObjectURL(blob)
}

/**
 * Draw an image onto a canvas context with optional garment-specific scaling.
 */
function drawLayer(ctx, url, canvasW, canvasH, typeName) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      const gs = getGarmentScale(typeName)
      const w = img.naturalWidth * gs.scaleX
      const h = img.naturalHeight
      const cx = (canvasW - w) / 2
      const cy = (canvasH - h) / 2 + (gs.offsetY || 0)
      ctx.drawImage(img, cx, cy, w, h)
      URL.revokeObjectURL(url)
      resolve()
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error(`Failed to load: ${url}`))
    }
    img.src = url
  })
}

/**
 * Canvas-based avatar renderer.
 * Composites body + clothing layers in correct z-order,
 * applies body type scaling, and recolors garments dynamically.
 */
export default function useCanvasRenderer(canvasRef, { config, selected }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const renderIdRef = useRef(0)

  const skinColor = SKIN_COLORS[config?.skin_tone] || '#D4A574'

  const render = useCallback(async () => {
    const canvas = canvasRef.current
    if (!canvas || !config) return

    const id = ++renderIdRef.current
    setLoading(true)
    setError(null)

    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1
    const W = 400
    const H = 560

    canvas.width = W * dpr
    canvas.height = H * dpr
    canvas.style.width = `${W}px`
    canvas.style.height = `${H}px`
    ctx.scale(dpr, dpr)
    ctx.clearRect(0, 0, W, H)

    try {
      const layers = []

      // Body
      layers.push({
        url: shapeUrl('body', 'base', config.gender === 'women' ? 'female_base' : 'male_base'),
        z: LAYER_Z.body,
        color: skinColor,
        type: 'body',
      })

      // Clothing
      const addLayer = (item, category, z) => {
        if (!item) return
        layers.push({
          url: shapeUrl(config.gender, category, item.type),
          fallback: shapeUrl('unisex', category, item.type),
          z,
          color: item.hex_code,
          type: item.type,
        })
      }

      addLayer(selected.bottom, 'bottom', LAYER_Z.bottom)
      addLayer(selected.top, 'top', LAYER_Z.top)
      addLayer(selected.shoes, 'shoes', LAYER_Z.shoes)

      if (selected.accessories?.length) {
        for (const acc of selected.accessories) {
          addLayer(acc, 'accessory', LAYER_Z.accessories)
        }
      }

      layers.sort((a, b) => a.z - b.z)

      ctx.save()
      applyBodyTransform(ctx, config.body_type, W / 2, H / 2)

      for (const layer of layers) {
        if (id !== renderIdRef.current) break

        let blobUrl = null
        try {
          blobUrl = await loadRecoloredSVG(layer.url, layer.color)
          if (!blobUrl && layer.fallback) {
            blobUrl = await loadRecoloredSVG(layer.fallback, layer.color)
          }
        } catch {
          /* skip missing shape */
        }

        if (blobUrl) {
          await drawLayer(ctx, blobUrl, W, H, layer.type)
        }
      }

      ctx.restore()
    } catch (err) {
      setError(err.message)
    } finally {
      if (id === renderIdRef.current) setLoading(false)
    }
  }, [canvasRef, config, selected, skinColor])

  useEffect(() => { render() }, [render])

  return { loading, error, rerender: render }
}
