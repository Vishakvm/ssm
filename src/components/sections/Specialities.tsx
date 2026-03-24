'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  Heart, Zap, Activity, Baby, Eye, Scissors, Shield, Microscope, ArrowRight,
  ChevronUp, ChevronDown,
} from 'lucide-react';

import Reveal from '@/components/ui/Reveal';

/* ─── Data ──────────────────────────────────────────── */
interface Spec {
  num: string; name: string; sub: string; desc: string;
  icon: LucideIcon; color: string; rgb: string; img: string;
}

const SPECS: Spec[] = [
  { num: '01', name: 'Cardiology', sub: 'Heart & Vascular', desc: 'Advanced cardiac care — from diagnosis to intervention — for every stage of heart health.', icon: Heart, color: '#E84399', rgb: '232,67,153', img: 'https://images.unsplash.com/photo-WIKCEnIYNuI?auto=format&fit=crop&w=800&q=80' },
  { num: '02', name: 'Neurology', sub: 'Brain & Spine', desc: 'Expert neurological evaluation and treatment for brain, spine, and nerve conditions.', icon: Zap, color: '#9B5DE5', rgb: '155,93,229', img: 'https://images.unsplash.com/photo-X_tBkG0U9yM?auto=format&fit=crop&w=800&q=80' },
  { num: '03', name: 'Orthopaedics', sub: 'Bones & Joints', desc: 'Precision surgery and rehabilitation for fractures, joint replacements, and sports injuries.', icon: Activity, color: '#45C8C0', rgb: '69,200,192', img: 'https://images.unsplash.com/photo-z5P_4ZRjrwU?auto=format&fit=crop&w=800&q=80' },
  { num: '04', name: 'Paediatrics', sub: 'Child Healthcare', desc: 'Comprehensive child health services — from newborn care to adolescent medicine.', icon: Baby, color: '#F59E0B', rgb: '245,158,11', img: 'https://images.unsplash.com/photo-QY8-IuUV3wk?auto=format&fit=crop&w=800&q=80' },
  { num: '05', name: 'Ophthalmology', sub: 'Eye & Vision', desc: 'Complete eye care including cataract surgery, glaucoma treatment, and vision correction.', icon: Eye, color: '#10B981', rgb: '16,185,129', img: 'https://images.unsplash.com/photo-NzjSwGLhY5U?auto=format&fit=crop&w=800&q=80' },
  { num: '06', name: 'General Surgery', sub: 'Surgical Excellence', desc: 'Minimally invasive and open surgical procedures with world-class precision and safety standards.', icon: Scissors, color: '#F97316', rgb: '249,115,22', img: 'https://images.unsplash.com/photo-NPP0qXVIGDQ?auto=format&fit=crop&w=800&q=80' },
  { num: '07', name: 'Gynaecology', sub: "Women's Health", desc: "Dedicated care for women's reproductive health, maternal medicine, and wellness across all ages.", icon: Shield, color: '#EC4899', rgb: '236,72,153', img: 'https://images.unsplash.com/photo-a7310EeDlSo?auto=format&fit=crop&w=800&q=80' },
  { num: '08', name: 'Diagnostics', sub: 'Imaging & Lab', desc: 'High-resolution imaging, pathology, and diagnostic services for accurate, fast results.', icon: Microscope, color: '#3B82F6', rgb: '59,130,246', img: 'https://images.unsplash.com/photo-tFkXIxtYVjw?auto=format&fit=crop&w=800&q=80' },
];

const ITEM_H = 76;  // height of each drum slot in px
const VISIBLE = 7;   // slots rendered (active + 2 above + 2 below + 1 buffer each side)
const DRUM_H = ITEM_H * VISIBLE;            // 532 px
const CENTER_Y = (DRUM_H - ITEM_H) / 2;       // top-edge y of active item = 228 px
const BTN_PAIR = 70;                           // ↑ + gap + ↓ total height
const ARROW_PT = CENTER_Y + (ITEM_H - BTN_PAIR) / 2; // aligns buttons to active-item center

