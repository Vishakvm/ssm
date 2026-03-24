'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useAppointment } from '@/context/AppointmentContext';

const PHOTO = 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80';

export default function CTASection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const { open } = useAppointment();

  return (
    <section
      ref={ref}
      style={{ position: 'relative', overflow: 'hidden', minHeight: 300 }}
    >
      {/* Background photo */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url(${PHOTO})`,
        backgroundSize: 'cover', backgroundPosition: 'center 40%',
      }} />

      {/* Brand overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(100deg, rgba(9,9,15,0.88) 0%, rgba(29,100,95,0.82) 50%, rgba(9,9,15,0.80) 100%)',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 1,
        maxWidth: 1200, margin: '0 auto',
        paddingInline: 'clamp(24px,6vw,80px)',
        paddingBlock: 'clamp(52px,7vw,88px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 40,
        flexWrap: 'wrap',
      }}>

        {/* Left — label + headline */}
        <div style={{ flex: '1 1 420px' }}>

          {/* ECG wave mark */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: 10 }}
          >
            <svg width="52" height="20" viewBox="0 0 52 20" fill="none">
              <polyline
                points="0,10 8,10 12,2 16,18 20,10 28,10 32,2 36,18 40,10 52,10"
                stroke="rgba(69,200,192,0.9)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" fill="none"
              />
            </svg>
          </motion.div>

          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              fontFamily: 'var(--font-mono)', fontSize: 11,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.65)', margin: '0 0 14px',
            }}
          >
            Book a Consultation
          </motion.p>

          {/* Headline */}
          <div style={{ overflow: 'hidden' }}>
            <motion.h2
              initial={{ y: '105%' }}
              animate={inView ? { y: '0%' } : {}}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: 'Clash Display, sans-serif', fontWeight: 700,
                fontSize: 'clamp(1.9rem, 3.8vw, 3.2rem)',
                color: 'white', lineHeight: 1.1,
                letterSpacing: '-0.02em', margin: 0,
              }}
            >
              We're here for you,{' '}
              <span style={{ color: 'var(--color-teal)' }}>every step</span>{' '}
              of the way.
            </motion.h2>
          </div>
        </div>

        {/* Right — CTA button */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{ flexShrink: 0 }}
        >
          <motion.button
            onClick={open}
            whileHover={{ background: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              padding: '18px 48px',
              border: '2px solid rgba(255,255,255,0.85)',
              borderRadius: 0,
              color: 'white', background: 'transparent',
              fontFamily: 'Clash Display, sans-serif', fontWeight: 600,
              fontSize: 'clamp(1rem, 1.5vw, 1.15rem)',
              letterSpacing: '0.02em', cursor: 'pointer',
              transition: 'background 0.25s',
              whiteSpace: 'nowrap',
            }}
          >
            Book Appointment
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
}
