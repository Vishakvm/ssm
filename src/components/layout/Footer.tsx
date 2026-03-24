'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

/* ─── Data ───────────────────────────────────────────── */
const QUICK_LINKS = [
  { label: 'Home',            href: '/'              },
  { label: 'About Us',        href: '/about'         },
  { label: 'Our Doctors',     href: '/doctors'       },
  { label: 'Departments',     href: '/departments'   },
  { label: 'Patient Guide',   href: '/patient-guide' },
  { label: 'Health Blog',     href: '/blog'          },
  { label: 'Careers',         href: '/careers'       },
  { label: 'Contact Us',      href: '/contact'       },
];

const SPECIALITIES = [
  'Cardiology',
  'Neurology',
  'Orthopaedics',
  'Paediatrics',
  'Ophthalmology',
  'General Surgery',
  'Gynaecology',
  'Diagnostics & Imaging',
  'Emergency Medicine',
  'Physiotherapy',
];

const SOCIAL = [
  { Icon: Facebook,  href: '#', label: 'Facebook'  },
  { Icon: Instagram, href: '#', label: 'Instagram' },
  { Icon: Twitter,   href: '#', label: 'Twitter'   },
  { Icon: Youtube,   href: '#', label: 'YouTube'   },
];

const LEGAL = [
  { label: 'Privacy Policy',     href: '/privacy'     },
  { label: 'Terms of Service',   href: '/terms'       },
  { label: 'Sitemap',            href: '/sitemap.xml' },
  { label: 'Disclaimer',         href: '/disclaimer'  },
];

/* ─── Column heading ─────────────────────────────────── */
function ColHead({ children }: { children: ReactNode }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h3 style={{
        fontFamily: 'Clash Display, sans-serif', fontWeight: 700,
        fontSize: 13, letterSpacing: '-0.01em',
        color: 'white', margin: '0 0 10px',
      }}>{children}</h3>
      <div style={{ width: 24, height: 2, background: 'var(--gradient-brand)', borderRadius: 2 }} />
    </div>
  );
}

/* ─── Footer link ────────────────────────────────────── */
function FLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      style={{
        display: 'block',
        fontFamily: 'var(--font-body)', fontSize: 13,
        color: 'rgba(255,255,255,0.45)',
        textDecoration: 'none', lineHeight: 1,
        padding: '5px 0',
        transition: 'color 0.2s',
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.9)'; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.45)'; }}
    >
      {children}
    </Link>
  );
}

