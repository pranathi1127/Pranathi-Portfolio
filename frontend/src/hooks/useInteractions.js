import { useEffect, useRef, useState } from 'react';

const prefersFinePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Updates --spot-x / --spot-y CSS variables on the root app container so the
 * ambient grid spotlight tracks the user's pointer without React re-renders.
 */
export function useAmbientSpotlight(containerRef) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !prefersFinePointer() || prefersReducedMotion()) return;

    let rafId = null;
    let nextX = -999;
    let nextY = -999;

    const commit = () => {
      el.style.setProperty('--spot-x', `${nextX}px`);
      el.style.setProperty('--spot-y', `${nextY}px`);
      rafId = null;
    };

    const handleMove = (e) => {
      nextX = e.clientX;
      nextY = e.clientY;
      if (!rafId) rafId = window.requestAnimationFrame(commit);
    };

    const handleEnter = () => el.setAttribute('data-spotlight', 'active');
    const handleLeave = () => el.removeAttribute('data-spotlight');

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerenter', handleEnter);
    document.addEventListener('pointerleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerenter', handleEnter);
      document.removeEventListener('pointerleave', handleLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [containerRef]);
}

/**
 * Returns pointer handlers that drive smooth 3D perspective tilt and a
 * cursor-tracking glare/border spotlight via CSS custom properties.
 */
export function useTiltCard({ maxTilt = 4.5 } = {}) {
  const ref = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e) => {
    const node = ref.current;
    if (!node || !prefersFinePointer() || prefersReducedMotion()) return;

    const rect = node.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));

    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      node.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`);
      node.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`);
      node.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      node.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
      node.setAttribute('data-tilting', 'true');
    });
  };

  const handlePointerLeave = () => {
    const node = ref.current;
    if (!node) return;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    node.style.setProperty('--tilt-x', '0deg');
    node.style.setProperty('--tilt-y', '0deg');
    node.removeAttribute('data-tilting');
  };

  return { ref, onPointerMove: handlePointerMove, onPointerLeave: handlePointerLeave };
}

/**
 * Magnetic hover pull using individual CSS `translate` so it composes cleanly
 * with press scale and hover transforms.
 */
export function useMagnetic(strength = 0.22) {
  const ref = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const onPointerMove = (e) => {
    const node = ref.current;
    if (!node || !prefersFinePointer() || prefersReducedMotion()) return;
    const rect = node.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      node.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
      node.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
    });
  };

  const onPointerLeave = () => {
    const node = ref.current;
    if (!node) return;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    node.style.setProperty('--mag-x', '0px');
    node.style.setProperty('--mag-y', '0px');
  };

  return { ref, onPointerMove, onPointerLeave };
}

/**
 * Observes elements marked with `[data-reveal]` and toggles `data-revealed="true"`
 * when they enter the viewport. Also gracefully handles browsers lacking
 * IntersectionObserver or users with prefers-reduced-motion.
 */
export function useScrollReveal(deps = []) {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!targets.length) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.setAttribute('data-revealed', 'true'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', 'true');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -20px 0px' }
    );

    targets.forEach((el) => {
      if (el.getAttribute('data-revealed') !== 'true') {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * Smoothly counts up a numeric metric once when rendered (instant under reduced motion).
 */
export function useCountUp(target, decimals = 2, duration = 1100) {
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : 0));

  useEffect(() => {
    if (prefersReducedMotion()) {
      setValue(target);
      return;
    }

    let start = null;
    let rafId = null;

    const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const tick = (timestamp) => {
      if (start === null) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(1, elapsed / duration);
      setValue(target * easeOutExpo(progress));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    const delayId = window.setTimeout(() => {
      rafId = window.requestAnimationFrame(tick);
    }, 280);

    return () => {
      window.clearTimeout(delayId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, duration]);

  return value.toFixed(decimals);
}

/**
 * Tracks active scroll progress (0..100) for fallback progress bar & back-to-top ring,
 * and active section id using IntersectionObserver + bottom-edge detection.
 */
export function useScrollSpy(sectionIds) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'hero');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateScrollMetrics = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollY / maxScroll) * 100)) : 0;
      setScrollProgress(progress);
      setShowBackToTop(scrollY > 420);

      // Ensure last section activates when user scrolls near the bottom
      if (maxScroll > 0 && scrollY >= maxScroll - 80) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
      }
    };

    updateScrollMetrics();
    window.addEventListener('scroll', updateScrollMetrics, { passive: true });
    window.addEventListener('resize', updateScrollMetrics, { passive: true });

    let observer;
    if (typeof IntersectionObserver !== 'undefined') {
      const ratios = new Map();
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            ratios.set(entry.target.id, entry.intersectionRatio);
          });

          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          if (maxScroll > 0 && window.scrollY >= maxScroll - 80) {
            setActiveSection(sectionIds[sectionIds.length - 1]);
            return;
          }

          let bestId = null;
          let bestScore = 0;
          sectionIds.forEach((id) => {
            const ratio = ratios.get(id) || 0;
            if (ratio > bestScore) {
              bestScore = ratio;
              bestId = id;
            }
          });
          if (bestId) setActiveSection(bestId);
        },
        {
          rootMargin: '-25% 0px -40% 0px',
          threshold: [0, 0.15, 0.35, 0.6, 0.85],
        }
      );

      sectionIds.forEach((id) => {
        const node = document.getElementById(id);
        if (node) observer.observe(node);
      });
    }

    return () => {
      window.removeEventListener('scroll', updateScrollMetrics);
      window.removeEventListener('resize', updateScrollMetrics);
      if (observer) observer.disconnect();
    };
  }, [sectionIds]);

  return { scrollProgress, activeSection, showBackToTop };
}
