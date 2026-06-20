import { useRef } from 'react'
import useCanvasRenderer from '../hooks/useCanvasRenderer'
import { getBodyScale } from '../utils/bodyScaling'

export default function AvatarCanvas({ config, selected }) {
  const canvasRef = useRef(null)
  const { loading, error } = useCanvasRenderer(canvasRef, { config, selected })

  const bodyScale = getBodyScale(config?.body_type)

  const count = [
    selected.top,
    selected.bottom,
    selected.shoes,
    ...(selected.accessories || []),
  ].filter(Boolean).length

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 flex flex-col items-center w-full max-w-sm">
      <div
        className="relative w-full flex items-center justify-center"
        style={{ minHeight: 400 }}
      >
        <canvas
          ref={canvasRef}
          className="w-full max-h-[560px]"
          style={{
            maxWidth: 400,
            imageRendering: 'pixelated',
          }}
        />

        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/60 rounded-xl">
            <div className="flex flex-col items-center gap-2">
              <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin" />
              <span className="text-xs text-dark/50">Rendering...</span>
            </div>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-xl">
            <p className="text-xs text-red-500">{error}</p>
          </div>
        )}
      </div>

      <div className="mt-2 flex items-center gap-3 text-xs text-dark/50">
        <span className="px-2 py-0.5 bg-cream rounded capitalize">{config?.body_type}</span>
        <span className="px-2 py-0.5 bg-cream rounded capitalize">{config?.skin_tone}</span>
        <span>{count === 0 ? 'No items selected' : `${count} items`}</span>
      </div>
    </div>
  )
}