/* ─── Footer ─────────────────────────────────────────── */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      itemScope
      itemType="https://schema.org/Hospital"
      style={{
        background: '#07070E',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        color: 'white',
      }}
    >
      {/* Main grid */}
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        paddingInline: 'clamp(20px, 6vw, 80px)',
        paddingBlock: 'clamp(52px, 7vw, 88px)',
      }}>
        <div className="footer-grid">

          {/* ── Col 1: Brand ── */}
          <div style={{ gridColumn: 'span 1' }}>
            {/* Logo / wordmark */}
            <Link href="/" style={{ textDecoration: 'none', display: 'inline-block', marginBottom: 16 }}>
              <span style={{
                fontFamily: 'Clash Display, sans-serif', fontWeight: 800,
                fontSize: 22, letterSpacing: '-0.03em',
                background: 'var(--gradient-brand)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>SSM</span>
              <span style={{
                fontFamily: 'Clash Display, sans-serif', fontWeight: 600,
                fontSize: 22, letterSpacing: '-0.03em', color: 'white', marginLeft: 4,
              }}>Hospital</span>
            </Link>

            <p
              itemProp="description"
              style={{
                fontFamily: 'var(--font-body)', fontSize: 13,
                color: 'rgba(255,255,255,0.4)', lineHeight: 1.72,
                margin: '0 0 24px', maxWidth: 280,
              }}
            >
              SSM Multi Speciality Hospital delivers world-class healthcare with compassion — combining
              cutting-edge technology and expert specialists to serve every patient with dignity.
            </p>

            {/* Accreditation badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '7px 14px', borderRadius: 8,
              border: '1px solid rgba(69,200,192,0.2)',
              background: 'rgba(69,200,192,0.05)',
              marginBottom: 28,
            }}>
              <span style={{ color: 'var(--color-teal)', fontSize: 14 }}>✚</span>
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 9,
                color: 'rgba(255,255,255,0.5)', letterSpacing: '0.14em', textTransform: 'uppercase',
              }}>NABH Accredited</span>
            </div>

            {/* Socials */}
            <div style={{ display: 'flex', gap: 10 }}>
              {SOCIAL.map(({ Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: 34, height: 34, borderRadius: 9,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.09)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.45)',
                    textDecoration: 'none',
                    transition: 'background 0.2s, color 0.2s, border-color 0.2s',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = 'rgba(69,200,192,0.12)';
                    el.style.borderColor = 'rgba(69,200,192,0.3)';
                    el.style.color = 'var(--color-teal)';
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = 'rgba(255,255,255,0.06)';
                    el.style.borderColor = 'rgba(255,255,255,0.09)';
                    el.style.color = 'rgba(255,255,255,0.45)';
                  }}
                >
                  <Icon size={15} />
                </Link>
              ))}
            </div>
          </div>

          {/* ── Col 2: Quick Links ── */}
          <div>
            <ColHead>Quick Links</ColHead>
            <nav aria-label="Footer navigation">
              {QUICK_LINKS.map(l => <FLink key={l.label} href={l.href}>{l.label}</FLink>)}
            </nav>
          </div>

          {/* ── Col 3: Specialities ── */}
          <div>
            <ColHead>Our Specialities</ColHead>
            <nav aria-label="Medical specialities">
              {SPECIALITIES.map(s => (
                <FLink key={s} href={`/departments/${s.toLowerCase().replace(/\s+/g, '-')}`}>{s}</FLink>
              ))}
            </nav>
          </div>

          {/* ── Col 4: Contact ── */}
          <div>
            <ColHead>Get In Touch</ColHead>

            {/* Address */}
            <div
              itemProp="address"
              itemScope
              itemType="https://schema.org/PostalAddress"
              style={{ display: 'flex', gap: 10, marginBottom: 18 }}
            >
              <MapPin size={14} style={{ color: 'var(--color-teal)', flexShrink: 0, marginTop: 2 }} />
              <address style={{ fontStyle: 'normal' }}>
                <span itemProp="streetAddress" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: 13, color: 'rgba(255,255,255,0.45)', lineHeight: 1.65 }}>
                  123 Health Avenue, Medical District
                </span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>
                  <span itemProp="addressLocality">Bengaluru</span>,{' '}
                  <span itemProp="addressRegion">Karnataka</span>{' '}
                  <span itemProp="postalCode">560001</span>
                </span>
              </address>
            </div>

            {/* Phone */}
            <a
              href="tel:+919108494298"
              itemProp="telephone"
              style={{
                display: 'flex', gap: 10, alignItems: 'center', marginBottom: 14,
                textDecoration: 'none', color: 'rgba(255,255,255,0.45)',
                fontFamily: 'var(--font-body)', fontSize: 13,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'white'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.45)'; }}
            >
              <Phone size={14} style={{ color: 'var(--color-teal)', flexShrink: 0 }} />
              +91 910 849 4298
            </a>

            {/* Emergency */}
            <a
              href="tel:+911800000000"
              style={{
                display: 'flex', gap: 10, alignItems: 'center', marginBottom: 14,
                textDecoration: 'none', color: 'rgba(255,255,255,0.45)',
                fontFamily: 'var(--font-body)', fontSize: 13,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'white'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.45)'; }}
            >
              <Phone size={14} style={{ color: '#E84399', flexShrink: 0 }} />
              1800-XXX-XXXX &nbsp;<span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: '#E84399', letterSpacing: '0.1em' }}>EMERGENCY</span>
            </a>

            {/* Email */}
            <a
              href="mailto:info@ssmhospital.in"
              itemProp="email"
              style={{
                display: 'flex', gap: 10, alignItems: 'center', marginBottom: 24,
                textDecoration: 'none', color: 'rgba(255,255,255,0.45)',
                fontFamily: 'var(--font-body)', fontSize: 13,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'white'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.45)'; }}
            >
              <Mail size={14} style={{ color: 'var(--color-teal)', flexShrink: 0 }} />
              info@ssmhospital.in
            </a>

            {/* Hours */}
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <Clock size={14} style={{ color: 'var(--color-teal)', flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'rgba(255,255,255,0.45)', lineHeight: 1.65 }}>
                  Mon – Sat: 8:00 AM – 8:00 PM
                </div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'rgba(255,255,255,0.45)', lineHeight: 1.65 }}>
                  Sunday: 9:00 AM – 2:00 PM
                </div>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  marginTop: 6, padding: '3px 10px', borderRadius: 6,
                  background: 'rgba(232,67,153,0.1)', border: '1px solid rgba(232,67,153,0.2)',
                }}>
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#E84399', display: 'inline-block' }} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: '#E84399', letterSpacing: '0.12em' }}>24/7 EMERGENCY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto',
          paddingInline: 'clamp(20px, 6vw, 80px)',
          paddingBlock: 20,
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
        }}>
          <p style={{
            fontFamily: 'var(--font-mono)', fontSize: 10,
            color: 'rgba(255,255,255,0.25)', letterSpacing: '0.06em', margin: 0,
          }}>
            © {year} SSM Multi Speciality Hospital. All rights reserved.
          </p>

          <nav style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            {LEGAL.map(l => (
              <Link
                key={l.label}
                href={l.href}
                style={{
                  fontFamily: 'var(--font-mono)', fontSize: 10,
                  color: 'rgba(255,255,255,0.25)', textDecoration: 'none',
                  letterSpacing: '0.06em',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.7)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.25)'; }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px 32px;
        }
        @media (min-width: 900px) {
          .footer-grid {
            grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
            gap: 0 40px;
          }
        }
      `}</style>
    </footer>
  );
}
