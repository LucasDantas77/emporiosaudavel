import React from 'react'

interface BrandLogoProps {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  size = 'md',
  className = '',
}) => {
  const isDarkBg = variant === 'dark'

  const dimensions = {
    sm: { icon: 34, emporio: 'text-[10px]', main: 'text-[17px]' },
    md: { icon: 42, emporio: 'text-[11px]', main: 'text-[20px]' },
    lg: { icon: 52, emporio: 'text-[12px]', main: 'text-[24px]' },
  }[size]

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Custom SVG emblem: layered natural green leaves + vibrant orange plus symbol + warm sun accent */}
      <svg
        width={dimensions.icon}
        height={dimensions.icon}
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-sm"
      >
        <rect
          x="2"
          y="2"
          width="52"
          height="52"
          rx="16"
          fill={isDarkBg ? '#113B24' : '#0B2818'}
          stroke={isDarkBg ? 'rgba(246,200,95,0.28)' : 'rgba(42,135,77,0.2)'}
          strokeWidth="1.5"
        />
        {/* Primary botanical leaf */}
        <path
          d="M14 37C14 23.5 22.8 14.5 35.5 14.5C35.5 27.5 27 37 14 37Z"
          fill="#2A874D"
        />
        {/* Secondary subtle light green leaf */}
        <path
          d="M17.5 41.5C22.5 34.5 29.5 31 37 31.5C33.5 38.5 26 42.5 17.5 41.5Z"
          fill="#63B97D"
          opacity="0.85"
        />
        {/* Leaf vein */}
        <path
          d="M15.5 35.5C21.5 29 27.5 22.8 33.2 17"
          stroke="#CBEAD2"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        {/* Signature orange "+" symbol */}
        <path
          d="M36.5 26V40M29.5 33H43.5"
          stroke="#F26A1B"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Soft yellow wellness highlight */}
        <circle cx="42" cy="17" r="3.2" fill="#F6C85F" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`${dimensions.emporio} font-semibold uppercase tracking-[0.26em] ${
            isDarkBg ? 'text-[#CBEAD2]' : 'text-[#1F6B3B]'
          }`}
        >
          Empório
        </span>
        <span className={`${dimensions.main} font-extrabold tracking-tight flex items-center gap-1`}>
          <span className="text-[#F26A1B]">+</span>
          <span
            className="bg-gradient-to-r from-[#F26A1B] via-[#FF8533] to-[#E55B0D] bg-clip-text text-transparent"
          >
            Saudável
          </span>
        </span>
      </div>
    </div>
  )
}
