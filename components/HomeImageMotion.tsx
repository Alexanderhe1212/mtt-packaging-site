'use client';

import { useEffect } from 'react';

/**
 * Lightweight progressive enhancement:
 * - Zero JS bundle dependency on `motion` (~35 KB saved on homepage startup).
 * - Hero image paints immediately at 100% visibility with zero clip-path LCP delay.
 * - Below-the-fold image frames use native IntersectionObserver + GPU opacity/transform.
 */
export default function HomeImageMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.home-v4');
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const seen = new WeakSet<Element>();
    const frames = Array.from(
      root.querySelectorAll<HTMLElement>(
        '[data-home-image]:not([data-home-image="hero"])',
      ),
    )
      .map((img) => img.parentElement)
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || seen.has(entry.target)) continue;
          seen.add(entry.target);
          observer.unobserve(entry.target);
          entry.target.animate(
            [
              { opacity: 0.72, transform: 'translate3d(0, 10px, 0)' },
              { opacity: 1, transform: 'translate3d(0, 0, 0)' },
            ],
            {
              duration: 380,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            },
          );
        }
      },
      { rootMargin: '60px 0px', threshold: 0.08 },
    );

    frames.forEach((frame) => observer.observe(frame));
    return () => observer.disconnect();
  }, []);

  return null;
}
