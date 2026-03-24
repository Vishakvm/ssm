'use client';

import { useMagneticEffect } from '@/hooks/useMagneticEffect';

interface MagneticWrapperProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export default function MagneticWrapper({
  children,
  strength = 0.4,
  className,
}: MagneticWrapperProps) {
  const { elementRef, onMouseMove, onMouseLeave } = useMagneticEffect(strength);

  return (
    <div
      ref={elementRef as React.RefObject<HTMLDivElement>}
      onMouseMove={onMouseMove as unknown as React.MouseEventHandler<HTMLDivElement>}
      onMouseLeave={onMouseLeave}
      className={className}
      style={{ display: 'inline-block', willChange: 'transform' }}
    >
      {children}
    </div>
  );
}
