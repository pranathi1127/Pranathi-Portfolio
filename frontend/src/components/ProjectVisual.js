import React from 'react';

/**
 * Pure HTML/SVG Neo-Brutalist interactive preview windows for each project card.
 * Uses crisp #1A1A1A ink borders and the candy-pop palette (Coral, Teal, Violet, Yellow).
 */
export default function ProjectVisual({ type }) {
  if (type === 'learnloop') {
    return (
      <div className="project-visual pv-learnloop" aria-hidden="true">
        <div className="pv-chrome">
          <span className="pv-dot pv-dot-coral"></span>
          <span className="pv-dot pv-dot-yellow"></span>
          <span className="pv-dot pv-dot-teal"></span>
          <span className="pv-url">learnloop.app</span>
        </div>
        <div className="pv-stage">
          <div className="ll-quiz-card">
            <div className="ll-quiz-tag">
              <i className="fa-solid fa-fire"></i> Streak Active
            </div>
            <div className="ll-quiz-lines">
              <span className="ll-line ll-line-lg"></span>
              <span className="ll-line ll-line-sm"></span>
            </div>
            <div className="ll-progress-track">
              <span className="ll-progress-fill"></span>
            </div>
          </div>
          <div className="ll-podium">
            <span className="ll-bar ll-bar-2"></span>
            <span className="ll-bar ll-bar-1"></span>
            <span className="ll-bar ll-bar-3"></span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'extinctera') {
    return (
      <div className="project-visual pv-extinctera" aria-hidden="true">
        <div className="pv-chrome">
          <span className="pv-dot pv-dot-coral"></span>
          <span className="pv-dot pv-dot-yellow"></span>
          <span className="pv-dot pv-dot-teal"></span>
          <span className="pv-url">extinctera.ml</span>
        </div>
        <div className="pv-stage ee-stage">
          <svg className="ee-plot" viewBox="0 0 220 90" fill="none">
            <line x1="20" y1="74" x2="200" y2="74" stroke="#1A1A1A" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="20" y1="14" x2="20" y2="74" stroke="#1A1A1A" strokeWidth="2.4" strokeLinecap="round" />
            <path
              d="M28 66 C 68 58, 92 24, 138 30 C 166 34, 178 18, 196 14 L196 74 L28 74 Z"
              fill="rgba(255, 225, 86, 0.45)"
            />
            <path
              className="ee-curve"
              d="M28 66 C 68 58, 92 24, 138 30 C 166 34, 178 18, 196 14"
              stroke="#1A1A1A"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle className="ee-node ee-n1" cx="56" cy="56" r="5.5" fill="#FF6B6B" stroke="#1A1A1A" strokeWidth="2.2" />
            <circle className="ee-node ee-n2" cx="102" cy="34" r="6" fill="#FFE156" stroke="#1A1A1A" strokeWidth="2.2" />
            <circle className="ee-node ee-n3" cx="144" cy="30" r="5.5" fill="#9B7BFF" stroke="#1A1A1A" strokeWidth="2.2" />
            <circle className="ee-node ee-n4" cx="182" cy="20" r="6" fill="#4ECDC4" stroke="#1A1A1A" strokeWidth="2.2" />
          </svg>
          <div className="ee-scan-line"></div>
          <span className="ee-chip">
            <i className="fa-solid fa-layer-group"></i> Classifier
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual pv-studydesk" aria-hidden="true">
      <div className="pv-chrome">
        <span className="pv-dot pv-dot-coral"></span>
        <span className="pv-dot pv-dot-yellow"></span>
        <span className="pv-dot pv-dot-teal"></span>
        <span className="pv-url">study-desk.ai</span>
      </div>
      <div className="pv-stage sd-stage">
        <div className="sd-deck">
          <div className="sd-card sd-card-back">
            <span className="sd-mini-label">Re-Test</span>
          </div>
          <div className="sd-card sd-card-mid">
            <span className="sd-mini-label">Quiz</span>
          </div>
          <div className="sd-card sd-card-front">
            <span className="sd-sparkle">
              <i className="fa-solid fa-wand-magic-sparkles"></i> Flashcard
            </span>
            <span className="sd-line sd-line-a"></span>
            <span className="sd-line sd-line-b"></span>
          </div>
        </div>
      </div>
    </div>
  );
}
