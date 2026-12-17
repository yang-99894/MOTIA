import type { Transition, Variants } from 'framer-motion'

/**
 * CREAM STUDIO — Unified Organic Motion Language
 *
 * 1. SPRING_SNAPPY: Crisp tactile studio controls & panel transitions
 * 2. SPRING_PAPER: Physical paper settle with subtle inertia
 * 3. JELLY_HOVER / JELLY_DROP: Asymmetric squash & stretch for stickers/decor
 * 4. FLOATING_AMBIENT: Gentle staggered float ONLY for idle decorative accents
 * 5. WORKSPACE_TRANSITION: Organic morph/fade between studio modes
 */

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 30,
  mass: 0.75,
}

export const SPRING_PAPER: Transition = {
  type: 'spring',
  stiffness: 290,
  damping: 24,
  mass: 0.9,
}

export const JELLY_TAP = {
  scaleX: [1, 1.12, 0.94, 1.03, 1],
  scaleY: [1, 0.89, 1.07, 0.98, 1],
  transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
}

export const JELLY_HOVER = {
  scaleX: [1, 1.07, 0.97, 1.02],
  scaleY: [1, 0.94, 1.04, 1.0],
  rotate: [0, -2, 1.5, 0],
  transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] as const },
}

export const WORKSPACE_VARIANTS: Variants = {
  initial: { opacity: 0, y: 8, scale: 0.992 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -6,
    scale: 0.995,
    transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
  },
}

export const DRAWER_VARIANTS: Variants = {
  initial: { opacity: 0, x: -10 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    x: -8,
    transition: { duration: 0.14 },
  },
}

export const floatingAmbient = (delay = 0, amplitude = 5, duration = 4.6) => ({
  y: [0, -amplitude, 0],
  rotate: [-1.2, 1.2, -1.2],
  transition: {
    duration,
    delay,
    repeat: Infinity,
    ease: 'easeInOut' as const,
  },
})
