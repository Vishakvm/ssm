'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Eye, Compass } from 'lucide-react';

/* ─── Data ──────────────────────────────────────────── */
const MISSION = {
  label: 'Mission',
  tag: 'Our Mission',
  Icon: Compass,
  color: '#E84399',
  rgb: '232,67,153',
  gradient: 'linear-gradient(150deg, #E84399 0%, #C42878 100%)',
  quote: 'Transforming Lives Through Expertise',
  body: 'Delivering medical excellence with cutting-edge technology and human compassion — empowering every patient with the best possible outcome, every single time.',
};

const VISION = {
  label: 'Vision',
  tag: 'Our Vision',
  Icon: Eye,
  color: '#45C8C0',
  rgb: '69,200,192',
  gradient: 'linear-gradient(150deg, #45C8C0 0%, #2BA8A0 100%)',
  quote: 'Fostering Health Equity Through Affordable Excellence',
  body: 'Creating universal access to exceptional healthcare — where every patient, regardless of background, receives world-class treatment with dignity and compassion.',
};

/* ─── Pulse rings ────────────────────────────────────── */
function PulseRings({ rgb }: { rgb: string }) {
  return (
    <>
      {[0, 1, 2].map(i => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            inset: -(i + 1) * 14,
            borderRadius: '50%',
            border: `1px solid rgba(${rgb}, ${0.35 - i * 0.1})`,
            pointerEvents: 'none',
          }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: i * 1.1, ease: 'easeInOut' }}
        />
      ))}
    </>
  );
}

/* ─── Orb circle ─────────────────────────────────────── */
function Orb({
  data, inView, delay, floatDir,
}: {
  data: typeof MISSION; inView: boolean; delay: number; floatDir: 1 | -1;
}) {
  const { Icon, rgb, gradient, label, tag } = data;

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0, rotate: -15 }}
      animate={inView ? { scale: 1, opacity: 1, rotate: 0 } : {}}
      transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ position: 'relative', width: 220, height: 220, flexShrink: 0 }}
    >
      {/* Continuous float */}
      <motion.div
        animate={{ y: [0, floatDir * -14, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: delay * 0.5 }}
        style={{ position: 'relative', width: '100%', height: '100%' }}
      >
        {/* Pulse rings */}
        <PulseRings rgb={rgb} />

        {/* Main orb */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          background: gradient,
          boxShadow: `0 20px 60px rgba(${rgb}, 0.45), 0 4px 16px rgba(${rgb}, 0.3), inset 0 1px 0 rgba(255,255,255,0.25)`,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 8,
          overflow: 'hidden',
        }}>
          {/* Glass shine */}
          <div style={{
            position: 'absolute', top: 0, left: '15%', right: '15%', height: '45%',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, transparent 100%)',
            borderRadius: '0 0 100% 100%',
            pointerEvents: 'none',
          }} />

          {/* Icon */}
          <Icon size={44} color="white" strokeWidth={1.5} />

          {/* Label */}
          <span style={{
            fontFamily: 'Clash Display, sans-serif', fontWeight: 700,
            fontSize: 22, color: 'white', letterSpacing: '-0.02em',
            textShadow: '0 1px 8px rgba(0,0,0,0.15)',
          }}>{label}</span>

          {/* Tag */}
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: 8,
            color: 'rgba(255,255,255,0.6)', letterSpacing: '0.15em',
            textTransform: 'uppercase',
          }}>{tag}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Text block ─────────────────────────────────────── */
