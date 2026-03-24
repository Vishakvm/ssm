'use client';

import { useRef, useEffect, useState } from 'react';
import { useInView } from 'framer-motion';
import { Shield, Clock, Microscope, Users, Award, HeartHandshake } from 'lucide-react';
import Reveal, { StaggerReveal, StaggerItem } from '@/components/ui/Reveal';

/* ─── Stats ──────────────────────────────────────────── */
const STATS = [
  { value: 20, suffix: '+', label: 'Years of Excellence' },
  { value: 50, suffix: '+', label: 'Expert Specialists' },
  { value: 15, suffix: 'k+', label: 'Patients Treated' },
  { value: 98, suffix: '%', label: 'Patient Satisfaction' },
];

/* ─── Reasons ────────────────────────────────────────── */
const REASONS = [
  {
    icon: Award,
    color: '#45C8C0', rgb: '69,200,192',
    title: 'NABH Accredited',
    desc: 'Nationally recognised quality standards — every process, every protocol, every patient held to the highest benchmark.',
  },
  {
    icon: Clock,
    color: '#E84399', rgb: '232,67,153',
    title: '24 / 7 Emergency Care',
    desc: 'Our trauma and emergency team never sleeps. Round-the-clock critical care, always ready.',
  },
  {
    icon: Microscope,
    color: '#9B5DE5', rgb: '155,93,229',
    title: 'Advanced Diagnostics',
    desc: 'High-resolution MRI, CT, digital X-ray, and in-house pathology — accurate answers, faster.',
  },
  {
    icon: Users,
    color: '#F59E0B', rgb: '245,158,11',
    title: '50+ Specialists',
    desc: 'Experienced consultants across every major specialty, working together for your complete care.',
  },
  {
    icon: HeartHandshake,
    color: '#10B981', rgb: '16,185,129',
    title: 'Patient-First Philosophy',
    desc: 'Personalised care plans, clear communication, and respect for your time — because you\'re not just a case number.',
  },
  {
    icon: Shield,
    color: '#F97316', rgb: '249,115,22',
    title: 'Transparent Pricing',
    desc: 'No hidden costs. Itemised billing, clear estimates, and insurance-friendly processes at every step.',
  },
];

/* ─── Animated counter ───────────────────────────────── */
function Counter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
    const step = 16;
    const increment = value / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) { setDisplay(value); clearInterval(timer); }
      else setDisplay(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [inView, value]);

  return <>{display}{suffix}</>;
}

