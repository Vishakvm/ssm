'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Phone } from 'lucide-react';
import { useAppointment } from '@/context/AppointmentContext';

/* ─── Nav links ─────────────────────────────────── */
const NAV_LINKS = [
  { num: '01', label: 'Home',         href: '/' },
  { num: '02', label: 'About',        href: '/about' },
  { num: '03', label: 'Specialities', href: '/services' },
  { num: '04', label: 'Doctors',      href: '/doctors' },
  { num: '05', label: 'Contact',      href: '/contact' },
];

const DESKTOP_LINKS = NAV_LINKS.slice(0, 5);

/* ─── Hamburger icon ─────────────────────────────── */
function Hamburger({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={open ? 'Close menu' : 'Open menu'}
      style={{
        width: '44px',
        height: '44px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        background: open ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.05)',
        border: `1px solid ${open ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)'}`,
        borderRadius: '12px',
        cursor: 'none',
        transition: 'all 0.3s ease',
        flexShrink: 0,
        position: 'relative',
        zIndex: 200,
      }}
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          style={{
            display: 'block',
            height: '2px',
            borderRadius: '2px',
            background: 'white',
            transformOrigin: 'center',
          }}
          animate={
            open
              ? {
                  width: i === 1 ? '0px' : '18px',
                  rotate: i === 0 ? 45 : i === 2 ? -45 : 0,
                  y: i === 0 ? 7.5 : i === 2 ? -7.5 : 0,
                  opacity: i === 1 ? 0 : 1,
                }
              : { width: i === 1 ? '12px' : '18px', rotate: 0, y: 0, opacity: 1 }
          }
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </button>
  );
}

/* ─── Single nav link (fullscreen menu) ─────────── */
function MenuLink({
  num,
  label,
  href,
  index,
  onClose,
}: {
  num: string;
  label: string;
  href: string;
  index: number;
  onClose: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={href}
      onClick={onClose}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 40, opacity: 0 }}
      transition={{ duration: 0.65, delay: 0.15 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: '20px',
        textDecoration: 'none',
        padding: '10px 0',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Hover fill sweep */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, rgba(69,200,192,0.06) 0%, transparent 100%)',
          transformOrigin: 'left',
        }}
      />

      {/* Number */}
      <motion.span
        animate={{ color: hovered ? 'var(--color-teal)' : 'rgba(156,163,175,0.4)' }}
        transition={{ duration: 0.2 }}
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(0.7rem, 1vw, 0.8rem)',
          letterSpacing: '0.15em',
          flexShrink: 0,
          userSelect: 'none',
        }}
      >
        {num}
      </motion.span>

      {/* Label */}
      <motion.span
        animate={{
          x: hovered ? 12 : 0,
          color: hovered ? '#ffffff' : 'rgba(255,255,255,0.75)',
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="menu-link-label"
        style={{
          fontFamily: 'Clash Display, sans-serif',
          fontSize: 'clamp(1.8rem, 3.2vw, 3rem)',
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: '-0.02em',
        }}
      >
        {label}
      </motion.span>

      {/* Arrow */}
      <motion.span
        animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -10 }}
        transition={{ duration: 0.25 }}
        style={{
          marginLeft: 'auto',
          fontSize: 'clamp(1rem, 2vw, 1.5rem)',
          color: 'var(--color-teal)',
          flexShrink: 0,
        }}
      >
        →
      </motion.span>
    </motion.a>
  );
}

