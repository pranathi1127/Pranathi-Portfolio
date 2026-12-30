import React from 'react';

/**
 * Pure decorative SVG shapes & design-tool motifs inspired by Neo-Brutalism
 * and vector editor graphics (bounding-box handles, bezier curve, sparkles,
 * triangles, semicircles, dot matrices, crosshairs, stars).
 */
export function HeroNeoShapes() {
  return (
    <div className="neo-shapes-layer hero-shapes" aria-hidden="true">
      {/* Top-left yellow mini grid patch */}
      <svg className="neo-shape shape-grid-patch" viewBox="0 0 88 64" fill="none">
        <rect x="2" y="2" width="84" height="60" rx="6" fill="#FFE156" stroke="#1A1A1A" strokeWidth="3" />
        <line x1="23" y1="2" x2="23" y2="62" stroke="#1A1A1A" strokeWidth="2" />
        <line x1="44" y1="2" x2="44" y2="62" stroke="#1A1A1A" strokeWidth="2" />
        <line x1="65" y1="2" x2="65" y2="62" stroke="#1A1A1A" strokeWidth="2" />
        <line x1="2" y1="22" x2="86" y2="22" stroke="#1A1A1A" strokeWidth="2" />
        <line x1="2" y1="42" x2="86" y2="42" stroke="#1A1A1A" strokeWidth="2" />
      </svg>

      {/* Bounding-box green/teal vector square with resize handles */}
      <svg className="neo-shape shape-bbox-green" viewBox="0 0 68 68" fill="none">
        <rect x="9" y="9" width="50" height="50" fill="#6BCB77" stroke="#1A1A1A" strokeWidth="2.8" />
        <rect x="4" y="4" width="10" height="10" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.4" />
        <rect x="54" y="4" width="10" height="10" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.4" />
        <rect x="4" y="54" width="10" height="10" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.4" />
        <rect x="54" y="54" width="10" height="10" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.4" />
      </svg>

      {/* Floating 5-point sunny star */}
      <svg className="neo-shape shape-star-yellow" viewBox="0 0 40 40" fill="none">
        <path
          d="M20 3 L24.9 13.8 L36.6 15.2 L27.9 23.2 L30.2 34.8 L20 29 L9.8 34.8 L12.1 23.2 L3.4 15.2 L15.1 13.8 Z"
          fill="#FFE156"
          stroke="#1A1A1A"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </svg>

      {/* Coral diamond sticker */}
      <svg className="neo-shape shape-diamond-coral" viewBox="0 0 36 36" fill="none">
        <rect
          x="18"
          y="3"
          width="21"
          height="21"
          rx="3"
          transform="rotate(45 18 3)"
          fill="#FF6B6B"
          stroke="#1A1A1A"
          strokeWidth="2.6"
        />
      </svg>

      {/* 4-point sparkle */}
      <svg className="neo-shape shape-sparkle-violet" viewBox="0 0 44 44" fill="none">
        <path
          d="M22 3 C23 15, 29 21, 41 22 C29 23, 23 29, 22 41 C21 29, 15 23, 3 22 C15 21, 21 15, 22 3 Z"
          fill="#9B7BFF"
          stroke="#1A1A1A"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>

      {/* Blue/sky triangle */}
      <svg className="neo-shape shape-triangle-sky" viewBox="0 0 64 58" fill="none">
        <polygon
          points="32,6 58,52 6,52"
          fill="#70D6FF"
          stroke="#1A1A1A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>

      {/* Coral semicircle */}
      <svg className="neo-shape shape-semi-coral" viewBox="0 0 60 36" fill="none">
        <path
          d="M4 32 A26 26 0 0 1 56 32 Z"
          fill="#FF6B6B"
          stroke="#1A1A1A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>

      {/* Tiny rotated mint square */}
      <svg className="neo-shape shape-square-teal" viewBox="0 0 28 28" fill="none">
        <rect
          x="5"
          y="5"
          width="18"
          height="18"
          rx="3"
          fill="#4ECDC4"
          stroke="#1A1A1A"
          strokeWidth="2.6"
        />
      </svg>

      {/* Crosshair + registration marker */}
      <svg className="neo-shape shape-crosshair" viewBox="0 0 40 40" fill="none">
        <rect x="19" y="19" width="12" height="12" fill="#FFC2C7" />
        <line x1="20" y1="6" x2="20" y2="34" stroke="#1A1A1A" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="6" y1="20" x2="34" y2="20" stroke="#1A1A1A" strokeWidth="2.6" strokeLinecap="round" />
      </svg>

      {/* Small bezier handle curve */}
      <svg className="neo-shape shape-bezier" viewBox="0 0 120 42" fill="none">
        <line x1="12" y1="12" x2="108" y2="12" stroke="#1A1A1A" strokeWidth="2.2" />
        <path d="M16 36 C 28 12, 92 12, 104 36" stroke="#1A1A1A" strokeWidth="2.6" fill="none" />
        <rect x="6" y="6" width="12" height="12" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.2" />
        <rect x="102" y="6" width="12" height="12" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.2" />
        <circle cx="60" cy="12" r="5" fill="#FFE156" stroke="#1A1A1A" strokeWidth="2.2" />
      </svg>
    </div>
  );
}

