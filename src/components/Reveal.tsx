'use client';

import React, { useEffect, useRef, useState } from 'react';

type Variant = 'up' | 'left' | 'right' | 'zoom' | 'grow';

/**
 * Scroll-reveal wrapper. Content is fully visible on the server / without JS;
 * elements that start below the fold are armed on the client and animate in
 * once they scroll into view.
 */
export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
  style,
}: {
  children?: React.ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'armed' | 'visible'>('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) return; // already on screen

    setState('armed');
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState('visible');
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls =
    state === 'idle'
      ? className
      : `aisa-reveal ${state === 'visible' ? 'is-visible' : ''} ${className}`;

  return (
    <div
      ref={ref}
      data-reveal={variant}
      className={cls}
      style={{ ...style, ['--d' as string]: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
