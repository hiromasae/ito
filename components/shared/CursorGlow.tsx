'use client';

import { useEffect, useRef } from 'react';

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const move = (e: MouseEvent) => {
      el.style.opacity = '1';
      // Direct DOM write — no React state — keeps this in sync with the cursor
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };

    const leave = () => { el.style.opacity = '0'; };

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
    };
  }, []);

  return null;
}
