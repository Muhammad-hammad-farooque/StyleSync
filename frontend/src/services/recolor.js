/**
 * Recolor an SVG string by replacing all fill attributes with the given color.
 */
export function recolorSVG(svgString, hexColor) {
  if (!svgString || !hexColor) return svgString

  return svgString
    .replace(/fill="([^"]*)"/gi, (match, value) => {
      if (['none', 'currentcolor'].includes(value.toLowerCase()) || value.startsWith('var(')) {
        return match
      }
      return `fill="${hexColor}"`
    })
    .replace(/fill='([^']*)'/gi, (match, value) => {
      if (['none', 'currentcolor'].includes(value.toLowerCase()) || value.startsWith('var(')) {
        return match
      }
      return `fill="${hexColor}"`
    })
    .replace(/fill:\s*([^;"']+)/gi, (match, value) => {
      if (['none', 'currentcolor'].includes(value.trim().toLowerCase()) || value.trim().startsWith('var(')) {
        return match
      }
      return `fill: ${hexColor}`
    })
}

/**
 * Recolor a PNG via Canvas by applying a hex color overlay
 * while preserving luminance and alpha.
 *
 * This runs client-side on an already-loaded Image element.
 */
export function recolorPNGOnCanvas(image, hexColor) {
  const canvas = document.createElement('canvas')
  canvas.width = image.naturalWidth
  canvas.height = image.naturalHeight
  const ctx = canvas.getContext('2d')

  ctx.drawImage(image, 0, 0)

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const data = imageData.data

  const [tr, tg, tb] = hexToRGB(hexColor)

  for (let i = 0; i < data.length; i += 4) {
    const alpha = data[i + 3]
    if (alpha === 0) continue

    const gray = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114
    const factor = gray / 255

    data[i] = Math.min(255, Math.round(tr * factor))
    data[i + 1] = Math.min(255, Math.round(tg * factor))
    data[i + 2] = Math.min(255, Math.round(tb * factor))
  }

  ctx.putImageData(imageData, 0, 0)
  return canvas
}

export function hexToRGB(hex) {
  const h = hex.replace('#', '')
  return [
    parseInt(h.substring(0, 2), 16),
    parseInt(h.substring(2, 4), 16),
    parseInt(h.substring(4, 6), 16),
  ]
}

export function hexToCSS(hex) {
  return hex.startsWith('#') ? hex : `#${hex}`
}
