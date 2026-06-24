interface SkinToneButtonProps {
  color: string
  label: string
  selected: boolean
  onClick: () => void
}

export default function SkinToneButton({ color, label, selected, onClick }: SkinToneButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        relative w-9 h-9 rounded-full cursor-pointer
        ring-2 ring-offset-2 ring-offset-[#0F0F0F] transition-all duration-150
        ${selected ? 'ring-[#C9A96E]' : 'ring-transparent hover:ring-[#C9A96E]/60'}
      `}
      style={{ backgroundColor: color }}
      title={label}
    >
      {selected && (
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap
          rounded-lg bg-[#1A1A1A] border border-[#C9A96E]/20 text-[10px] text-[#F0EDE8]
          px-2 py-1 pointer-events-none">
          {label}
        </span>
      )}
    </button>
  )
}
