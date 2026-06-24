import { motion } from 'framer-motion'

interface RatingBarProps {
  score: number
  label?: string
}

export default function RatingBar({ score, label }: RatingBarProps) {
  const pct = Math.min(100, (score / 10) * 100)

  return (
    <div>
      {label && (
        <label className="text-xs text-[#8A8580] mb-1.5 block">{label}</label>
      )}
      <div className="w-full h-1.5 rounded-full bg-white/8 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#C9A96E] to-[#F5E6C8]"
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
        />
      </div>
    </div>
  )
}
