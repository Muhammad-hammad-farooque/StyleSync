import { useRef, type ReactNode, type MouseEvent } from 'react'

interface MagnetProps {
  children: ReactNode
  padding?: number
  strength?: number
  className?: string
}

export default function Magnet({ children, padding = 80, strength = 4, className = '' }: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = e.clientX - cx
    const dy = e.clientY - cy
    const dist = Math.sqrt(dx * dx + dy * dy)

    if (dist < padding) {
      const px = (dx / padding) * strength
      const py = (dy / padding) * strength
      el.style.transform = `translate3d(${px}px, ${py}px, 0)`
      el.style.willChange = 'transform'
    }
  }

  const handleMouseLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'translate3d(0, 0, 0)'
    el.style.transition = 'transform 0.5s ease-in-out'
    setTimeout(() => {
      if (el) el.style.transition = ''
    }, 500)
  }

  const handleMouseEnter = () => {
    if (ref.current) ref.current.style.transition = 'transform 0.3s ease-out'
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className={className}
      style={{ willChange: 'transform' }}
    >
      {children}
    </div>
  )
}
