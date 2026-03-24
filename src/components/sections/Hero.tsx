/* eslint-disable react-hooks/refs */
'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';

/* ─── Slide data ──────────────────────────────────── */
const SLIDES = [
  {
    tag: 'Trusted Since 2004',
    line1: 'Compassionate',
    line2: 'Care.',
    sub: '20+ years of trusted multi-speciality care in Hassan — where every patient feels at home.',
    cta: 'Book a Consultation',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=1400&q=85&auto=format&fit=crop',
    accent: '#45C8C0',
    rgb: '69,200,192',
  },
  {
    tag: 'Cardiac Sciences',
    line1: 'Your Heart,',
    line2: 'Expert Hands.',
    sub: 'State-of-the-art catheterization labs and dedicated cardiologists — available 24 × 7.',
    cta: 'Explore Cardiology',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1400&q=85&auto=format&fit=crop',
    accent: '#E84399',
    rgb: '232,67,153',
  },
  {
    tag: 'Surgical Excellence',
    line1: 'Precision.',
    line2: 'Every Procedure.',
    sub: 'Board-certified surgeons in fully-equipped theatres — delivering world-class outcomes daily.',
    cta: 'Surgical Services',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1400&q=85&auto=format&fit=crop',
    accent: '#9B5DE5',
    rgb: '155,93,229',
  },
  {
    tag: 'Patient-First Promise',
    line1: 'Healing',
    line2: 'Starts Here.',
    sub: 'From first visit to full recovery — we walk every step of your health journey with you.',
    cta: 'Find a Doctor',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1400&q=85&auto=format&fit=crop',
    accent: '#F59E0B',
    rgb: '245,158,11',
  },
];

const N = SLIDES.length;
const AUTO_MS = 5500;
const CLIP_VIS = 'polygon(18% 0%, 100% 0%, 100% 100%, 0% 100%)';
const CLIP_R = 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)';
const CLIP_L = 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)';

function mod(n: number, m: number) { return ((n % m) + m) % m; }

