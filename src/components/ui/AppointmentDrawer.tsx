'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Phone, Mail, Calendar, Clock, ChevronDown, CheckCircle, Loader2 } from 'lucide-react';
import { useAppointment } from '@/context/AppointmentContext';

const SPECIALTIES = [
  'Cardiology', 'Neurology', 'Orthopaedics', 'Paediatrics',
  'Ophthalmology', 'General Surgery', 'Gynaecology', 'Diagnostics',
];

const TIME_SLOTS = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
];

interface FormState {
  name: string; phone: string; email: string;
  specialty: string; date: string; time: string; notes: string;
}

const EMPTY: FormState = { name: '', phone: '', email: '', specialty: '', date: '', time: '', notes: '' };

/* ─── Input wrapper ────────────────────────────── */
function Field({ label, icon: Icon, error, children }: {
  label: string; icon: React.ElementType; error?: string; children: React.ReactNode;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={{
        fontFamily: 'var(--font-mono)', fontSize: 10,
        letterSpacing: '0.15em', textTransform: 'uppercase',
        color: 'rgba(255,255,255,0.5)',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <Icon size={11} /> {label}
      </label>
      {children}
      {error && (
        <span style={{ fontSize: 11, color: '#F87171', fontFamily: 'var(--font-mono)' }}>{error}</span>
      )}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '11px 14px',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 10, color: 'white',
  fontFamily: 'inherit', fontSize: 14,
  outline: 'none', boxSizing: 'border-box',
  transition: 'border-color 0.2s',
};

/* ─── Drawer ───────────────────────────────────── */
export default function AppointmentDrawer() {
  const { isOpen, close } = useAppointment();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const set = (k: keyof FormState, v: string) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: '' }));
  };

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim())     e.name     = 'Name is required';
    if (!form.phone.trim())    e.phone    = 'Phone is required';
    if (!form.specialty)       e.specialty = 'Select a specialty';
    if (!form.date)            e.date     = 'Pick a date';
    if (!form.time)            e.time     = 'Choose a time slot';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    await new Promise(r => setTimeout(r, 1800)); // simulate API
    setStatus('success');
  };

  const handleClose = () => {
    close();
    setTimeout(() => { setForm(EMPTY); setErrors({}); setStatus('idle'); }, 400);
  };

  // Today's date as min
  const today = new Date().toISOString().split('T')[0];

  return (
    <>
    <style>{`
      .apt-scroll { scrollbar-width: none; -ms-overflow-style: none; }
      .apt-scroll::-webkit-scrollbar { display: none; }
    `}</style>
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            style={{
              position: 'fixed', inset: 0, zIndex: 300,
              background: 'rgba(0,0,0,0.6)',
              backdropFilter: 'blur(4px)',
            }}
          />

          {/* Drawer */}
          <motion.div
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0,
              width: 'min(480px, 100vw)',
              zIndex: 301,
              background: '#0D0D15',
              borderLeft: '1px solid rgba(255,255,255,0.07)',
              display: 'flex', flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Top accent */}
            <div style={{
              height: 3,
              background: 'linear-gradient(90deg, var(--color-teal), var(--color-pink))',
            }} />

            {/* Header */}
            <div style={{
              padding: '24px 28px 20px',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              flexShrink: 0,
            }}>
              <div>
                <h2 style={{
                  fontFamily: 'Clash Display, sans-serif', fontWeight: 700,
                  fontSize: '1.35rem', color: 'white',
                  letterSpacing: '-0.02em', margin: '0 0 2px',
                }}>Book Appointment</h2>
                <p style={{
                  fontFamily: 'var(--font-mono)', fontSize: 10,
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.35)', margin: 0,
                }}>SSM Multi Speciality Hospital</p>
              </div>
              <button
                onClick={handleClose}
                style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: 'rgba(255,255,255,0.6)',
                  flexShrink: 0,
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* ── Success state ── */}
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="apt-scroll"
                style={{
                  flex: 1, minHeight: 0, overflowY: 'auto',
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  padding: '40px 28px', textAlign: 'center', gap: 16,
                }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.1 }}
                >
                  <CheckCircle size={56} style={{ color: 'var(--color-teal)' }} strokeWidth={1.5} />
                </motion.div>
                <h3 style={{
                  fontFamily: 'Clash Display, sans-serif', fontWeight: 700,
                  fontSize: '1.4rem', color: 'white', margin: 0,
                }}>Appointment Requested!</h3>
                <p style={{
                  color: 'rgba(255,255,255,0.5)', fontSize: 14,
                  lineHeight: 1.75, maxWidth: 320, margin: 0,
                }}>
                  Our team will call you within 2 hours to confirm your slot with <strong style={{ color: 'white' }}>Dr. {form.specialty}</strong>.
                </p>
                <div style={{
                  marginTop: 8, padding: '12px 20px', borderRadius: 12,
                  background: 'rgba(69,200,192,0.08)',
                  border: '1px solid rgba(69,200,192,0.2)',
                  fontFamily: 'var(--font-mono)', fontSize: 11,
                  color: 'rgba(255,255,255,0.6)', letterSpacing: '0.1em',
                }}>
                  {form.date} · {form.time}
                </div>
                <button
                  onClick={handleClose}
                  style={{
                    marginTop: 12, padding: '11px 32px', borderRadius: 10,
                    background: 'var(--gradient-brand)',
                    border: 'none', color: 'white', cursor: 'pointer',
                    fontFamily: 'Clash Display, sans-serif', fontWeight: 600, fontSize: 14,
                  }}
                >Done</button>
              </motion.div>
            ) : (
              /* ── Form ── */
              <form onSubmit={handleSubmit} className="apt-scroll" style={{
                flex: 1, minHeight: 0, overflowY: 'auto',
                overscrollBehavior: 'contain',
                padding: '24px 28px 32px',
                display: 'flex', flexDirection: 'column', gap: 20,
              }}>

                {/* Name + Phone */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <Field label="Full Name" icon={User} error={errors.name}>
                    <input
                      value={form.name} onChange={e => set('name', e.target.value)}
                      placeholder="Ravi Kumar"
                      style={{ ...inputStyle, borderColor: errors.name ? '#F87171' : undefined }}
                    />
                  </Field>
                  <Field label="Phone" icon={Phone} error={errors.phone}>
                    <input
                      value={form.phone} onChange={e => set('phone', e.target.value)}
                      placeholder="+91 9108..."
                      type="tel"
                      style={{ ...inputStyle, borderColor: errors.phone ? '#F87171' : undefined }}
                    />
                  </Field>
                </div>

                {/* Email */}
                <Field label="Email" icon={Mail}>
                  <input
                    value={form.email} onChange={e => set('email', e.target.value)}
                    placeholder="you@example.com"
                    type="email"
                    style={inputStyle}
                  />
                </Field>

                {/* Specialty */}
                <Field label="Specialty" icon={ChevronDown} error={errors.specialty}>
                  <div style={{ position: 'relative' }}>
                    <select
                      value={form.specialty} onChange={e => set('specialty', e.target.value)}
                      style={{
                        ...inputStyle,
                        appearance: 'none', WebkitAppearance: 'none',
                        cursor: 'pointer',
                        borderColor: errors.specialty ? '#F87171' : undefined,
                      }}
                    >
                      <option value="" style={{ background: '#0D0D15' }}>Select a department…</option>
                      {SPECIALTIES.map(s => (
                        <option key={s} value={s} style={{ background: '#0D0D15' }}>{s}</option>
                      ))}
                    </select>
                    <ChevronDown
                      size={14}
                      style={{
                        position: 'absolute', right: 12, top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'rgba(255,255,255,0.4)', pointerEvents: 'none',
                      }}
                    />
                  </div>
                </Field>

                {/* Date + Time */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <Field label="Preferred Date" icon={Calendar} error={errors.date}>
                    <input
                      type="date" min={today}
                      value={form.date} onChange={e => set('date', e.target.value)}
                      style={{
                        ...inputStyle,
                        colorScheme: 'dark',
                        borderColor: errors.date ? '#F87171' : undefined,
                      }}
                    />
                  </Field>

                  <Field label="Time Slot" icon={Clock} error={errors.time}>
                    <div style={{ position: 'relative' }}>
                      <select
                        value={form.time} onChange={e => set('time', e.target.value)}
                        style={{
                          ...inputStyle,
                          appearance: 'none', WebkitAppearance: 'none', cursor: 'pointer',
                          borderColor: errors.time ? '#F87171' : undefined,
                        }}
                      >
                        <option value="" style={{ background: '#0D0D15' }}>Pick a time…</option>
                        {TIME_SLOTS.map(t => (
                          <option key={t} value={t} style={{ background: '#0D0D15' }}>{t}</option>
                        ))}
                      </select>
                      <ChevronDown size={14} style={{
                        position: 'absolute', right: 12, top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'rgba(255,255,255,0.4)', pointerEvents: 'none',
                      }} />
                    </div>
                  </Field>
                </div>

                {/* Notes */}
                <Field label="Reason / Notes (optional)" icon={Mail}>
                  <textarea
                    value={form.notes} onChange={e => set('notes', e.target.value)}
                    placeholder="Briefly describe your concern…"
                    rows={3}
                    style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
                  />
                </Field>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  style={{
                    padding: '14px 24px', borderRadius: 12,
                    background: 'linear-gradient(135deg, var(--color-teal), var(--color-pink))',
                    border: 'none', color: 'white', cursor: status === 'submitting' ? 'default' : 'pointer',
                    fontFamily: 'Clash Display, sans-serif', fontWeight: 600, fontSize: 15,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    opacity: status === 'submitting' ? 0.8 : 1,
                    transition: 'opacity 0.2s',
                  }}
                >
                  {status === 'submitting' ? (
                    <><Loader2 size={16} style={{ animation: 'spin 0.8s linear infinite' }} /> Booking…</>
                  ) : 'Confirm Appointment'}
                </button>

                <p style={{
                  textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 10,
                  color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', margin: 0,
                }}>
                  Our team will call to confirm within 2 hours
                </p>
              </form>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
    </>
  );
}
