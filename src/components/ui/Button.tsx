'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import MagneticWrapper from './MagneticWrapper';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  magnetic?: boolean;
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', magnetic = true, className, children, ...props }, ref) => {
    const base =
      'relative inline-flex items-center justify-center font-semibold rounded-lg overflow-hidden transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] disabled:opacity-50 disabled:pointer-events-none';

    const variants = {
      primary: [
        'bg-[var(--color-accent)] text-[var(--color-navy)]',
        'hover:scale-[1.03] active:scale-[0.98]',
        'shadow-[0_0_24px_rgba(0,194,203,0.3)] hover:shadow-[0_0_40px_rgba(0,194,203,0.5)]',
      ].join(' '),

      secondary: [
        'bg-transparent text-white border border-[rgba(255,255,255,0.2)]',
        'hover:bg-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.35)]',
        'active:scale-[0.98]',
      ].join(' '),

      ghost: [
        'bg-transparent text-[var(--color-accent)]',
        'hover:bg-[rgba(0,194,203,0.08)]',
        'active:scale-[0.98]',
      ].join(' '),
    };

    const sizes = {
      sm: 'h-10 px-5 text-sm gap-1.5',
      md: 'h-12 px-7 text-base gap-2',
      lg: 'h-14 px-9 text-lg gap-2.5',
    };

    const btn = (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        style={{ fontFamily: 'Clash Display, sans-serif' }}
        {...props}
      >
        {/* Shimmer sweep — primary only */}
        {variant === 'primary' && (
          <span
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.25) 50%, transparent 100%)',
              backgroundSize: '200% auto',
              animation: 'shimmer 2.5s linear infinite',
            }}
          />
        )}
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </button>
    );

    if (!magnetic) return btn;

    return <MagneticWrapper strength={0.3}>{btn}</MagneticWrapper>;
  }
);

Button.displayName = 'Button';
export default Button;
