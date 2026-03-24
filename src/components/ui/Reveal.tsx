'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/* ─── Variant definitions ───────────────────────── */
export type RevealVariant = 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight' | 'scale' | 'blur' | 'fade';

const hidden: Record<RevealVariant, Record<string, number | string>> = {
  fadeUp:    { opacity: 0, y: 48 },
  fadeDown:  { opacity: 0, y: -36 },
  fadeLeft:  { opacity: 0, x: -48 },
  fadeRight: { opacity: 0, x: 48 },
  scale:     { opacity: 0, scale: 0.88 },
  blur:      { opacity: 0, filter: 'blur(12px)', y: 16 },
  fade:      { opacity: 0 },
};

const visible: Record<RevealVariant, Record<string, number | string>> = {
  fadeUp:    { opacity: 1, y: 0 },
  fadeDown:  { opacity: 1, y: 0 },
  fadeLeft:  { opacity: 1, x: 0 },
  fadeRight: { opacity: 1, x: 0 },
  scale:     { opacity: 1, scale: 1 },
  blur:      { opacity: 1, filter: 'blur(0px)', y: 0 },
  fade:      { opacity: 1 },
};

/* ─── Reveal ─────────────────────────────────────
   Wraps any element and animates it on scroll.
   Always renders a motion.div — keep semantic
   HTML inside as children.
─────────────────────────────────────────────────── */
interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  /** How much of element must be visible before triggering (0–1) */
  threshold?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function Reveal({
  children,
  variant = 'fadeUp',
  delay = 0,
  duration = 0.8,
  threshold = 0.1,
  className,
  style,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: threshold });

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={hidden[variant]}
      animate={inView ? visible[variant] : hidden[variant]}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ─── StaggerReveal ──────────────────────────────
   Wrap a list — children animate in one by one.
   Pair with <StaggerItem> for each child.
─────────────────────────────────────────────────── */
interface StaggerRevealProps {
  children: React.ReactNode;
  stagger?: number;
  delayChildren?: number;
  threshold?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function StaggerReveal({
  children,
  stagger = 0.1,
  delayChildren = 0,
  threshold = 0.1,
  className,
  style,
}: StaggerRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: threshold });

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        hidden:  {},
        visible: { transition: { staggerChildren: stagger, delayChildren } },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ─── StaggerItem ────────────────────────────────
   Direct child of <StaggerReveal>.
─────────────────────────────────────────────────── */
interface StaggerItemProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function StaggerItem({
  children,
  variant = 'fadeUp',
  duration = 0.7,
  className,
  style,
}: StaggerItemProps) {
  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden:  hidden[variant],
        visible: {
          ...visible[variant],
          transition: { duration, ease: [0.16, 1, 0.3, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
