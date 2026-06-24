import { type ReactNode } from 'react'

interface GhostButtonProps {
  children: ReactNode
  onClick?: () => void
  className?: string
  size?: 'sm' | 'md'
}

export default function GhostButton({ children, onClick, className = '', size = 'md' }: GhostButtonProps) {
  const sizeClasses = {
    sm: 'px-5 py-2 text-xs',
    md: 'px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base',
  }

  return (
    <button
      onClick={onClick}
      className={`
        rounded-full border border-[#C9A96E]/40 text-[#C9A96E]
        font-medium uppercase tracking-widest
        hover:bg-[#C9A96E]/8 hover:border-[#C9A96E]/70
        transition-all duration-200
        ${sizeClasses[size]}
        ${className}
      `}
    >
      {children}
    </button>
  )
}
