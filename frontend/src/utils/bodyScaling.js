/**
 * Body type scaling configuration.
 * Uses CSS/Canvas transform values to adjust avatar width
 * proportionally while keeping height consistent.
 *
 * Usage:
 *   const { scaleX, label } = getBodyScale('plus')
 *   // Apply scaleX to the avatar container or canvas transform
 */

const BODY_SCALES = {
  slim: {
    scaleX: 0.85,
    scaleY: 1.0,
    offsetX: 0.075,
    label: 'Slim',
    description: 'Narrower frame, consistent height',
  },
  medium: {
    scaleX: 1.0,
    scaleY: 1.0,
    offsetX: 0,
    label: 'Medium',
    description: 'Standard proportions',
  },
  plus: {
    scaleX: 1.2,
    scaleY: 1.0,
    offsetX: -0.1,
    label: 'Plus Size',
    description: 'Wider frame, consistent height',
  },
}

export function getBodyScale(bodyType) {
  return BODY_SCALES[bodyType] || BODY_SCALES.medium
}

/**
 * Apply body transform CSS string for inline SVG or div containers.
 */
export function getBodyTransformCSS(bodyType) {
  const s = getBodyScale(bodyType)
  if (s.scaleX === 1 && s.scaleY === 1) return ''
  return `transform: scaleX(${s.scaleX}) scaleY(${s.scaleY});`
}

/**
 * Canvas transform helper — applies body scaling before drawing.
 * Example:
 *   ctx.save()
 *   applyBodyTransform(ctx, bodyType, centerX, centerY)
 *   // draw layers ...
 *   ctx.restore()
 */
export function applyBodyTransform(ctx, bodyType, centerX, centerY) {
  const s = getBodyScale(bodyType)
  ctx.translate(centerX, centerY)
  ctx.scale(s.scaleX, s.scaleY)
  ctx.translate(-centerX + centerX * s.offsetX, -centerY)
}

/**
 * Per-garment scale adjustments for different clothing types.
 * Allows fine-tuning each item type to fit the body correctly.
 */
const GARMENT_SCALES = {
  // Women
  kameez: { scaleX: 1.05, offsetY: -2 },
  kurti: { scaleX: 1.05, offsetY: -2 },
  dupatta: { scaleX: 1.15, offsetY: 0 },
  saree: { scaleX: 1.1, offsetY: 0 },
  lehenga: { scaleX: 1.2, offsetY: 0 },
  // Men
  sherwani: { scaleX: 1.08, offsetY: 0 },
  shalwar_kameez: { scaleX: 1.05, offsetY: 0 },
  kurta: { scaleX: 1.05, offsetY: 0 },
}

export function getGarmentScale(typeName) {
  const key = typeName?.toLowerCase().replace(/\s+/g, '_')
  return GARMENT_SCALES[key] || { scaleX: 1.0, offsetY: 0 }
}

export default BODY_SCALES
