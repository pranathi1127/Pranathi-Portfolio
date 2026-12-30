import React, { useEffect, useRef, useState } from 'react';

const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/#*';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Innovative character-decode role rotator with an accessible Pause / Play
 * control (WCAG 2.2.2) and static reduced-motion handling.
 */
export function RoleScrambler({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() => prefersReducedMotion());
  const [displayText, setDisplayText] = useState(roles[0]);
  const [isDecoding, setIsDecoding] = useState(false);
  const rafRef = useRef(null);

  useEffect(() => {
    const target = roles[roleIndex];

    if (prefersReducedMotion()) {
      setDisplayText(target);
      setIsDecoding(false);
      return;
    }

    let frame = 0;
    const totalFrames = Math.max(18, Math.round(target.length * 1.15));
    setIsDecoding(true);

    const step = () => {
      frame += 1;
      const revealedCount = Math.floor((frame / totalFrames) * target.length);

      let out = '';
      for (let i = 0; i < target.length; i += 1) {
        const ch = target[i];
        if (ch === ' ' || ch === '&' || ch === '(' || ch === ')') {
          out += ch;
        } else if (i < revealedCount) {
          out += ch;
        } else if (i < revealedCount + 4) {
          out += SCRAMBLE_GLYPHS[(frame * 7 + i * 13) % SCRAMBLE_GLYPHS.length];
        } else {
          out += ch === ch.toUpperCase() ? SCRAMBLE_GLYPHS[(frame + i * 3) % 26] : '·';
        }
      }

      setDisplayText(out);

      if (frame < totalFrames) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        setDisplayText(target);
        setIsDecoding(false);
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(step);

    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [roleIndex, roles]);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPaused, roles.length]);

  const currentLabel = roles[roleIndex];

  return (
    <div className="hero-typed-role">
      <span className="role-prefix">I am a</span>
      <span className={`role-text ${isDecoding ? 'is-decoding' : ''}`}>
        <span className="visually-hidden">{currentLabel}</span>
        <span aria-hidden="true">{displayText}</span>
      </span>
      <span className="role-cursor" aria-hidden="true"></span>
      <button
        type="button"
        className="role-toggle-btn"
        onClick={() => setIsPaused((p) => !p)}
        aria-label={isPaused ? 'Play role animation' : 'Pause role animation'}
        data-cursor={isPaused ? 'Play' : 'Pause'}
      >
        <i className={isPaused ? 'fa-solid fa-play' : 'fa-solid fa-pause'} aria-hidden="true"></i>
      </button>
    </div>
  );
}

/**
 * Editorial section header with scroll-triggered mask rise and underline sweep.
 */
export function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-header" data-reveal="section-head">
      <span className="section-eyebrow">
        <span className="eyebrow-dot" aria-hidden="true"></span>
        {eyebrow}
      </span>
      <h2 className="section-title" data-cursor-zone="lens">
        <span className="title-mask-line">{title}</span>
      </h2>
      <p className="section-desc">{description}</p>
    </div>
  );
}
