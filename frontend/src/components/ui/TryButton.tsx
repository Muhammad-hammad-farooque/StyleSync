import { type ReactNode } from 'react'

interface TryButtonProps {
  children: ReactNode
  onClick?: () => void
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export default function TryButton({ children, onClick, className = '', size = 'md' }: TryButtonProps) {
  const sizeClasses = {
    sm: 'px-6 py-2 text-xs',
    md: 'px-8 py-3 sm:px-10 sm:py-3.5 text-xs sm:text-sm md:text-base',
    lg: 'px-10 py-4 sm:px-12 sm:py-4 text-sm sm:text-base',
  }

  return (
    <button
      onClick={onClick}
      className={`
        rounded-full font-medium uppercase tracking-widest text-[#0F0F0F]
        bg-gradient-to-r from-[#C9A96E] via-[#A07840] to-[#C9A96E]
        bg-[length:200%_200%] hover:bg-[position:100%_100%]
        shadow-[0_0_20px_rgba(201,169,110,0.3),0_4px_12px_rgba(0,0,0,0.4)]
        hover:shadow-[0_0_30px_rgba(201,169,110,0.5),0_4px_16px_rgba(0,0,0,0.5)]
        transition-all duration-300 ease-out
        ${sizeClasses[size]}
        ${className}
      `}
    >
      {children}
    </button>
  )
}