/* ─── Preview Card ──────────────────────────────────── */
function PreviewCard({ spec }: { spec: Spec }) {
  const Icon = spec.icon;
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={spec.num}
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -18, scale: 0.97 }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        style={{
          borderRadius: 24, overflow: 'hidden',
          boxShadow: `0 24px 64px rgba(${spec.rgb},0.18), 0 4px 16px rgba(0,0,0,0.06)`,
          border: `1px solid rgba(${spec.rgb},0.15)`,
        }}
      >
        {/* Dark gradient header */}
        <div style={{
          position: 'relative',
          background: '#09090F',
          padding: '40px 36px 32px', overflow: 'hidden',
        }}>
          {/* Blurred background image — base layer */}
          <motion.div
            key={spec.num + '-bg'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            style={{
              position: 'absolute', inset: 0,
              backgroundImage: `url(${spec.img})`,
              backgroundSize: 'cover', backgroundPosition: 'center',
              filter: 'saturate(1.2) brightness(0.75)',
              pointerEvents: 'none',
            }}
          />
          {/* Dark scrim for text readability */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'linear-gradient(160deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.6) 100%)',
          }} />

          {/* Ghost number */}
          <div style={{
            position: 'absolute', right: 20, top: -10,
            fontFamily: 'Clash Display, sans-serif', fontWeight: 700,
            fontSize: 120, lineHeight: 1, color: 'rgba(255,255,255,0.06)',
            userSelect: 'none', letterSpacing: '-0.04em',
          }}>{spec.num}</div>

          {/* Radial glow */}
          <div style={{
            position: 'absolute', top: -40, left: -40,
            width: 260, height: 260, borderRadius: '50%',
            background: `radial-gradient(circle, rgba(${spec.rgb},0.35) 0%, transparent 65%)`,
            pointerEvents: 'none',
          }} />

          {/* Icon bubble */}
          <motion.div
            key={spec.num + '-icon'}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              width: 72, height: 72, borderRadius: 20,
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.2)',
              backdropFilter: 'blur(12px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: 20, position: 'relative', zIndex: 1,
            }}
          >
            <Icon size={34} color="white" strokeWidth={1.5} />
          </motion.div>

          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 9,
            color: 'rgba(255,255,255,0.7)', letterSpacing: '0.2em',
            textTransform: 'uppercase', marginBottom: 8, position: 'relative', zIndex: 1,
          }}>{spec.sub}</div>

          <motion.h3
            key={spec.num + '-name'}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            style={{
              fontFamily: 'Clash Display, sans-serif', fontWeight: 700,
              fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
              color: 'white', lineHeight: 1.1, letterSpacing: '-0.02em',
              margin: 0, position: 'relative', zIndex: 1,
            }}
          >{spec.name}</motion.h3>
        </div>

        {/* White body */}
        <div style={{ background: 'white', padding: '28px 36px 32px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <motion.p
            key={spec.num + '-desc'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.18 }}
            style={{ color: '#6B7280', lineHeight: 1.75, fontSize: 14, margin: 0 }}
          >{spec.desc}</motion.p>

          <div style={{ height: 1, background: 'rgba(0,0,0,0.06)' }} />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: spec.color }} />
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 9,
                color: spec.color, letterSpacing: '0.14em', textTransform: 'uppercase',
              }}>SSM {spec.sub}</span>
            </div>
            <motion.a href="#" whileHover={{ x: 4 }} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              fontFamily: 'var(--font-mono)', fontSize: 9,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              color: spec.color, textDecoration: 'none',
            }}>
              Learn more <ArrowRight size={11} />
            </motion.a>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── 3-D Drum Wheel ────────────────────────────────── */