/**
 * Lightweight section corner accents (sparkle, square, crosshair, dot cluster)
 * to tie every section into the same playful Neo-Brutalist canvas.
 */
export function SectionNeoAccent({ variant = 'projects' }) {
  if (variant === 'projects') {
    return (
      <div className="section-deco-layer" aria-hidden="true">
        <svg className="neo-shape sec-deco sec-deco-tl" viewBox="0 0 40 40" fill="none">
          <path
            d="M20 3 L24.9 13.8 L36.6 15.2 L27.9 23.2 L30.2 34.8 L20 29 L9.8 34.8 L12.1 23.2 L3.4 15.2 L15.1 13.8 Z"
            fill="#FFE156"
            stroke="#1A1A1A"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        </svg>
        <svg className="neo-shape sec-deco sec-deco-tr" viewBox="0 0 46 46" fill="none">
          <polygon points="23,4 42,40 4,40" fill="#70D6FF" stroke="#1A1A1A" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
        <svg className="neo-shape sec-deco sec-deco-br" viewBox="0 0 36 36" fill="none">
          <rect x="5" y="5" width="26" height="26" rx="4" fill="#9B7BFF" stroke="#1A1A1A" strokeWidth="2.8" />
        </svg>
      </div>
    );
  }

  if (variant === 'education') {
    return (
      <div className="section-deco-layer" aria-hidden="true">
        <svg className="neo-shape sec-deco sec-deco-tl" viewBox="0 0 56 32" fill="none">
          <path d="M4 28 A24 24 0 0 1 52 28 Z" fill="#4ECDC4" stroke="#1A1A1A" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
        <svg className="neo-shape sec-deco sec-deco-tr" viewBox="0 0 40 40" fill="none">
          <rect x="19" y="19" width="12" height="12" fill="#FFE156" />
          <line x1="20" y1="6" x2="20" y2="34" stroke="#1A1A1A" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="6" y1="20" x2="34" y2="20" stroke="#1A1A1A" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (variant === 'skills') {
    return (
      <div className="section-deco-layer" aria-hidden="true">
        <svg className="neo-shape sec-deco sec-deco-tl" viewBox="0 0 44 44" fill="none">
          <path
            d="M22 3 C23 15, 29 21, 41 22 C29 23, 23 29, 22 41 C21 29, 15 23, 3 22 C15 21, 21 15, 22 3 Z"
            fill="#FF6B6B"
            stroke="#1A1A1A"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        </svg>
        <svg className="neo-shape sec-deco sec-deco-tr" viewBox="0 0 54 54" fill="none">
          <rect x="9" y="9" width="36" height="36" fill="#FFE156" stroke="#1A1A1A" strokeWidth="2.6" />
          <rect x="4" y="4" width="9" height="9" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.2" />
          <rect x="41" y="4" width="9" height="9" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.2" />
          <rect x="4" y="41" width="9" height="9" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.2" />
          <rect x="41" y="41" width="9" height="9" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.2" />
        </svg>
      </div>
    );
  }

  return (
    <div className="section-deco-layer" aria-hidden="true">
      <svg className="neo-shape sec-deco sec-deco-tl" viewBox="0 0 36 36" fill="none">
        <rect
          x="18"
          y="3"
          width="21"
          height="21"
          rx="3"
          transform="rotate(45 18 3)"
          fill="#FF9F68"
          stroke="#1A1A1A"
          strokeWidth="2.6"
        />
      </svg>
      <svg className="neo-shape sec-deco sec-deco-tr" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="14" fill="#70D6FF" stroke="#1A1A1A" strokeWidth="2.8" />
      </svg>
    </div>
  );
}
