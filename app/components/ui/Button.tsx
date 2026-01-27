import { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'gradient' | 'glass'
  fullWidth?: boolean
  isLoading?: boolean
}

export function Button({
  children,
  variant = 'primary',
  fullWidth = false,
  isLoading = false,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles = `
    px-6 py-3 
    rounded-xl 
    font-semibold 
    text-sm
    transition-all duration-200
    focus:outline-none 
    focus:ring-4 
    focus:ring-[#2F6F4E]/20
    disabled:opacity-50 
    disabled:cursor-not-allowed
    active:scale-95
    hover:scale-105
    ${fullWidth ? 'w-full' : ''}
  `

  const variants = {
    primary: `
      bg-[#2F6F4E] 
      text-white 
      hover:bg-[#265940] 
      active:bg-[#1e4630]
      shadow-lg shadow-[#2F6F4E]/20
      hover:shadow-xl hover:shadow-[#2F6F4E]/30
    `,
    secondary: `
      bg-[#F7F8F5] 
      text-[#1C1E1A] 
      hover:bg-gray-200 
      active:bg-gray-300
      shadow-md
      hover:shadow-lg
    `,
    outline: `
      bg-transparent 
      border-2 border-gray-200 
      text-[#1C1E1A] 
      hover:border-[#2F6F4E] 
      hover:bg-[#2F6F4E]/5
      hover:shadow-md
    `,
    gradient: `
      bg-gradient-to-r from-[#2F6F4E] to-[#265940]
      text-white 
      shadow-lg shadow-[#2F6F4E]/30
      hover:shadow-xl hover:shadow-[#2F6F4E]/40
      hover:from-[#265940] hover:to-[#1e4630]
    `,
    glass: `
      bg-white/10 backdrop-blur-md border border-white/20
      text-[#1C1E1A] hover:bg-white/20
      shadow-lg
    `,
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <svg
            className="animate-spin h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          Loading...
        </span>
      ) : (
        children
      )}
    </button>
  )
}