/* ─── Component ─────────────────────────────────── */
export default function Hero() {
  /* ── state via refs only — no re-renders needed ── */
  const currIdx = useRef(0);
  const isAnim = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ── per-slide element refs ── */
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tagRefs = useRef<(HTMLDivElement | null)[]>([]);
  const l1Refs = useRef<(HTMLDivElement | null)[]>([]);
  const l2Refs = useRef<(HTMLDivElement | null)[]>([]);
  const subRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRefs = useRef<(HTMLDivElement | null)[]>([]);

  /* ── single-instance refs ── */
  const accentRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);

  /* ── stable function refs (avoids circular useCallback deps) ── */
  const goToRef = useRef<(next: number) => void>(() => { });
  const scheduleRef = useRef<() => void>(() => { });

  useEffect(() => {
    /* ─ progress bar ─ */
    const startProgress = () => {
      if (!progressRef.current) return;
      gsap.killTweensOf(progressRef.current);
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: AUTO_MS / 1000, ease: 'none', transformOrigin: 'left center' }
      );
    };

    /* ─ dots ─ */
    const updateDots = (next: number) => {
      dotRefs.current.forEach((dot, i) => {
        if (!dot) return;
        gsap.to(dot, {
          width: i === next ? 32 : 8,
          background: i === next ? SLIDES[next].accent : 'rgba(255,255,255,0.22)',
          duration: 0.4, ease: 'power2.out',
        });
      });
    };

    /* ─ schedule ─ */
    scheduleRef.current = () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(
        () => goToRef.current(mod(currIdx.current + 1, N)),
        AUTO_MS
      );
      startProgress();
    };

    /* ─ go to slide ─ */
    goToRef.current = (next: number) => {
      if (isAnim.current || next === currIdx.current) return;
      isAnim.current = true;
      if (timerRef.current) clearTimeout(timerRef.current);

      const prev = currIdx.current;
      const slide = SLIDES[next];
      const tl = gsap.timeline({
        onComplete: () => {
          isAnim.current = false;
          currIdx.current = next;
          scheduleRef.current();
        },
      });

      /* EXIT ─ text */
      tl.to(l1Refs.current[prev], { y: '-110%', duration: 0.65, ease: 'power3.in' }, 0);
      tl.to(l2Refs.current[prev], { y: '-110%', duration: 0.65, ease: 'power3.in' }, 0.08);
      tl.to(
        [tagRefs.current[prev], subRefs.current[prev], ctaRefs.current[prev]],
        { opacity: 0, y: -14, duration: 0.45, ease: 'power2.in' },
        0
      );

      /* EXIT ─ accent bar races across */
      tl.fromTo(
        accentRef.current,
        { scaleX: 0, background: slide.accent },
        { scaleX: 1, duration: 0.6, ease: 'power3.inOut', transformOrigin: 'left center' },
        0.25
      );
      tl.to(accentRef.current, {
        scaleX: 0, duration: 0.5, ease: 'power3.inOut', transformOrigin: 'right center',
      }, 0.82);

      /* EXIT ─ image wipe out to right */
      tl.to(imgRefs.current[prev], {
        clipPath: CLIP_R, duration: 0.85, ease: 'power3.inOut',
      }, 0.18);

      /* ENTER ─ set next elements */
      tl.set(imgRefs.current[next], { clipPath: CLIP_L, zIndex: 3 }, 0.95);
      tl.set(imgRefs.current[prev], { zIndex: 1 }, 0.96);
      tl.set([l1Refs.current[next], l2Refs.current[next]], { y: '110%' }, 0.95);
      tl.set(
        [tagRefs.current[next], subRefs.current[next], ctaRefs.current[next]],
        { y: 28, opacity: 0 },
        0.95
      );

      /* ENTER ─ image wipe in from left */
      tl.to(imgRefs.current[next], {
        clipPath: CLIP_VIS, duration: 1.6, ease: 'power2.inOut',
      }, 1.0);

      /* ENTER ─ text */
      tl.to(tagRefs.current[next], { y: 0, opacity: 1, duration: 0.9, ease: 'power2.out' }, 1.3);
      tl.to(l1Refs.current[next], { y: '0%', duration: 1.3, ease: 'power2.out' }, 1.45);
      tl.to(l2Refs.current[next], { y: '0%', duration: 1.3, ease: 'power2.out' }, 1.65);
      tl.to(
        [subRefs.current[next], ctaRefs.current[next]],
        { y: 0, opacity: 1, duration: 1.0, ease: 'power2.out' },
        1.85
      );

      /* ENTER ─ slide counter flip */
      if (numRef.current) {
        tl.to(numRef.current, { y: -18, opacity: 0, duration: 0.3 }, 0.38);
        tl.set(numRef.current, { textContent: String(next + 1).padStart(2, '0'), y: 18 }, 0.75);
        tl.to(numRef.current, { y: 0, opacity: 1, duration: 0.4 }, 0.8);
      }

      updateDots(next);
    };

    /* ─ INIT ─ */
    SLIDES.forEach((_, i) => {
      gsap.set(imgRefs.current[i], { clipPath: i === 0 ? CLIP_VIS : CLIP_R, zIndex: i === 0 ? 2 : 1 });
      if (i !== 0) {
        gsap.set([l1Refs.current[i], l2Refs.current[i]], { y: '110%' });
        gsap.set(
          [tagRefs.current[i], subRefs.current[i], ctaRefs.current[i]],
          { y: 28, opacity: 0 }
        );
      }
    });

    updateDots(0);

    /* intro for slide 0 */
    const intro = gsap.timeline({ onComplete: () => scheduleRef.current() });
    gsap.set([l1Refs.current[0], l2Refs.current[0]], { y: '110%' });
    gsap.set(
      [tagRefs.current[0], subRefs.current[0], ctaRefs.current[0]],
      { y: 28, opacity: 0 }
    );
    intro
      .fromTo(
        imgRefs.current[0],
        { clipPath: CLIP_R },
        { clipPath: CLIP_VIS, duration: 1.5, ease: 'power3.inOut' },
        0.3
      )
      .to(tagRefs.current[0], { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 0.85)
      .to(l1Refs.current[0], { y: '0%', duration: 1.0, ease: 'power3.out' }, 1.0)
      .to(l2Refs.current[0], { y: '0%', duration: 1.0, ease: 'power3.out' }, 1.18)
      .to(
        [subRefs.current[0], ctaRefs.current[0]],
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
        1.4
      );

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      gsap.killTweensOf([
        ...imgRefs.current,
        ...l1Refs.current, ...l2Refs.current,
        ...tagRefs.current, ...subRefs.current, ...ctaRefs.current,
        ...dotRefs.current,
        accentRef.current, progressRef.current, numRef.current,
      ]);
    };
  }, []);

  const handlePrev = () => goToRef.current(mod(currIdx.current - 1, N));
  const handleNext = () => goToRef.current(mod(currIdx.current + 1, N));

  return (
    <>
      <section style={{
        position: 'relative', width: '100%', height: '100vh',
        minHeight: 620, background: '#07070E', overflow: 'hidden',
      }}>

        {/* ── Top accent racing bar ── */}
        <div ref={accentRef} style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: 3, zIndex: 30,
          background: SLIDES[0].accent, transform: 'scaleX(0)', transformOrigin: 'left center',
        }} />

        {/* ── Image panels (stacked, GSAP clip-path driven) ── */}
        {SLIDES.map((slide, i) => (
          <div
            key={i}
            ref={el => { imgRefs.current[i] = el; }}
            style={{
              position: 'absolute', inset: 0, zIndex: 1,
              clipPath: CLIP_R,
            }}
          >
            <Image
              src={slide.image}
              alt={slide.line1}
              fill
              priority={i === 0}
              style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
            />
            {/* Left-to-right gradient: opaque dark → transparent */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to right, #07070E 0%, rgba(7,7,14,0.88) 28%, rgba(7,7,14,0.45) 58%, rgba(7,7,14,0.1) 100%)',
            }} />
            {/* Bottom fade */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, #07070E 0%, rgba(7,7,14,0.4) 25%, transparent 55%)',
            }} />
            {/* Diagonal edge accent line */}
            <div className="hero-edge-line" style={{
              position: 'absolute', top: 0, bottom: 0,
              width: 2,
              background: `linear-gradient(to bottom, transparent, rgba(${slide.rgb}, 0.5), transparent)`,
              left: '18%',
              transform: 'skewX(-4deg)',
              pointerEvents: 'none',
            }} />
          </div>
        ))}

        {/* ── Slide content panels ── */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
          {SLIDES.map((slide, i) => (
            <div
              key={i}
              style={{
                position: 'absolute', inset: 0,
                display: 'flex', alignItems: 'center',
                paddingLeft: 'clamp(28px, 9vw, 140px)',
              }}
            >
              <div style={{ width: '100%', maxWidth: 'clamp(300px, 48vw, 620px)' }}>

                {/* Tag pill */}
                <div style={{ marginBottom: 'clamp(16px, 2.5vw, 24px)' }}>
                  <div ref={el => { tagRefs.current[i] = el; }}>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      fontFamily: 'var(--font-mono)', fontSize: 10,
                      letterSpacing: '0.2em', textTransform: 'uppercase',
                      color: slide.accent,
                      padding: '7px 16px',
                      border: `1px solid rgba(${slide.rgb}, 0.3)`,
                      borderRadius: 100,
                      background: `rgba(${slide.rgb}, 0.07)`,
                      backdropFilter: 'blur(8px)',
                    }}>
                      <span style={{
                        width: 5, height: 5, borderRadius: '50%',
                        background: slide.accent, display: 'inline-block',
                        boxShadow: `0 0 8px ${slide.accent}`,
                      }} />
                      {slide.tag}
                    </span>
                  </div>
                </div>

                {/* Heading line 1 */}
                <div style={{ overflow: 'hidden' }}>
                  <div ref={el => { l1Refs.current[i] = el; }}>
                    <h1 style={{
                      fontFamily: 'Clash Display, sans-serif', fontWeight: 700,
                      fontSize: 'clamp(2rem, 5.2vw, 4.9rem)',
                      color: 'white', lineHeight: 0.92, letterSpacing: '-0.03em', margin: 0,
                    }}>{slide.line1}</h1>
                  </div>
                </div>

                {/* Heading line 2 — gradient */}
                <div style={{ overflow: 'hidden', marginBottom: 'clamp(18px, 3vw, 30px)' }}>
                  <div ref={el => { l2Refs.current[i] = el; }}>
                    <h1 style={{
                      fontFamily: 'Clash Display, sans-serif', fontWeight: 700,
                      fontSize: 'clamp(2rem, 5.2vw, 4.9rem)',
                      lineHeight: 0.92, letterSpacing: '-0.03em', margin: 0,
                      background: 'var(--gradient-brand)',
                      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                    }}>{slide.line2}</h1>
                  </div>
                </div>

                {/* Sub */}
                <div ref={el => { subRefs.current[i] = el; }}>
                  <p style={{
                    color: 'rgba(209,213,219,0.72)', lineHeight: 1.72,
                    fontSize: 'clamp(0.85rem, 1.3vw, 1.02rem)',
                    maxWidth: 440, marginBottom: 'clamp(24px, 4vw, 38px)',
                  }}>{slide.sub}</p>
                </div>

                {/* CTAs */}
                <div ref={el => { ctaRefs.current[i] = el; }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                    <button
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: 10,
                        padding: '13px 26px',
                        background: slide.accent,
                        color: '#07070E', border: 'none', borderRadius: 100,
                        fontFamily: 'Clash Display, sans-serif', fontWeight: 600,
                        fontSize: 'clamp(13px, 1.1vw, 15px)',
                        letterSpacing: '-0.01em', cursor: 'pointer',
                        boxShadow: `0 0 28px rgba(${slide.rgb}, 0.38)`,
                        transition: 'transform 0.2s, box-shadow 0.2s',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.transform = 'translateY(-2px) scale(1.03)';
                        e.currentTarget.style.boxShadow = `0 8px 32px rgba(${slide.rgb}, 0.55)`;
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                        e.currentTarget.style.boxShadow = `0 0 28px rgba(${slide.rgb}, 0.38)`;
                      }}
                    >
                      {slide.cta}
                      <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                        <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>

                    <button
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        padding: '13px 22px',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.13)',
                        borderRadius: 100, color: 'rgba(255,255,255,0.72)',
                        fontFamily: 'var(--font-mono)', fontSize: 10,
                        letterSpacing: '0.14em', textTransform: 'uppercase',
                        cursor: 'pointer',
                        backdropFilter: 'blur(8px)',
                        transition: 'border-color 0.25s, color 0.25s, background 0.25s',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = `rgba(${slide.rgb}, 0.45)`;
                        e.currentTarget.style.color = 'white';
                        e.currentTarget.style.background = `rgba(${slide.rgb}, 0.07)`;
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.13)';
                        e.currentTarget.style.color = 'rgba(255,255,255,0.72)';
                        e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                      }}
                    >
                      Explore Services
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Bottom controls ── */}
        <div style={{
          position: 'absolute', bottom: 'clamp(20px, 4vh, 40px)',
          left: 0, right: 0,
          paddingInline: 'clamp(28px, 9vw, 140px)',
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          zIndex: 20,
        }}>
          {/* Left: dots + progress */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  ref={el => { dotRefs.current[i] = el; }}
                  onClick={() => goToRef.current(i)}
                  style={{
                    height: 8, width: 8, borderRadius: 100,
                    background: 'rgba(255,255,255,0.22)',
                    border: 'none', padding: 0, cursor: 'pointer',
                  }}
                />
              ))}
            </div>
            <div style={{ width: 100, height: 1, background: 'rgba(255,255,255,0.1)', borderRadius: 1, overflow: 'hidden' }}>
              <div
                ref={progressRef}
                style={{
                  height: '100%', background: 'var(--color-teal)',
                  borderRadius: 1, transform: 'scaleX(0)', transformOrigin: 'left center',
                }}
              />
            </div>
          </div>

          {/* Right: counter + nav arrows */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 5,
              fontFamily: 'var(--font-mono)', fontSize: 11,
            }}>
              <span style={{ overflow: 'hidden', height: 18, display: 'inline-block' }}>
                <span ref={numRef} style={{ display: 'block', color: 'white', fontWeight: 600, lineHeight: '18px' }}>01</span>
              </span>
              <span style={{ color: 'rgba(255,255,255,0.28)' }}>/</span>
              <span style={{ color: 'rgba(255,255,255,0.32)' }}>{String(N).padStart(2, '0')}</span>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              {[{ label: '←', fn: handlePrev }, { label: '→', fn: handleNext }].map(({ label, fn }) => (
                <button
                  key={label}
                  onClick={fn}
                  style={{
                    width: 42, height: 42, borderRadius: '50%',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: 'rgba(255,255,255,0.85)', fontSize: 16, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    backdropFilter: 'blur(8px)',
                    transition: 'background 0.22s, border-color 0.22s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.12)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.28)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 767px) {
          .hero-edge-line { display: none; }
        }
      `}</style>
    </>
  );
}
