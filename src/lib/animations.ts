import type { Variants } from 'framer-motion';

/* ─── Framer Motion Variants ─────────────────────────────────── */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const staggerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

export const clipReveal: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: {
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
  },
};

export const pageTransition: Variants = {
  initial: { clipPath: 'inset(100% 0 0 0)' },
  animate: { clipPath: 'inset(0% 0 0 0)', transition: { duration: 0.6, ease: [0.87, 0, 0.13, 1] } },
  exit:    { clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.5, ease: [0.87, 0, 0.13, 1] } },
};

/* ─── GSAP Default Configs ───────────────────────────────────── */

export const gsapEase = {
  outExpo:  'expo.out',
  inExpo:   'expo.in',
  inOutExp: 'expo.inOut',
  elastic:  'elastic.out(1, 0.5)',
  back:     'back.out(1.7)',
};

export const gsapDefaults = {
  duration: 1,
  ease: gsapEase.outExpo,
};
