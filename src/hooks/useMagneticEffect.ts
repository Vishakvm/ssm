'use client';

import { useRef, useCallback } from 'react';
import { lerp } from '@/lib/utils';

export function useMagneticEffect(strength = 0.4) {
  const elementRef = useRef<HTMLElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const el = elementRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;

      cancelAnimationFrame(rafRef.current);

      const animate = () => {
        posRef.current.x = lerp(posRef.current.x, deltaX, 0.15);
        posRef.current.y = lerp(posRef.current.y, deltaY, 0.15);
        if (el) {
          el.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px)`;
        }
        const distX = Math.abs(posRef.current.x - deltaX);
        const distY = Math.abs(posRef.current.y - deltaY);
        if (distX > 0.1 || distY > 0.1) {
          rafRef.current = requestAnimationFrame(animate);
        }
      };
      rafRef.current = requestAnimationFrame(animate);
    },
    [strength]
  );

  const onMouseLeave = useCallback(() => {
    cancelAnimationFrame(rafRef.current);

    const el = elementRef.current;
    if (!el) return;

    const animateBack = () => {
      posRef.current.x = lerp(posRef.current.x, 0, 0.1);
      posRef.current.y = lerp(posRef.current.y, 0, 0.1);
      if (el) {
        el.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px)`;
      }
      if (Math.abs(posRef.current.x) > 0.05 || Math.abs(posRef.current.y) > 0.05) {
        rafRef.current = requestAnimationFrame(animateBack);
      } else {
        if (el) el.style.transform = 'translate(0px, 0px)';
      }
    };
    rafRef.current = requestAnimationFrame(animateBack);
  }, []);

  return { elementRef, onMouseMove, onMouseLeave };
}
