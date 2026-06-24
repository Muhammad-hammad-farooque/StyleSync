interface ClothingTileProps {
  name: string
  colorName: string
  hexColor: string
  isSelected: boolean
  onClick: () => void
}

export default function ClothingTile({ name, colorName, hexColor, isSelected, onClick }: ClothingTileProps) {
  return (
    <button
      onClick={onClick}
      className={`
        relative rounded-xl bg-[#1E1E1E] p-3 flex items-center gap-3
        border cursor-pointer transition-all duration-150 w-full text-left
        ${isSelected
          ? 'border-[#C9A96E]/60 bg-[#C9A96E]/6'
          : 'border-transparent hover:border-[#C9A96E]/30'
        }
      `}
    >
      <div
        className="w-10 h-10 rounded-lg flex-shrink-0"
        style={{ backgroundColor: hexColor }}
      />
      <div className="min-w-0">
        <div className="text-xs text-[#F0EDE8] truncate">{name}</div>
        <div className="text-[11px] text-[#8A8580] truncate">{colorName}</div>
      </div>
      {isSelected && (
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C9A96E]" />
      )}
    </button>
  )
}
