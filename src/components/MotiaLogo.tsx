import React from 'react'

interface MotiaLogoProps {
  compact?: boolean
  className?: string
}

/**
 * MOTIA CREATIVE — Custom Geometric Brand Wordmark
 * Features the signature twin-arch geometric "M" paired with clean geometric "OTIA"
 * and wide-tracked "CREATIVE" subtitle.
 */
export const MotiaLogo: React.FC<MotiaLogoProps> = ({ compact = false, className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <svg
        viewBox="0 0 184 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? 'h-7 w-auto' : 'h-9 w-auto'}
        aria-label="MOTIA CREATIVE"
      >
        {/* Signature twin-arch geometric M */}
        <path
          d="M5 31 C7 18, 10 9, 13 6 C18 9, 23 17, 26 25 C29 17, 34 9, 39 6 C42 9, 45 18, 47 31"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 30 C13 18, 20 15, 26 15 C32 15, 39 18, 46 30"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M21 15 L26 26 L31 15"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.72"
        />

        {/* Geometric O */}
        <circle cx="71" cy="18.5" r="12" stroke="currentColor" strokeWidth="2.6" />

        {/* Geometric T */}
        <path
          d="M95 7 H119 M107 7 V30.5"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Geometric I */}
        <path d="M132 7 V30.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />

        {/* Geometric A */}
        <path
          d="M145 30.5 L157.5 7 L170 30.5 M149.5 22.5 H165.5"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Sub-label CREATIVE */}
        {!compact && (
          <text
            x="92"
            y="47"
            textAnchor="middle"
            fill="currentColor"
            opacity="0.65"
            fontFamily="Inter, 'Space Grotesk', sans-serif"
            fontSize="9.5"
            fontWeight="500"
            letterSpacing="6.5"
          >
            CREATIVE
          </text>
        )}
      </svg>
    </span>
  )
}

/** Standalone Twin-Star Logo Mark (from MOTIA Brand Sheet) */
export const MotiaMark: React.FC<{ className?: string }> = ({ className = 'h-5 w-8' }) => (
  <svg viewBox="0 0 64 32" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18 3 C20 11, 24 14, 32 16 C24 18, 20 21, 18 29 C16 21, 12 18, 4 16 C12 14, 16 11, 18 3 Z" />
    <path d="M46 3 C48 11, 52 14, 60 16 C52 18, 48 21, 46 29 C44 21, 40 18, 32 16 C40 14, 44 11, 46 3 Z" />
  </svg>
)
