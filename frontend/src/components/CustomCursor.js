import React, { useEffect, useRef } from 'react';

const CURSOR_TARGET_SELECTOR =
  'a, button, input, textarea, select, [role="button"], [data-cursor], [data-cursor-zone]';

function resolveCursorState(el) {
  if (!el) return { state: null, label: '' };

  const zone = el.getAttribute('data-cursor-zone');
  if (zone === 'normal') return { state: 'plain', label: '' };
  if (zone === 'lens') return { state: 'lens', label: '' };

  if (el.matches('input, textarea, select')) {
    return { state: 'text', label: '' };
  }

  const label = el.getAttribute('data-cursor') || '';
  return label ? { state: 'label', label } : { state: 'interactive', label: '' };
}

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const tintRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const canHover = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const tint = tintRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !tint || !label) return undefined;

    document.documentElement.classList.add('has-custom-cursor');

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let rafId = null;
    let isVisible = false;
    let currentState = null;
    let currentLabel = '';

    const setAttrAll = (attr, value) => {
      if (value === null) {
        ring.removeAttribute(attr);
        tint.removeAttribute(attr);
        dot.removeAttribute(attr);
      } else {
        ring.setAttribute(attr, value);
        tint.setAttribute(attr, value);
        dot.setAttribute(attr, value);
      }
    };

    const updateState = (target) => {
      const matched = target?.closest?.(CURSOR_TARGET_SELECTOR) || null;
      const next = resolveCursorState(matched);

      if (next.state !== currentState) {
        currentState = next.state;
        setAttrAll('data-state', next.state);
      }
      if (next.label !== currentLabel) {
        currentLabel = next.label;
        label.textContent = next.label;
      }
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;

      const ringTransform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = ringTransform;
      tint.style.transform = ringTransform;

      if (Math.abs(targetX - ringX) > 0.1 || Math.abs(targetY - ringY) > 0.1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        ringX = targetX;
        ringY = targetY;
        setAttrAll('data-visible', 'true');
      }
      updateState(e.target);
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const handleDown = () => setAttrAll('data-pressed', 'true');
    const handleUp = () => setAttrAll('data-pressed', null);
    const handleLeave = () => {
      isVisible = false;
      setAttrAll('data-visible', null);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('pointerleave', handleLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('pointerleave', handleLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="cursor-label"></span>
      </div>
      <div ref={tintRef} className="cursor-tint" aria-hidden="true"></div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true"></div>
    </>
  );
}
