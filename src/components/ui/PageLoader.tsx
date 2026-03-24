'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/*
 * ECG path — 600×80 viewBox
 * Two full cycles: flat → P wave → QRS complex → T wave → flat
 * Baseline y=40, spike peak y=5, S trough y=66
 */
const ECG =
  'M0,40 L28,40 ' +
  'C33,40 38,29 50,29 C62,29 67,40 78,40 ' +           // P wave 1
  'L98,40 L102,45 L107,5 L112,66 L117,40 ' +            // QRS 1
  'C127,38 132,25 144,25 C156,25 160,38 167,40 ' +       // T wave 1
  'L232,40 ' +
  'C237,40 242,29 254,29 C266,29 271,40 282,40 ' +       // P wave 2
  'L302,40 L306,45 L311,5 L316,66 L321,40 ' +            // QRS 2
  'C331,38 336,25 348,25 C360,25 364,38 371,40 ' +       // T wave 2
  'L600,40';

export default function PageLoader() {
  const [visible, setVisible]   = useState(true);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    Promise.all([
      document.fonts.ready,
      new Promise<void>(r => setTimeout(r, 2400)),
    ]).then(() => setVisible(false));
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed', inset: 0, zIndex: 99999,
            background: '#09090F',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            /* ECG monitor grid */
            backgroundImage: [
              'linear-gradient(rgba(69,200,192,0.04) 1px, transparent 1px)',
              'linear-gradient(90deg, rgba(69,200,192,0.04) 1px, transparent 1px)',
            ].join(', '),
            backgroundSize: '48px 48px',
          }}
        >
          {/* Screen vignette */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)',
          }} />

          {/* ECG container */}
          <div style={{
            position: 'relative', zIndex: 1,
            width: 'min(600px, 88vw)',
            /* Fade left and right edges */
            WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)',
            maskImage: 'linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)',
          }}>
            <svg
              viewBox="0 0 600 80"
              width="100%"
              style={{ display: 'block', overflow: 'visible' }}
            >
              <defs>
                <filter id="lg" x="-20%" y="-80%" width="140%" height="260%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="lg2" x="-20%" y="-80%" width="140%" height="260%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                  </feMerge>
                </filter>
              </defs>

              {/* Ghost dim baseline */}
              <path
                d={ECG}
                fill="none"
                stroke="rgba(69,200,192,0.08)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Outer soft glow layer */}
              <motion.path
                d={ECG}
                fill="none"
                stroke="rgba(69,200,192,0.35)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#lg2)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.2, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
              />

              {/* Main bright line */}
              <motion.path
                d={ECG}
                fill="none"
                stroke="#45C8C0"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#lg)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.2, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
                onAnimationComplete={() => setComplete(true)}
              />
            </svg>

            {/* Blinking cursor dot at right end after draw */}
            {complete && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.7, repeat: Infinity }}
                style={{
                  position: 'absolute',
                  right: '5%', top: '50%',
                  transform: 'translate(50%, -50%)',
                  width: 8, height: 8, borderRadius: '50%',
                  background: '#45C8C0',
                  boxShadow: '0 0 10px 3px rgba(69,200,192,0.6)',
                }}
              />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