/* ─── Section ────────────────────────────────────────── */
export default function WhyUs() {
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.4 });

  return (
    <section style={{
      position: 'relative',
      background: '#09090F',
      paddingBlock: 'clamp(64px, 9vw, 110px)',
      overflow: 'hidden',
    }}>

      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }} />

      {/* Top brand gradient line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(69,200,192,0.4) 40%, rgba(232,67,153,0.4) 60%, transparent)',
      }} />

      {/* Ambient glow */}
      <div style={{
        position: 'absolute', top: '-20%', right: '-10%',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(69,200,192,0.06) 0%, transparent 65%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-10%', left: '-5%',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(155,93,229,0.05) 0%, transparent 65%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: 1200, margin: '0 auto',
        paddingInline: 'clamp(20px,6vw,80px)',
        position: 'relative', zIndex: 1,
      }}>

        {/* ── Header ── */}
        <div style={{ marginBottom: 'clamp(48px,6vw,72px)' }}>
          <Reveal variant="fadeDown">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 24, height: 1, background: 'var(--color-teal)' }} />
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 10,
                letterSpacing: '0.22em', textTransform: 'uppercase',
                color: 'var(--color-teal)',
              }}>Why Choose SSM</span>
              <div style={{ width: 24, height: 1, background: 'var(--color-teal)' }} />
            </div>
          </Reveal>

          <Reveal variant="fadeUp" delay={0.1}>
            <h2 style={{
              fontFamily: 'Clash Display, sans-serif', fontWeight: 700,
              fontSize: 'clamp(2rem, 4.5vw, 3.8rem)',
              color: 'white', lineHeight: 1.08,
              letterSpacing: '-0.02em', margin: '0 0 16px',
              maxWidth: 640,
            }}>
              Care you can{' '}
              <span style={{
                background: 'var(--gradient-brand)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>trust, every time.</span>
            </h2>
          </Reveal>

          <Reveal variant="fade" delay={0.2}>
            <p style={{
              color: 'rgba(255,255,255,0.45)', fontSize: 'clamp(0.9rem,1.3vw,1.05rem)',
              lineHeight: 1.75, maxWidth: 520, margin: 0,
            }}>
              For over two decades, SSM has been Hassan's most trusted multi-speciality hospital —
              combining clinical expertise with compassionate, patient-centred care.
            </p>
          </Reveal>
        </div>

        {/* ── Stats row ── */}
        <div ref={statsRef} style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '1px',
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 20,
          overflow: 'hidden',
          marginBottom: 'clamp(40px,5vw,64px)',
        }} className="stats-grid">
          {STATS.map((s, i) => (
            <div key={i} style={{
              padding: 'clamp(24px,3vw,36px)',
              background: '#09090F',
              position: 'relative',
            }}>
              {/* Subtle accent line top */}
              <div style={{
                position: 'absolute', top: 0, left: '20%', right: '20%', height: 1,
                background: i < 2
                  ? 'linear-gradient(90deg, transparent, rgba(69,200,192,0.3), transparent)'
                  : 'linear-gradient(90deg, transparent, rgba(232,67,153,0.3), transparent)',
              }} />

              <div style={{
                fontFamily: 'Clash Display, sans-serif', fontWeight: 700,
                fontSize: 'clamp(2.2rem, 4vw, 3.6rem)',
                lineHeight: 1, letterSpacing: '-0.03em',
                background: 'var(--gradient-brand)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                marginBottom: 6,
              }}>
                <Counter value={s.value} suffix={s.suffix} inView={statsInView} />
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 10,
                letterSpacing: '0.15em', textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.4)',
              }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* ── Reasons grid ── */}
        <StaggerReveal stagger={0.08} delayChildren={0.1} threshold={0.1}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: 16,
          }}
          className="reasons-grid"
        >
          {REASONS.map((r) => {
            const Icon = r.icon;
            return (
              <StaggerItem key={r.title} variant="fadeUp">
                <div style={{
                  padding: 'clamp(20px,2.5vw,28px)',
                  borderRadius: 18,
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  display: 'flex', gap: 18, alignItems: 'flex-start',
                  transition: 'border-color 0.3s, background 0.3s',
                  height: '100%',
                }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = `rgba(${r.rgb},0.3)`;
                    (e.currentTarget as HTMLDivElement).style.background = `rgba(${r.rgb},0.04)`;
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.07)';
                    (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.03)';
                  }}
                >
                  {/* Icon */}
                  <div style={{
                    width: 48, height: 48, borderRadius: 14, flexShrink: 0,
                    background: `rgba(${r.rgb},0.1)`,
                    border: `1px solid rgba(${r.rgb},0.2)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={22} style={{ color: r.color }} strokeWidth={1.5} />
                  </div>

                  {/* Text */}
                  <div>
                    <h3 style={{
                      fontFamily: 'Clash Display, sans-serif', fontWeight: 600,
                      fontSize: 'clamp(1rem,1.4vw,1.15rem)',
                      color: 'white', margin: '0 0 6px',
                      letterSpacing: '-0.01em',
                    }}>{r.title}</h3>
                    <p style={{
                      color: 'rgba(255,255,255,0.45)', fontSize: 14,
                      lineHeight: 1.7, margin: 0,
                    }}>{r.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>

      {/* Bottom brand gradient line */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(155,93,229,0.3) 40%, rgba(69,200,192,0.3) 60%, transparent)',
      }} />

      <style>{`
        @media (min-width: 600px) {
          .stats-grid  { grid-template-columns: repeat(4, 1fr) !important; }
          .reasons-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (min-width: 1024px) {
          .reasons-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
