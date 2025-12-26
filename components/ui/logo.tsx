import Link from 'next/link'

interface LogoProps {
  variant?: 'light' | 'dark'
  className?: string
}

export function Logo({ variant = 'light', className = '' }: LogoProps) {
  const isLight = variant === 'light'

  return (
    <Link href="/" className={`flex items-center gap-3 group relative ${className}`}>
      {/* Geometric PDF Icon - Inspired by Thinkbot's symmetrical design */}
      <div className="relative w-8 h-8">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="w-full h-full"
        >
          {/* Top arc - represents document curve */}
          <path
            d="M8 6 C8 4, 10 2, 16 2 C22 2, 24 4, 24 6 L24 10 L8 10 Z"
            className={`transition-all duration-300 ${
              isLight
                ? 'fill-white group-hover:fill-primary'
                : 'fill-[#1a3a2e] group-hover:fill-[#BBC863]'
            }`}
          />
          
          {/* Left wing - geometric shape */}
          <path
            d="M4 12 L8 10 L8 22 C8 24, 6 26, 4 26 Z"
            className={`transition-all duration-300 ${
              isLight
                ? 'fill-white group-hover:fill-primary'
                : 'fill-[#1a3a2e] group-hover:fill-[#BBC863]'
            }`}
          />
          
          {/* Right wing - geometric shape */}
          <path
            d="M28 12 L24 10 L24 22 C24 24, 26 26, 28 26 Z"
            className={`transition-all duration-300 ${
              isLight
                ? 'fill-white group-hover:fill-primary'
                : 'fill-[#1a3a2e] group-hover:fill-[#BBC863]'
            }`}
          />
          
          {/* Center document body */}
          <rect
            x="10"
            y="10"
            width="12"
            height="20"
            rx="1"
            className={`transition-all duration-300 ${
              isLight
                ? 'fill-white group-hover:fill-primary'
                : 'fill-[#1a3a2e] group-hover:fill-[#BBC863]'
            }`}
          />
          
          {/* Inner detail lines */}
          <line
            x1="13"
            y1="15"
            x2="19"
            y2="15"
            strokeWidth="1.5"
            strokeLinecap="round"
            className={`transition-all duration-300 ${
              isLight
                ? 'stroke-[#0a0a0a]/40 group-hover:stroke-[#1a3a2e]/50'
                : 'stroke-white/40 group-hover:stroke-white/50'
            }`}
          />
          <line
            x1="13"
            y1="19"
            x2="19"
            y2="19"
            strokeWidth="1.5"
            strokeLinecap="round"
            className={`transition-all duration-300 ${
              isLight
                ? 'stroke-[#0a0a0a]/40 group-hover:stroke-[#1a3a2e]/50'
                : 'stroke-white/40 group-hover:stroke-white/50'
            }`}
          />
          <line
            x1="13"
            y1="23"
            x2="17"
            y2="23"
            strokeWidth="1.5"
            strokeLinecap="round"
            className={`transition-all duration-300 ${
              isLight
                ? 'stroke-[#0a0a0a]/40 group-hover:stroke-[#1a3a2e]/50'
                : 'stroke-white/40 group-hover:stroke-white/50'
            }`}
          />
        </svg>
        
        {/* Subtle background glow on hover */}
        <div className="absolute inset-0 -m-2 bg-primary/0 group-hover:bg-primary/10 rounded-lg blur-md transition-all duration-300" />
      </div>

      {/* Text */}
      <span
        className={`text-[17px] font-semibold tracking-tight relative transition-colors duration-300 ${
          isLight
            ? 'text-white group-hover:text-primary'
            : 'text-[#1a3a2e] group-hover:text-primary'
        }`}
      >
        last pdf.
        {/* Subtle underline on hover */}
        <span
          className={`absolute -bottom-1 left-0 w-0 h-[1px] transition-all duration-300 group-hover:w-full ${
            isLight ? 'bg-primary' : 'bg-primary'
          }`}
        />
      </span>
    </Link>
  )
}