/* ─── Full-screen menu overlay ───────────────────── */
function FullMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { open: openAppointment } = useAppointment();
  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: 'circle(0% at calc(100% - 52px) 52px)' }}
          animate={{ clipPath: 'circle(160% at calc(100% - 52px) 52px)' }}
          exit={{ clipPath: 'circle(0% at calc(100% - 52px) 52px)' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: '#09090F',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Brand orbs */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
            <div style={{
              position: 'absolute', top: '-10%', right: '-5%',
              width: '600px', height: '600px', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(69,200,192,0.07) 0%, transparent 65%)',
              filter: 'blur(60px)',
            }} />
            <div style={{
              position: 'absolute', bottom: '0%', left: '-10%',
              width: '500px', height: '500px', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(232,67,153,0.06) 0%, transparent 65%)',
              filter: 'blur(60px)',
            }} />
            <div style={{
              position: 'absolute', top: '40%', left: '45%',
              width: '400px', height: '400px', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(155,93,229,0.05) 0%, transparent 65%)',
              filter: 'blur(60px)',
            }} />
          </div>

          {/* Noise texture */}
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.03, pointerEvents: 'none',
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }} />

          {/* ── Inner grid ── */}
          <div style={{
            position: 'relative',
            zIndex: 10,
            display: 'grid',
            gridTemplateColumns: '1fr',
            height: '100%',
          }}
            className="lg-menu-grid"
          >
            {/* ── Left: nav links ── */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: 'clamp(80px, 10vw, 120px) clamp(24px, 6vw, 80px) clamp(40px, 6vw, 60px)',
            }}>

              {/* Menu label */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(156,163,175,0.5)',
                  marginBottom: '32px',
                }}
              >
                Navigation
              </motion.p>

              {/* Links */}
              <nav>
                {NAV_LINKS.map((link, i) => (
                  <MenuLink key={link.href} {...link} index={i} onClose={onClose} />
                ))}
              </nav>

              {/* Bottom row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                style={{
                  marginTop: '40px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '24px',
                }}
              >
                {/* Emergency */}
                <a
                  href="tel:+919108494298"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    textDecoration: 'none',
                    color: 'rgba(255,255,255,0.5)',
                    fontSize: '13px',
                    fontFamily: 'var(--font-mono)',
                    transition: 'color 0.2s',
                  }}
                >
                  <Phone size={13} />
                  +91-9108494298
                </a>

                <div style={{ width: '1px', height: '14px', background: 'rgba(255,255,255,0.1)' }} />

                {/* Tagline */}
                <p style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  letterSpacing: '0.1em',
                  background: 'var(--gradient-brand)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  Your Health. Our Happiness.
                </p>
              </motion.div>
            </div>

            {/* ── Right: decorative panel (lg only) ── */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              style={{
                position: 'relative',
                overflow: 'hidden',
                display: 'none',
              }}
              className="menu-right-panel"
            >
              {/* Doctor image */}
              <Image
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80&fit=crop&crop=top"
                alt="SSM Hospital doctor"
                fill
                className="object-cover object-top"
                sizes="40vw"
              />
              {/* Overlays */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to right, #09090F 0%, rgba(9,9,15,0.4) 40%, transparent 100%)',
              }} />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, #09090F 0%, transparent 50%)',
              }} />

              {/* Big watermark SSM */}
              <div style={{
                position: 'absolute',
                bottom: '10%',
                left: '50%',
                transform: 'translateX(-50%)',
                fontFamily: 'Clash Display, sans-serif',
                fontSize: 'clamp(5rem, 10vw, 9rem)',
                fontWeight: 700,
                letterSpacing: '-0.04em',
                background: 'var(--gradient-ssm)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                opacity: 0.18,
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
                userSelect: 'none',
              }}>
                SSM
              </div>

              {/* Accreditation badge */}
              <div style={{
                position: 'absolute',
                bottom: '8%',
                right: '8%',
                padding: '14px 20px',
                borderRadius: '16px',
                background: 'rgba(9,9,15,0.8)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(69,200,192,0.2)',
              }}>
                <p style={{
                  fontFamily: 'Clash Display, sans-serif',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: 'white',
                  marginBottom: '2px',
                }}>
                  Est. 2002
                </p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(156,163,175,0.6)' }}>
                  Hassan, Karnataka
                </p>
              </div>
            </motion.div>
          </div>

          {/* Book appointment CTA — bottom */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: 'clamp(16px, 3vw, 24px) clamp(24px, 6vw, 80px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: '1px solid rgba(255,255,255,0.05)',
              background: 'rgba(9,9,15,0.6)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'rgba(156,163,175,0.4)',
            }}>
              SSM Multi Speciality Hospital
            </span>
            <button
              onClick={() => { onClose(); setTimeout(openAppointment, 450); }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 24px',
                borderRadius: '10px',
                background: 'var(--color-teal)',
                color: '#09090F',
                fontFamily: 'Clash Display, sans-serif',
                fontWeight: 600,
                fontSize: '14px',
                border: 'none',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                boxShadow: '0 0 24px rgba(69,200,192,0.3)',
              }}
            >
              Book Appointment →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Navbar ─────────────────────────────────────── */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const { open: openAppointment } = useAppointment();

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    // Glass on scroll
    setScrolled(y > 60);
    // Hide on scroll down, show on scroll up
    if (!menuOpen) {
      setHidden(y > lastY.current && y > 120);
    }
    lastY.current = y;
  });

  return (
    <>
      <motion.header
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 150,
          padding: '0 clamp(20px, 5vw, 60px)',
          transition: 'background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
          ...(scrolled && !menuOpen ? {
            background: 'rgba(9,9,15,0.85)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            boxShadow: '0 4px 40px rgba(0,0,0,0.3)',
          } : {
            background: 'transparent',
            backdropFilter: 'none',
            borderBottom: '1px solid transparent',
          }),
        }}
      >
        <div style={{
          maxWidth: '1440px',
          margin: '0 auto',
          height: '72px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
        }}>

          {/* ── Logo ── */}
          <a href="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px' }}>
              <span style={{
                fontFamily: 'Clash Display, sans-serif',
                fontWeight: 700,
                fontSize: '1.5rem',
                letterSpacing: '-0.03em',
                lineHeight: 1,
              }}>
                <span style={{ color: 'var(--color-teal)' }}>S</span>
                <span style={{ color: 'var(--color-pink)' }}>S</span>
                <span style={{ color: 'var(--color-purple)' }}>M</span>
              </span>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '9px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.35)',
                marginLeft: '6px',
              }}>
                Hospital
              </span>
            </div>
          </a>

          {/* ── Desktop links ── */}
          <nav style={{
            display: 'none',
            alignItems: 'center',
            gap: '4px',
          }} className="desktop-nav">
            {DESKTOP_LINKS.map((link) => (
              <DesktopLink key={link.href} label={link.label} href={link.href} />
            ))}
          </nav>

          {/* ── Right side ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
            {/* Book CTA — desktop only */}
            <button
              onClick={openAppointment}
              className="desktop-cta"
              style={{
                display: 'none',
                alignItems: 'center',
                gap: '6px',
                padding: '9px 20px',
                borderRadius: '10px',
                background: 'var(--color-teal)',
                color: '#09090F',
                fontFamily: 'Clash Display, sans-serif',
                fontWeight: 600,
                fontSize: '14px',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(69,200,192,0.28)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <span style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)',
                backgroundSize: '200% auto',
                animation: 'shimmer 2.5s linear infinite',
              }} />
              <span style={{ position: 'relative', zIndex: 1 }}>Book Appointment</span>
            </button>

            {/* Hamburger */}
            <Hamburger open={menuOpen} onClick={() => setMenuOpen((o) => !o)} />
          </div>
        </div>
      </motion.header>

      {/* Full-screen menu */}
      <FullMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* ── Responsive CSS ── */}
      <style>{`
        @media (min-width: 1024px) {
          .desktop-nav   { display: flex !important; }
          .desktop-cta   { display: inline-flex !important; }
          .lg-menu-grid  { grid-template-columns: 60% 40% !important; }
          .menu-right-panel { display: block !important; }
        }
      `}</style>
    </>
  );
}

/* ─── Desktop individual link ────────────────────── */
function DesktopLink({ label, href }: { label: string; href: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        padding: '6px 14px',
        textDecoration: 'none',
        color: hovered ? 'white' : 'rgba(255,255,255,0.6)',
        fontFamily: 'Clash Display, sans-serif',
        fontWeight: 500,
        fontSize: '14px',
        letterSpacing: '-0.01em',
        transition: 'color 0.2s',
        borderRadius: '8px',
      }}
    >
      {/* Hover bg pill */}
      <motion.span
        animate={{ opacity: hovered ? 1 : 0, scaleX: hovered ? 1 : 0.8 }}
        transition={{ duration: 0.2 }}
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '8px',
          background: 'rgba(255,255,255,0.06)',
          display: 'block',
        }}
      />
      {/* Underline dot */}
      <motion.span
        animate={{ scaleX: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute',
          bottom: '2px',
          left: '14px',
          right: '14px',
          height: '1px',
          borderRadius: '1px',
          background: 'var(--gradient-brand)',
          transformOrigin: 'left',
          display: 'block',
        }}
      />
      <span style={{ position: 'relative', zIndex: 1 }}>{label}</span>
    </a>
  );
}
