import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export const InstagramIcon: React.FC<{ className?: string }> = ({
  className = 'h-4 w-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

export const LeafAccent: React.FC<{
  className?: string
  color?: string
  flip?: boolean
}> = ({ className = '', color = '#2A874D', flip = false }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    aria-hidden="true"
    className={`${flip ? '-scale-x-100' : ''} ${className}`}
  >
    <path
      d="M18 98C18 52 50 18 102 18C102 68 68 98 18 98Z"
      fill={color}
      fillOpacity="0.16"
      stroke={color}
      strokeOpacity="0.35"
      strokeWidth="1.5"
    />
    <path
      d="M22 94C46 68 72 44 96 24"
      stroke={color}
      strokeOpacity="0.45"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M44 72C44 58 49 49 59 44M62 56C72 56 80 51 86 43"
      stroke={color}
      strokeOpacity="0.32"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
)

export const SectionEyebrow: React.FC<{
  children: React.ReactNode
  dark?: boolean
}> = ({ children, dark = false }) => (
  <div
    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] ${
      dark
        ? 'bg-white/10 text-[#F6C85F] border border-white/15'
        : 'bg-[#1F6B3B]/10 text-[#1F6B3B] border border-[#1F6B3B]/15'
    }`}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-[#F26A1B]" />
    {children}
  </div>
)

export const RevealBlock: React.FC<{
  children: React.ReactNode
  delay?: number
  className?: string
  y?: number
}> = ({ children, delay = 0, className = '', y = 24 }) => {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