function DrumWheel({
  active, inView, onSelect, setPaused,
}: {
  active: Spec;
  inView: boolean;
  onSelect: (s: Spec) => void;
  setPaused: (v: boolean) => void;
}) {
  const activeIdx = SPECS.findIndex(s => s.num === active.num);

  const step = (dir: 1 | -1) => {
    const next = (activeIdx + dir + SPECS.length) % SPECS.length;
    onSelect(SPECS[next]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* Row: arrows left + drum right */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>

        {/* ── Arrow column ── */}
        <div style={{
          display: 'flex', flexDirection: 'column', gap: 6,
          paddingTop: ARROW_PT,
          flexShrink: 0,
        }}>
          {([[-1, ChevronUp], [1, ChevronDown]] as const).map(([dir, Ico]) => (
            <motion.button
              key={dir}
              whileHover={{ scale: 1.08, background: 'white' }}
              whileTap={{ scale: 0.9 }}
              onClick={() => step(dir as 1 | -1)}
              style={{
                width: 32, height: 32, borderRadius: 10,
                background: 'rgba(255,255,255,0.7)',
                border: '1px solid rgba(0,0,0,0.09)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: '#374151',
                boxShadow: '0 1px 6px rgba(0,0,0,0.07)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <Ico size={14} />
            </motion.button>
          ))}
        </div>

        {/* ── Drum viewport ── */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          style={{
            flex: 1,
            position: 'relative',
            height: DRUM_H,
            overflow: 'hidden',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
          }}
        >
          <div style={{ perspective: '1000px', height: '100%', position: 'relative' }}>
            {([-3, -2, -1, 0, 1, 2, 3] as const).map(offset => {
              const n = SPECS.length;
              const idx = ((activeIdx + offset) % n + n) % n;
              const spec = SPECS[idx];
              const absOff = Math.abs(offset);
              const isActive = offset === 0;
              const Icon = spec.icon;

              const rotateX = -offset * 14;
              const targetY = CENTER_Y + offset * ITEM_H;
              const scale = isActive ? 1 : Math.max(0.82, 1 - absOff * 0.07);
              const opacity = isActive ? 1
                : absOff === 1 ? 0.82
                  : absOff === 2 ? 0.55
                    : 0.15;

              return (
                <motion.div
                  key={offset}
                  animate={{ y: targetY, rotateX, scale, opacity, z: -absOff * 38 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => !isActive && onSelect(spec)}
                  style={{
                    position: 'absolute', top: 0, left: 0, right: 0,
                    height: ITEM_H,
                    cursor: isActive ? 'default' : 'pointer',
                    transformOrigin: 'center center',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <div style={{
                    height: '100%',
                    display: 'flex', alignItems: 'center', gap: 14,
                    padding: '0 18px 0 14px',
                    borderRadius: 14,
                    background: isActive ? 'white' : 'transparent',
                    boxShadow: isActive
                      ? `0 8px 32px rgba(${spec.rgb},0.14), 0 2px 8px rgba(0,0,0,0.05)`
                      : 'none',
                    border: isActive
                      ? `1px solid rgba(${spec.rgb},0.16)`
                      : '1px solid transparent',
                    position: 'relative', overflow: 'hidden',
                  }}>
                    {/* Active left bar */}
                    {isActive && (
                      <div
                        style={{
                          position: 'absolute', left: 0, top: '14%', bottom: '14%',
                          width: 3, borderRadius: 4, background: spec.color,
                        }}
                      />
                    )}

                    {/* Number */}
                    <span style={{
                      fontFamily: 'var(--font-mono)', fontSize: 10,
                      color: isActive ? spec.color : 'rgba(0,0,0,0.38)',
                      letterSpacing: '0.08em', minWidth: 20,
                    }}>{spec.num}</span>

                    {/* Icon */}
                    <div style={{
                      width: 38, height: 38, borderRadius: 11, flexShrink: 0,
                      background: isActive ? `rgba(${spec.rgb},0.1)` : 'rgba(0,0,0,0.06)',
                      border: `1px solid ${isActive ? `rgba(${spec.rgb},0.2)` : 'rgba(0,0,0,0.08)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={17} style={{ color: isActive ? spec.color : '#6B7280' }} />
                    </div>

                    {/* Text */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontFamily: 'Clash Display, sans-serif', fontWeight: 600,
                        fontSize: isActive ? 15 : 13,
                        color: isActive ? '#111218' : '#374151',
                        lineHeight: 1.2,
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                      }}>{spec.name}</div>
                      <div style={{
                        fontFamily: 'var(--font-mono)', fontSize: 9,
                        color: isActive ? spec.color : 'rgba(0,0,0,0.4)',
                        letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 3,
                      }}>{spec.sub}</div>
                    </div>

                    {/* Arrow — active only */}
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ArrowRight size={14} style={{ color: spec.color }} />
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}

/* ─── Mobile grid ───────────────────────────────────── */
function MobileGrid({ inView }: { inView: boolean }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      {SPECS.map((spec, i) => {
        const Icon = spec.icon;
        return (
          <motion.div
            key={spec.num}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            style={{
              padding: '16px 14px', borderRadius: 14,
              background: 'white',
              border: `1px solid rgba(${spec.rgb},0.15)`,
              boxShadow: `0 2px 12px rgba(${spec.rgb},0.08)`,
              position: 'relative', overflow: 'hidden',
            }}
          >
            {/* Blurred image background */}
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: `url(${spec.img})`,
              backgroundSize: 'cover', backgroundPosition: 'center',
              filter: 'blur(16px) saturate(0.5)',
              transform: 'scale(1.15)',
              opacity: 0.12,
              pointerEvents: 'none',
            }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: `rgba(${spec.rgb},0.1)`,
                border: `1px solid rgba(${spec.rgb},0.2)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 10,
              }}>
                <Icon size={16} style={{ color: spec.color }} />
              </div>
              <div style={{ fontFamily: 'Clash Display, sans-serif', fontWeight: 600, fontSize: 13, color: '#111218', lineHeight: 1.2, marginBottom: 2 }}>{spec.name}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: spec.color, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{spec.sub}</div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ─── Section ────────────────────────────────────────── */
export default function Specialities() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.08 });

  const [active, setActive] = useState<Spec>(SPECS[0]);
  const [paused, setPaused] = useState(false);

  // Auto-cycle
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive(prev => SPECS[(SPECS.findIndex(s => s.num === prev.num) + 1) % SPECS.length]);
    }, 3200);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <>
      <section
        ref={ref}
        style={{
          position: 'relative',
          backgroundColor: '#F8F7F5',
          backgroundImage: [
            'repeating-linear-gradient(45deg, rgba(69,200,192,0.07) 0px, rgba(69,200,192,0.07) 1px, transparent 1px, transparent 20px)',
            'repeating-linear-gradient(-45deg, rgba(69,200,192,0.07) 0px, rgba(69,200,192,0.07) 1px, transparent 1px, transparent 20px)',
          ].join(', '),
          paddingBlock: 'clamp(33px,5.4vw,52px)', overflow: 'hidden',
        }}
      >
        {/* Dot grid */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.05) 1px, transparent 1px)',
          backgroundSize: '28px 28px', opacity: 0.5,
        }} />

        <div style={{
          maxWidth: 1200, margin: '0 auto',
          paddingInline: 'clamp(20px,6vw,80px)',
          position: 'relative', zIndex: 1,
        }}>

          {/* Header */}
          <div style={{ marginBottom: 'clamp(32px,4vw,52px)' }}>
            <Reveal variant="fadeDown">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{ width: 24, height: 1, background: 'var(--color-teal)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--color-teal)' }}>What We Treat</span>
                <div style={{ width: 24, height: 1, background: 'var(--color-teal)' }} />
              </div>
            </Reveal>
            <Reveal variant="fadeUp" delay={0.1}>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
                <h2 style={{
                  fontFamily: 'Clash Display, sans-serif', fontWeight: 700,
                  fontSize: 'clamp(2rem,4.5vw,3.8rem)',
                  color: '#111218', lineHeight: 1.08, letterSpacing: '-0.02em', margin: 0,
                }}>
                  Specialities Built{' '}
                  <span style={{ background: 'var(--gradient-brand)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    Around You
                  </span>
                </h2>
                <motion.a
                  href="#"
                  whileHover={{ x: 4 }}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    fontFamily: 'var(--font-mono)', fontSize: 12,
                    letterSpacing: '0.16em', textTransform: 'uppercase',
                    color: 'var(--color-teal)', textDecoration: 'none',
                    paddingBottom: 6, borderBottom: '1px solid rgba(69,200,192,0.4)',
                    fontWeight: 600,
                    flexShrink: 0,
                  }}
                >
                  View All Departments <ArrowRight size={12} />
                </motion.a>
              </div>
            </Reveal>
          </div>

          {/* Desktop: Drum + Preview */}
          <div className="spec-desktop" style={{ gridTemplateColumns: '1fr 400px', gap: 40, alignItems: 'center' }}>
            <DrumWheel
              active={active}
              inView={inView}
              onSelect={setActive}
              setPaused={setPaused}
            />
            <div style={{ display: 'flex', alignItems: 'center', alignSelf: 'center' }}>
              <PreviewCard spec={active} />
            </div>
          </div>

          {/* Mobile */}
          <div className="spec-mobile">
            <MobileGrid inView={inView} />
          </div>
        </div>
      </section>

      <style>{`
        .spec-desktop { display: none; }
        .spec-mobile  { display: block; }
        @media (min-width: 900px) {
          .spec-desktop { display: grid; }
          .spec-mobile  { display: none; }
        }
      `}</style>
    </>
  );
}