function OrbText({
  data, inView, delay, align,
}: {
  data: typeof MISSION; inView: boolean; delay: number; align: 'left' | 'right';
}) {
  const { color, quote, body } = data;
  return (
    <div style={{ flex: 1, textAlign: align }}>
      {/* Quote */}
      <div style={{ overflow: 'hidden', marginBottom: 14 }}>
        <motion.h3
          initial={{ y: '110%' }}
          animate={inView ? { y: '0%' } : {}}
          transition={{ duration: 0.9, delay: delay + 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'Clash Display, sans-serif', fontWeight: 700,
            fontSize: 'clamp(1.15rem, 2vw, 1.55rem)',
            color: '#111218', lineHeight: 1.22, letterSpacing: '-0.02em', margin: 0,
          }}
        >
          <span style={{
            color, marginRight: 6, fontSize: '1.8em', lineHeight: 0.5,
            verticalAlign: 'sub', fontFamily: 'Georgia, serif',
          }}>&ldquo;</span>
          {quote}
        </motion.h3>
      </div>

      {/* Body */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: delay + 0.3, ease: 'easeOut' }}
        style={{
          color: '#6B7280', lineHeight: 1.78,
          fontSize: 'clamp(0.84rem, 1.1vw, 0.94rem)', margin: 0,
        }}
      >
        {body}
      </motion.p>

      {/* Accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay: delay + 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          height: 2, width: 56, marginTop: 20,
          background: `linear-gradient(90deg, ${color}, transparent)`,
          transformOrigin: align === 'left' ? 'left' : 'right',
          marginLeft: align === 'right' ? 'auto' : 0,
        }}
      />
    </div>
  );
}

/* ─── Desktop SVG Connector (horizontal S-curve) ─────── */
function Connector({ inView }: { inView: boolean }) {
  const PATH = 'M 110 0 C 110 70 890 30 890 100';
  return (
    <div style={{ position: 'relative', height: 100, margin: '0 0' }}>
      <svg
        viewBox="0 0 1000 100"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="vm-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={MISSION.color} stopOpacity="0.5" />
            <stop offset="100%" stopColor={VISION.color} stopOpacity="0.5" />
          </linearGradient>
        </defs>

        <path id="vm-connector" d={PATH} fill="none" />
        <path d={PATH} fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="1.5" strokeDasharray="6 5" />

        <motion.path
          d={PATH}
          fill="none"
          stroke="url(#vm-grad)"
          strokeWidth="2"
          strokeDasharray="8 5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 1.8, delay: 0.4, ease: 'easeInOut' }}
        />

        <motion.circle r="5" fill={MISSION.color}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: [0, 1, 1, 0] } : { opacity: 0 }}
          transition={{ duration: 2.5, repeat: Infinity, delay: 1.2, times: [0, 0.1, 0.9, 1] }}
        >
          <animateMotion dur="2.5s" repeatCount="indefinite" begin="1.2s">
            <mpath href="#vm-connector" />
          </animateMotion>
        </motion.circle>

        <motion.circle r="4" fill={VISION.color}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: [0, 1, 1, 0] } : { opacity: 0 }}
          transition={{ duration: 3, repeat: Infinity, delay: 2.4, times: [0, 0.1, 0.9, 1] }}
        >
          <animateMotion dur="3s" repeatCount="indefinite" begin="2.4s" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
            <mpath href="#vm-connector" />
          </animateMotion>
        </motion.circle>
      </svg>
    </div>
  );
}

/* ─── Mobile SVG Connector (vertical curve) ──────────── */
function MobileConnector({ inView }: { inView: boolean }) {
  // Slight S-curve going top-center → bottom-center
  const PATH = 'M 50 0 C 80 25 20 55 50 80';
  return (
    <div style={{ position: 'relative', height: 80, display: 'flex', justifyContent: 'center' }}>
      <svg
        viewBox="0 0 100 80"
        width="100"
        height="80"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="vm-grad-m" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={MISSION.color} stopOpacity="0.5" />
            <stop offset="100%" stopColor={VISION.color} stopOpacity="0.5" />
          </linearGradient>
        </defs>

        <path id="vm-connector-m" d={PATH} fill="none" />
        <path d={PATH} fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="1.5" strokeDasharray="5 4" />

        <motion.path
          d={PATH}
          fill="none"
          stroke="url(#vm-grad-m)"
          strokeWidth="2"
          strokeDasharray="7 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 1.4, delay: 0.3, ease: 'easeInOut' }}
        />

        <motion.circle r="4" fill={MISSION.color}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: [0, 1, 1, 0] } : { opacity: 0 }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.8, times: [0, 0.1, 0.9, 1] }}
        >
          <animateMotion dur="2s" repeatCount="indefinite" begin="0.8s">
            <mpath href="#vm-connector-m" />
          </animateMotion>
        </motion.circle>

        <motion.circle r="3" fill={VISION.color}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: [0, 1, 1, 0] } : { opacity: 0 }}
          transition={{ duration: 2.4, repeat: Infinity, delay: 1.8, times: [0, 0.1, 0.9, 1] }}
        >
          <animateMotion dur="2.4s" repeatCount="indefinite" begin="1.8s" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
            <mpath href="#vm-connector-m" />
          </animateMotion>
        </motion.circle>
      </svg>
    </div>
  );
}

/* ─── Section ────────────────────────────────────────── */
export default function VisionMission() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <>
      <section
        ref={ref}
        style={{
          position: 'relative', background: '#F8F7F5',
          paddingBlock: 'clamp(48px, 6vw, 80px)', overflow: 'hidden',
        }}
      >
        {/* Dot grid texture */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.055) 1px, transparent 1px)',
          backgroundSize: '28px 28px', opacity: 0.45,
        }} />

        {/* Soft color wash */}
        <div style={{ position: 'absolute', top: '-20%', left: '-10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(232,67,153,0.07) 0%, transparent 65%)', filter: 'blur(80px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(69,200,192,0.08) 0%, transparent 65%)', filter: 'blur(80px)', pointerEvents: 'none' }} />

        <div style={{
          maxWidth: 1100, margin: '0 auto',
          paddingInline: 'clamp(20px, 6vw, 80px)',
          position: 'relative', zIndex: 1,
        }}>

          {/* ── Desktop layout ── */}
          <div className="vm-desktop">
            <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(32px, 5vw, 64px)' }}>
              <Orb data={MISSION} inView={inView} delay={0.1} floatDir={1} />
              <OrbText data={MISSION} inView={inView} delay={0.3} align="left" />
            </div>

            <Connector inView={inView} />

            <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(32px, 5vw, 64px)' }}>
              <OrbText data={VISION} inView={inView} delay={0.5} align="right" />
              <Orb data={VISION} inView={inView} delay={0.35} floatDir={-1} />
            </div>
          </div>

          {/* ── Mobile layout ── */}
          <div className="vm-mobile">
            {[MISSION, VISION].map((data, i) => (
              <div key={data.label}>
                <motion.div
                  initial={{ opacity: 0, y: 32 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: i * 0.3, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center',
                    gap: 24, textAlign: 'center',
                    padding: '32px 20px',
                    background: 'white', borderRadius: 20,
                    boxShadow: `0 4px 24px rgba(${data.rgb}, 0.12), 0 1px 4px rgba(0,0,0,0.05)`,
                    border: `1px solid rgba(${data.rgb}, 0.18)`,
                  }}
                >
                  {/* Small orb */}
                  <div style={{
                    width: 80, height: 80, borderRadius: '50%',
                    background: data.gradient,
                    boxShadow: `0 12px 40px rgba(${data.rgb}, 0.4)`,
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center', gap: 4,
                  }}>
                    <data.Icon size={32} color="white" strokeWidth={1.5} />
                    <span style={{ fontFamily: 'Clash Display, sans-serif', fontWeight: 700, fontSize: 14, color: 'white' }}>{data.label}</span>
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'Clash Display, sans-serif', fontWeight: 700, fontSize: 18, color: '#111218', marginBottom: 10, letterSpacing: '-0.02em' }}>{data.quote}</h3>
                    <p style={{ color: '#6B7280', lineHeight: 1.72, fontSize: 14 }}>{data.body}</p>
                  </div>
                </motion.div>

                {/* Connector between Mission and Vision cards */}
                {i === 0 && <MobileConnector inView={inView} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .vm-desktop { display: none; }
        .vm-mobile  { display: flex; flex-direction: column; }
        @media (min-width: 768px) {
          .vm-desktop { display: block; }
          .vm-mobile  { display: none; }
        }
      `}</style>
    </>
  );
}
