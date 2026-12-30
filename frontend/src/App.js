import React, { useEffect, useMemo, useRef, useState } from 'react';
import CustomCursor from './components/CustomCursor';
import { RoleScrambler, SectionHeading } from './components/KineticText';
import { HeroNeoShapes, SectionNeoAccent } from './components/NeoShapes';
import ProjectModal from './components/ProjectModal';
import ProjectVisual from './components/ProjectVisual';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION_COURSES,
  INTERNSHIPS,
  MARQUEE_ITEMS,
  NAV_LINKS,
  PROFILE_CONTACT,
  PROJECTS,
  ROLES,
  SKILL_CATEGORIES,
  SWATCH_THEMES,
} from './data/portfolioData';
import {
  useAmbientSpotlight,
  useCountUp,
  useMagnetic,
  useScrollReveal,
  useScrollSpy,
  useTiltCard,
} from './hooks/useInteractions';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);
const FILTER_CATEGORIES = ['All', 'Web Development', 'Machine Learning', 'AI & Next-Gen'];
const THEME_STORAGE_KEY = 'pranathi-portfolio-theme';

function loadSavedSwatch() {
  try {
    const savedId = window.localStorage.getItem(THEME_STORAGE_KEY);
    return SWATCH_THEMES.find((swatch) => swatch.id === savedId) || SWATCH_THEMES[0];
  } catch {
    return SWATCH_THEMES[0];
  }
}

function MagneticLink({ className, children, strength = 0.2, ...props }) {
  const magnetic = useMagnetic(strength);
  return (
    <a className={`${className} magnetic-control`} {...magnetic} {...props}>
      {children}
    </a>
  );
}

function MagneticButton({ className, children, strength = 0.2, type = 'button', ...props }) {
  const magnetic = useMagnetic(strength);
  return (
    <button type={type} className={`${className} magnetic-control`} {...magnetic} {...props}>
      {children}
    </button>
  );
}

function ProjectCard({ project, index, onInspect }) {
  const tilt = useTiltCard({ maxTilt: 3.5 });

  return (
    <article
      className="project-card tilt-card"
      data-reveal="card"
      style={{ '--reveal-index': index, '--card-header-bg': project.headerColor }}
      {...tilt}
    >
      <div className="tilt-glare" aria-hidden="true"></div>

      <div className="project-card-header">
        <span className="project-badge">{project.badgeText}</span>
        <span className="project-category-label">{project.category}</span>
      </div>

      <button
        type="button"
        className="project-visual-trigger"
        onClick={() => onInspect(project)}
        aria-label={`Preview ${project.shortTitle} details`}
        data-cursor="Inspect"
      >
        <ProjectVisual type={project.visualType} />
        <span className="project-visual-pill" aria-hidden="true">
          <i className="fa-solid fa-expand"></i>
          Quick View
        </span>
      </button>

      <div className="project-card-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        {project.impact && (
          <div className="project-impact-box">
            <i className="fa-solid fa-award" aria-hidden="true"></i>
            <span>{project.impact}</span>
          </div>
        )}

        {project.features && (
          <ul className="project-feature-list">
            {project.features.map((feat) => (
              <li key={feat}>
                <i className="fa-solid fa-square-check" aria-hidden="true"></i>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="project-tags-wrap">
          {project.tags.map((tag) => (
            <span key={tag} className="project-tech-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="project-card-footer">
        <a
          href={project.demoLink}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link-primary"
          aria-label={`Open live demo for ${project.shortTitle}`}
          data-cursor="Open ↗"
        >
          <span>Live Demo</span>
          <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </a>

        <div className="project-footer-secondary">
          <button
            type="button"
            className="project-link-icon"
            onClick={() => onInspect(project)}
            aria-label={`Quick view details for ${project.shortTitle}`}
            data-cursor="Inspect"
          >
            <i className="fa-solid fa-expand" aria-hidden="true"></i>
          </button>
          <a
            href={project.codeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link-secondary"
            aria-label={`View source code for ${project.shortTitle} on GitHub`}
            data-cursor="Code"
          >
            <i className="fa-brands fa-github" aria-hidden="true"></i>
            <span>Code</span>
          </a>
        </div>
      </div>
    </article>
  );
}

function App() {
  const appRef = useRef(null);
  const toastTimerRef = useRef(null);
  const copyTimerRef = useRef(null);
  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const messageInputRef = useRef(null);

  const [activeSwatch, setActiveSwatch] = useState(loadSavedSwatch);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [copiedKey, setCopiedKey] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  const profileImages = useMemo(
    () => [
      `${process.env.PUBLIC_URL}/pranathi_profile.png`,
      `${process.env.PUBLIC_URL}/profile.jpg`,
      `${process.env.PUBLIC_URL}/profile.png`,
    ],
    []
  );

  // Contact Form State & Validation
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [touchedFields, setTouchedFields] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const supportsScrollTimeline = useMemo(() => {
    if (typeof window === 'undefined' || !window.CSS || !window.CSS.supports) return false;
    return window.CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');
  }, []);

  const { scrollProgress, activeSection, showBackToTop } = useScrollSpy(SECTION_IDS);
  useAmbientSpotlight(appRef);
  useScrollReveal([activeFilter]);
  const photoTilt = useTiltCard({ maxTilt: 4.5 });
  const cgpaDisplay = useCountUp(9.28, 2, 1000);
  const projectCountDisplay = useCountUp(3, 0, 750);

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === activeFilter),
    [activeFilter]
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, activeSwatch.id);
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', activeSwatch.block);
  }, [activeSwatch]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 920) setMobileMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  const copyText = async (value, key, message) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const helper = document.createElement('textarea');
        helper.value = value;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopiedKey(key);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedKey(''), 2200);
      showToast(message);
    } catch (err) {
      showToast(`Copy manually: ${value}`);
    }
  };

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const reduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  const validateField = (name, value) => {
    const trimmed = value.trim();
    if (name === 'name' && !trimmed) return 'Please enter your name.';
    if (name === 'email') {
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Please enter a valid email address.';
      }
    }
    if (name === 'message' && !trimmed) return 'Please write a short message before sending.';
    return '';
  };

  const handleFieldChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      const nextErr = validateField(name, value);
      if (!nextErr) {
        setFieldErrors((prev) => ({ ...prev, [name]: '' }));
      }
    }
  };

  const handleFieldBlur = (name) => {
    setTouchedFields((prev) => ({ ...prev, [name]: true }));
    if (formData[name].trim() || touchedFields[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: validateField(name, formData[name]) }));
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const errors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      message: validateField('message', formData.message),
    };
    setFieldErrors(errors);
    setTouchedFields({ name: true, email: true, message: true });

    if (errors.name) {
      nameInputRef.current?.focus();
      showToast('Please fix the highlighted fields before sending.');
      return;
    }
    if (errors.email) {
      emailInputRef.current?.focus();
      showToast('Please enter a valid email address.');
      return;
    }
    if (errors.message) {
      messageInputRef.current?.focus();
      showToast('Please add a message before submitting.');
      return;
    }

    setIsSubmitting(true);
    try {
      let endpoint = '/api/contact';
      let response;

      try {
        response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
      } catch (networkErr) {
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
          endpoint = 'http://localhost:5001/api/contact';
          response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
          });
        } else {
          throw networkErr;
        }
      }

      const contentType = response.headers.get('content-type') || '';
      if (
        !contentType.includes('application/json') &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
      ) {
        endpoint = 'http://localhost:5001/api/contact';
        response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
      }

      const data = await response.json();

      if (response.ok && data.success !== false) {
        showToast('Thank you! Your message has been sent directly to Pranathi.');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setFieldErrors({});
        setTouchedFields({});
      } else {
        showToast(data.error || 'Failed to deliver message. Please email directly.');
      }
    } catch (err) {
      showToast('Unable to reach mail server right now — please email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const ringRadius = 22;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset = ringCircumference * (1 - scrollProgress / 100);

  return (
    <div
      ref={appRef}
      className="portfolio-app"
      data-theme={activeSwatch.id}
    >
      {/* Ambient cursor-tracking grid spotlight */}
      <div className="ambient-spotlight-layer" aria-hidden="true"></div>
      <div className="ambient-dot-reveal" aria-hidden="true"></div>

      {/* Desktop custom cursor (borderless lavender lens + small violet dot + violet text tint) */}
      <CustomCursor />

      {/* Skip Link */}
      <a href="#hero-heading" className="skip-link visually-hidden">
        Skip to main content
      </a>

      {/* Scroll Progress Bar */}
      <div
        className={`scroll-progress-bar ${supportsScrollTimeline ? 'sda-progress' : ''}`}
        style={supportsScrollTimeline ? undefined : { transform: `scaleX(${scrollProgress / 100})` }}
        aria-hidden="true"
      ></div>

      {/* Sticky Header Navbar */}
      <header className="header-nav">
        <div className="container">
          <div className="nav-container">
            <button
              type="button"
              onClick={() => scrollToSection('hero')}
              className="logo-brand"
              aria-label="Poorna Pranathi Yarnagula — Back to top"
              data-cursor="Top"
            >
              <div className="logo-badge">
                <svg
                  className="logo-woman-icon"
                  viewBox="0 0 122.88 119.08"
                  width="20"
                  height="20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M29.86,66.76a21.3,21.3,0,0,1-10-6.3c6.7-2.52,9.79-10.44,10.22-22.28.32-8.8-1.51-11.56,1.49-20.25C37.51.74,59.49-5.14,71.74,4.92,81.33,3.9,91,8.85,93.1,23.65c1.55,11.06-1.75,18,1.73,28.17a15.87,15.87,0,0,0,8.19,9.7c-2.62,2.5-6.4,4.15-11,5.26-3.51.86-9.86,1.52-17.25,1.91v5.19L82,83.49,61.43,99.86,40.87,83.63l5.49-9.22V68.84c-7.17-.34-13.24-1-16.5-2.08Zm62,25A71.82,71.82,0,0,0,80,74.83c33.21,12.85,33.47,9,42.91,44.25H0c9.42-35.2,9.7-31.41,42.91-44.25A71.82,71.82,0,0,0,31,91.75l9.22-.23,20.73,16.55L82.67,91.52l9.23.23Z"
                  />
                </svg>
              </div>
              <span className="logo-text">
                Pranathi<span className="logo-dot">.</span>
              </span>
            </button>

            <nav
              id="primary-nav"
              aria-label="Primary"
              className={`nav-menu ${mobileMenuOpen ? 'mobile-open' : ''}`}
            >
              {NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    scrollToSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`nav-item-link ${activeSection === item.id ? 'active' : ''}`}
                  aria-current={activeSection === item.id ? 'location' : undefined}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="nav-actions">
              <MagneticLink
                href={PROFILE_CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-sm"
                aria-label="GitHub profile (pranathi1127)"
                data-cursor="GitHub ↗"
              >
                <i className="fa-brands fa-github" aria-hidden="true"></i>
                <span className="hide-on-mobile">GitHub</span>
              </MagneticLink>

              <button
                type="button"
                className="mobile-toggle-btn"
                onClick={() => setMobileMenuOpen((open) => !open)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="primary-nav"
              >
                <i
                  className={mobileMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}
                  aria-hidden="true"
                ></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="main-content">
        {/* ==================================================================
            1. HERO SECTION — COLOR-BLOCKED NEO-BRUTALIST SHOWCASE
            ================================================================== */}
        <section id="hero" className="section-hero" data-cursor-zone="lens">
          {/* Corner Color Blocks (inspired by Image 1) */}
          <div className="hero-block-tr" aria-hidden="true"></div>
          <div className="hero-block-bl" aria-hidden="true"></div>

          {/* Vector Shapes & Design-Tool Stickers */}
          <HeroNeoShapes />

          <div className="container hero-container">
            {/* Top Utility Row: Status Pill + Interactive 6-Dot Swatch Palette */}
            <div className="hero-top-bar hero-enter hero-enter-1">
              <div className="status-pill">
                <span className="status-bell" aria-hidden="true">
                  <i className="fa-solid fa-bolt"></i>
                </span>
                <span className="status-text">
                  Open to Tech Internships &amp; Software Engineering Roles
                </span>
              </div>

              <div className="swatch-bar" role="group" aria-label="Accent color theme">
                {SWATCH_THEMES.map((swatch) => (
                  <button
                    key={swatch.id}
                    type="button"
                    className={`swatch-dot ${activeSwatch.id === swatch.id ? 'is-active' : ''}`}
                    style={{ backgroundColor: swatch.block }}
                    onClick={() => {
                      setActiveSwatch(swatch);
                      showToast(`Accent switched to ${swatch.label}`);
                    }}
                    aria-label={`Set hero accent color to ${swatch.label}`}
                    aria-pressed={activeSwatch.id === swatch.id}
                    data-cursor="Color"
                  />
                ))}
              </div>
            </div>

            <div className="hero-grid">
              {/* Left Column: Editorial Intro & CTAs */}
              <div className="hero-content">
                <h1 id="hero-heading" tabIndex={-1} className="hero-title">
                  <span className="hero-line-clip">
                    <span className="hero-line-inner hero-enter-line-1">Poorna Pranathi</span>
                  </span>{' '}
                  <span className="hero-line-clip">
                    <span className="hero-name-highlight hero-line-inner hero-enter-line-2">
                      Yarnagula
                    </span>
                  </span>
                </h1>

                <div className="hero-enter hero-enter-2">
                  <RoleScrambler roles={ROLES} />
                </div>

                <p className="hero-summary hero-enter hero-enter-3">
                  Computer Science &amp; Engineering (Data Science) undergraduate at{' '}
                  <strong>Raghu Engineering College</strong> with a <strong>9.28 CGPA</strong>.
                  Passionate about engineering full-stack web applications with Python &amp; MERN,
                  developing predictive Machine Learning systems, and solving algorithmic problems.
                </p>

                {/* Boxed Counter Metrics Strip (inspired by Image 2 counter tiles) */}
                <div className="hero-metrics-strip hero-enter hero-enter-4">
                  <div className="metric-tile tile-yellow">
                    <span className="metric-value tabular-nums" aria-label="9.28">
                      {cgpaDisplay}
                    </span>
                    <span className="metric-label">CGPA / 10</span>
                  </div>
                  <div className="metric-tile tile-teal">
                    <span className="metric-value tabular-nums" aria-label="3+">
                      {projectCountDisplay}+
                    </span>
                    <span className="metric-label">Core Projects</span>
                  </div>
                  <div className="metric-tile tile-violet">
                    <span className="metric-value">Rd 2</span>
                    <span className="metric-label">Flipkart GRiD 8.0</span>
                  </div>
                  <div className="metric-tile tile-coral">
                    <span className="metric-value">Infosys</span>
                    <span className="metric-label">Springboard</span>
                  </div>
                </div>

                {/* Hero CTAs */}
                <div className="hero-actions hero-enter hero-enter-5">
                  <MagneticButton
                    onClick={() => scrollToSection('projects')}
                    className="btn-primary shimmer-btn"
                    data-cursor="Explore"
                  >
                    <span>View Projects</span>
                    <i className="fa-solid fa-arrow-right btn-icon-nudge" aria-hidden="true"></i>
                  </MagneticButton>

                  <MagneticLink
                    href={PROFILE_CONTACT.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary shimmer-btn"
                    data-cursor="Open ↗"
                  >
                    <i className="fa-solid fa-code" aria-hidden="true"></i>
                    <span>LeetCode Profile</span>
                  </MagneticLink>

                  <MagneticButton
                    onClick={() =>
                      copyText(
                        PROFILE_CONTACT.email,
                        'hero-email',
                        `Email copied to clipboard: ${PROFILE_CONTACT.email}`
                      )
                    }
                    className={`btn-outline ${copiedKey === 'hero-email' ? 'is-copied' : ''}`}
                    data-cursor={copiedKey === 'hero-email' ? 'Copied!' : 'Copy'}
                  >
                    <i
                      className={
                        copiedKey === 'hero-email'
                          ? 'fa-solid fa-check'
                          : 'fa-regular fa-copy'
                      }
                      aria-hidden="true"
                    ></i>
                    <span>{copiedKey === 'hero-email' ? 'Copied!' : 'Copy Email'}</span>
                  </MagneticButton>
                </div>

                {/* Neo-Brutalist Colorful Rounded-Square Icon Bar (inspired by Image 1) */}
                <div className="hero-social-links hero-enter hero-enter-6">
                  <span className="social-label">Connect:</span>
                  <MagneticLink
                    href={PROFILE_CONTACT.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link sq-yellow"
                    aria-label="GitHub (pranathi1127)"
                    strength={0.28}
                    data-cursor="GitHub"
                  >
                    <i className="fa-brands fa-github" aria-hidden="true"></i>
                  </MagneticLink>
                  <MagneticLink
                    href={PROFILE_CONTACT.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link sq-sky"
                    aria-label="LinkedIn (pranathiyarnagula)"
                    strength={0.28}
                    data-cursor="LinkedIn"
                  >
                    <i className="fa-brands fa-linkedin-in" aria-hidden="true"></i>
                  </MagneticLink>
                  <MagneticLink
                    href={PROFILE_CONTACT.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link sq-violet"
                    aria-label="LeetCode (pranathii_1127)"
                    strength={0.28}
                    data-cursor="LeetCode"
                  >
                    <i className="fa-solid fa-terminal" aria-hidden="true"></i>
                  </MagneticLink>
                  <MagneticLink
                    href={`mailto:${PROFILE_CONTACT.email}`}
                    className="social-link sq-coral"
                    aria-label={`Email ${PROFILE_CONTACT.email}`}
                    strength={0.28}
                    data-cursor="Email"
                  >
                    <i className="fa-regular fa-envelope" aria-hidden="true"></i>
                  </MagneticLink>
                </div>
              </div>

              {/* Right Column: Bounding-Box Vector Frame Portrait + Tilted Sticker Stack */}
              <div className="hero-media hero-enter hero-enter-3">
                {/* Stacked tilted domain cards (inspired by Image 1's Primary/Secondary/Accent stack) */}
                <div className="hero-chip-stack" aria-hidden="true">
                  <span className="stack-chip chip-coral">
                    <i className="fa-solid fa-layer-group"></i> Full Stack
                  </span>
                  <span className="stack-chip chip-violet">
                    <i className="fa-solid fa-brain"></i> ML &amp; Data
                  </span>
                  <span className="stack-chip chip-teal">
                    <i className="fa-solid fa-wand-magic-sparkles"></i> GenAI
                  </span>
                </div>

                <div className="photo-frame-container tilt-card" {...photoTilt}>
                  {/* Vector Selection Handles (inspired by Image 2!) */}
                  <span className="bbox-handle bh-tl" aria-hidden="true"></span>
                  <span className="bbox-handle bh-tr" aria-hidden="true"></span>
                  <span className="bbox-handle bh-bl" aria-hidden="true"></span>
                  <span className="bbox-handle bh-br" aria-hidden="true"></span>

                  {/* Playful Pointer Sticker */}
                  <svg className="portrait-pointer-sticker" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                    <path
                      d="M7 5 L29 17 L18 20 L14 31 Z"
                      fill="#FFFFFF"
                      stroke="#1A1A1A"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <div className="photo-card" data-cursor-zone="normal">
                    {imageIndex < profileImages.length ? (
                      <img
                        src={profileImages[imageIndex]}
                        alt="Portrait of Poorna Pranathi Yarnagula smiling in a dark blazer"
                        width="1087"
                        height="1446"
                        fetchPriority="high"
                        decoding="async"
                        className="hero-profile-image"
                        onError={() => setImageIndex((prev) => prev + 1)}
                      />
                    ) : (
                      <div className="photo-placeholder-fallback">
                        <div className="placeholder-avatar">
                          <i className="fa-solid fa-user-graduate" aria-hidden="true"></i>
                        </div>
                        <p className="placeholder-text">Poorna Pranathi Yarnagula</p>
                        <span className="placeholder-subtext">
                          CSE (Data Science) • 9.28 CGPA
                        </span>
                      </div>
                    )}

                    {/* Floating Top Badge */}
                    <div className="floating-exp-tag">
                      <i className="fa-solid fa-star" aria-hidden="true"></i>
                      <span>CGPA: 9.28 / 10</span>
                    </div>

                    {/* Sleek Bottom Caption Overlay */}
                    <div className="photo-badge-overlay">
                      <div className="photo-badge-dot" aria-hidden="true"></div>
                      <div>
                        <div className="photo-badge-title">Poorna Pranathi Yarnagula</div>
                        <div className="photo-badge-subtitle">
                          B.Tech CSE (Data Science) • Raghu Engg College
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Layered Offset Neo-Brutalist Backing */}
                  <div className="photo-frame-backdrop" aria-hidden="true"></div>
                  <div className="photo-frame-backdrop-2" aria-hidden="true"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            KINETIC YELLOW POLKA-DOT MARQUEE RIBBON
            ================================================================== */}
        <div
          className={`marquee-ribbon ${marqueePaused ? 'is-paused' : ''}`}
          aria-label="Core technologies and highlights"
        >
          <div className="marquee-viewport">
            <div className="marquee-track">
              {[0, 1].map((dup) => (
                <ul
                  key={dup}
                  className="marquee-list"
                  aria-hidden={dup === 1 ? 'true' : undefined}
                >
                  {MARQUEE_ITEMS.map((item, i) => (
                    <li key={`${dup}-${item}`} className="marquee-item">
                      <span
                        className={`marquee-shape ms-${i % 3}`}
                        aria-hidden="true"
                      ></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="marquee-pause-btn"
            onClick={() => setMarqueePaused((p) => !p)}
            aria-label={marqueePaused ? 'Resume ticker animation' : 'Pause ticker animation'}
            data-cursor={marqueePaused ? 'Play' : 'Pause'}
          >
            <i
              className={marqueePaused ? 'fa-solid fa-play' : 'fa-solid fa-pause'}
              aria-hidden="true"
            ></i>
          </button>
        </div>

        {/* ==================================================================
            2. FEATURED PROJECTS — SOFT CORAL-BLUSH POLKA-DOT ZONE
            ================================================================== */}
        <section id="projects" className="section-block section-pink">
          <SectionNeoAccent variant="projects" />
          <div className="container">
            <SectionHeading
              eyebrow="Featured Work"
              title="Core Engineered Projects"
              description="Production-ready web applications, machine learning systems, and generative AI tools with live deployments."
            />

            {/* Segmented Bordered Tab Bar (inspired by Image 1's Tab 1 | Tab 2 | Tab 3) */}
            <div className="filter-tab-bar" role="group" aria-label="Filter projects by category">
              {FILTER_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={activeFilter === cat}
                  className={`filter-tab-btn ${activeFilter === cat ? 'active' : ''}`}
                  onClick={() => setActiveFilter(cat)}
                  data-cursor="Filter"
                >
                  {cat}
                </button>
              ))}
            </div>

            <div
              className={`projects-grid ${
                filteredProjects.length === 1 ? 'is-single' : ''
              }`}
            >
              {filteredProjects.map((proj, idx) => (
                <ProjectCard
                  key={proj.id}
                  project={proj}
                  index={idx}
                  onInspect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            3. EDUCATION — CREAM CANVAS + DIPLOMA WINDOW CARD
            ================================================================== */}
        <section id="education" className="section-block section-cream">
          <SectionNeoAccent variant="education" />
          <div className="container">
            <SectionHeading
              eyebrow="Academic Background"
              title="Education & Foundation"
              description="Strong theoretical knowledge and academic excellence in Computer Science and Data Science."
            />

            <div className="education-card-wrapper" data-reveal="card">
              <div className="education-main-card">
                <div className="education-window-bar">
                  <div className="win-dots" aria-hidden="true">
                    <span className="wd wd-coral"></span>
                    <span className="wd wd-white"></span>
                    <span className="wd wd-teal"></span>
                  </div>
                  <span className="win-title">academic_record.edu</span>
                  <span className="edu-period">2023 — 2027</span>
                </div>

                <div className="education-body-pad">
                  <div className="education-header">
                    <div className="edu-icon-badge" aria-hidden="true">
                      <i className="fa-solid fa-graduation-cap"></i>
                    </div>
                    <div className="edu-header-text">
                      <h3 className="edu-degree">
                        B.Tech in Computer Science and Engineering (Data Science)
                      </h3>
                      <div className="edu-college">Raghu Engineering College, Visakhapatnam</div>
                    </div>
                    <div className="edu-cgpa-tile">
                      <span className="edu-cgpa-num">9.28</span>
                      <span className="edu-cgpa-sub">CGPA / 10</span>
                    </div>
                  </div>

                  <div className="edu-details-body">
                    <h4 className="edu-subheading">Core Academic &amp; Technical Disciplines:</h4>
                    <div className="edu-tags-grid">
                      {EDUCATION_COURSES.map((course, idx) => (
                        <span
                          key={course}
                          className={`edu-tag ink-sweep-pill tag-tone-${idx % 4}`}
                        >
                          <i className="fa-solid fa-check" aria-hidden="true"></i>
                          <span>{course}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            4. TECHNICAL SKILLS — SOFT MINT-TEAL MENU CARDS
            ================================================================== */}
        <section id="skills" className="section-block section-mint">
          <SectionNeoAccent variant="skills" />
          <div className="container">
            <SectionHeading
              eyebrow="Technical Competencies"
              title="Skills & Technologies"
              description="Organized toolkit spanning core programming, data science, web development, and fundamentals."
            />

            <div className="skills-categorized-grid">
              {SKILL_CATEGORIES.map((group, gIdx) => (
                <div
                  key={group.category}
                  className="skill-category-card"
                  data-reveal="card"
                  style={{ '--reveal-index': gIdx, '--cat-bg': group.color }}
                >
                  <div className="category-header">
                    <div className="category-icon" aria-hidden="true">
                      <i className={group.icon}></i>
                    </div>
                    <h3 className="category-title">{group.category}</h3>
                    <span className="category-count" aria-label={`${group.skills.length} skills`}>
                      {group.skills.length}
                    </span>
                  </div>

                  <div className="skill-tags-list">
                    {group.skills.map((skill) => (
                      <div key={skill} className="skill-pill-item ink-sweep-pill">
                        <i className="fa-solid fa-square-check" aria-hidden="true"></i>
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            5. INTERNSHIPS — CREAM TIMELINE WITH COLOR MILESTONE NODES
            ================================================================== */}
        <section id="experience" className="section-block section-cream">
          <SectionNeoAccent variant="experience" />
          <div className="container">
            <SectionHeading
              eyebrow="Industry Experience"
              title="Internships & Simulations"
              description="Applied development and corporate simulation experience across full-stack and analytics domains."
            />

            <div className="timeline-container">
              <div className="timeline-spine" aria-hidden="true">
                <div className="timeline-spine-fill"></div>
              </div>

              {INTERNSHIPS.map((exp, idx) => (
                <div
                  key={exp.id}
                  className="timeline-row"
                  data-reveal="card"
                  style={{ '--reveal-index': idx, '--node-bg': exp.color }}
                >
                  <span className="timeline-node" aria-hidden="true"></span>
                  <article className="timeline-card">
                    <div className="timeline-meta">
                      <span className="timeline-period">{exp.period}</span>
                      <span className="timeline-type-badge">{exp.type}</span>
                    </div>

                    <div className="timeline-content">
                      <div className="timeline-header-row">
                        <h3 className="timeline-role">{exp.role}</h3>
                        <span className="timeline-company">{exp.organization}</span>
                      </div>

                      <ul className="timeline-bullets">
                        {exp.highlights.map((bullet) => (
                          <li key={bullet} className="timeline-bullet-item">
                            <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            6. ACHIEVEMENTS & CERTIFICATIONS — SUNNY BUTTER-YELLOW ZONE
            ================================================================== */}
        <section id="achievements" className="section-block section-butter">
          <SectionNeoAccent variant="achievements" />
          <div className="container">
            <SectionHeading
              eyebrow="Recognition & Credentials"
              title="Achievements & Certifications"
              description="Key competitive milestones, academic recognition, and verified technical credentials."
            />

            <h3 className="sub-section-title" data-reveal="card">
              <span className="sub-title-badge badge-coral" aria-hidden="true">
                <i className="fa-solid fa-trophy"></i>
              </span>
              Key Achievements
            </h3>
            <div className="achievements-grid">
              {ACHIEVEMENTS.map((ach, aIdx) => (
                <article
                  key={ach.title}
                  className="achievement-card"
                  data-reveal="card"
                  style={{ '--reveal-index': aIdx, '--tile-bg': ach.color }}
                >
                  <div className="achievement-icon-wrap" aria-hidden="true">
                    <i className={ach.icon}></i>
                  </div>
                  <div className="card-text-body">
                    <span className="achievement-tag">{ach.tag}</span>
                    <h4 className="achievement-title">{ach.title}</h4>
                    <p className="achievement-desc">{ach.desc}</p>
                    {ach.link && (
                      <a
                        href={ach.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-proof-link"
                        data-cursor="Open ↗"
                      >
                        <span>{ach.linkLabel}</span>
                        <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <h3 className="sub-section-title sub-section-spaced" data-reveal="card">
              <span className="sub-title-badge badge-teal" aria-hidden="true">
                <i className="fa-solid fa-file-shield"></i>
              </span>
              Verified Certifications
            </h3>
            <div className="certifications-grid">
              {CERTIFICATIONS.map((cert, cIdx) => (
                <article
                  key={cert.title}
                  className="cert-card"
                  data-reveal="card"
                  style={{ '--reveal-index': cIdx, '--tile-bg': cert.color }}
                >
                  <div className="cert-header">
                    <div className="cert-icon" aria-hidden="true">
                      <i className={cert.icon}></i>
                    </div>
                    <div>
                      <h4 className="cert-title">{cert.title}</h4>
                      <span className="cert-issuer">{cert.issuer}</span>
                    </div>
                  </div>
                  <p className="cert-desc">{cert.desc}</p>
                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-proof-link"
                      data-cursor="Open ↗"
                    >
                      <span>{cert.linkLabel}</span>
                      <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            7. CONTACT — COLOR-BLOCKED DIRECTORY & WINDOW FORM
            ================================================================== */}
        <section id="contact" className="section-block section-cream section-contact">
          <div className="contact-block-br" aria-hidden="true"></div>
          <div className="container contact-container">
            <SectionHeading
              eyebrow="Contact Pranathi"
              title="Let's Connect & Collaborate"
              description="Feel free to reach out directly for internships, collaborative projects, or career opportunities."
            />

            <div className="contact-grid">
              {/* Left Contact Directory */}
              <div className="contact-info-panel" data-reveal="card">
                <div className="contact-card">
                  <div className="contact-card-icon sq-coral" aria-hidden="true">
                    <i className="fa-regular fa-envelope"></i>
                  </div>
                  <div>
                    <div className="contact-card-label">Email Address</div>
                    <a
                      href={`mailto:${PROFILE_CONTACT.email}`}
                      className="contact-card-value contact-value-link"
                      data-cursor="Email"
                    >
                      {PROFILE_CONTACT.email}
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          PROFILE_CONTACT.email,
                          'card-email',
                          `Email copied to clipboard: ${PROFILE_CONTACT.email}`
                        )
                      }
                      className={`btn-copy-inline ${
                        copiedKey === 'card-email' ? 'is-copied' : ''
                      }`}
                      data-cursor={copiedKey === 'card-email' ? 'Copied!' : 'Copy'}
                    >
                      <i
                        className={
                          copiedKey === 'card-email'
                            ? 'fa-solid fa-check'
                            : 'fa-regular fa-copy'
                        }
                        aria-hidden="true"
                      ></i>
                      <span>
                        {copiedKey === 'card-email' ? 'Copied!' : 'Click to copy email'}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card-icon sq-teal" aria-hidden="true">
                    <i className="fa-solid fa-phone"></i>
                  </div>
                  <div>
                    <div className="contact-card-label">Contact Number</div>
                    <a
                      href={`tel:${PROFILE_CONTACT.phoneHref}`}
                      className="contact-card-value contact-value-link"
                      data-cursor="Call"
                    >
                      {PROFILE_CONTACT.phoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          PROFILE_CONTACT.phoneHref,
                          'card-phone',
                          `Phone number copied to clipboard: ${PROFILE_CONTACT.phoneDisplay}`
                        )
                      }
                      className={`btn-copy-inline ${
                        copiedKey === 'card-phone' ? 'is-copied' : ''
                      }`}
                      data-cursor={copiedKey === 'card-phone' ? 'Copied!' : 'Copy'}
                    >
                      <i
                        className={
                          copiedKey === 'card-phone'
                            ? 'fa-solid fa-check'
                            : 'fa-regular fa-copy'
                        }
                        aria-hidden="true"
                      ></i>
                      <span>
                        {copiedKey === 'card-phone' ? 'Copied!' : 'Click to copy phone'}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card-icon sq-yellow" aria-hidden="true">
                    <i className="fa-solid fa-location-dot"></i>
                  </div>
                  <div>
                    <div className="contact-card-label">Location</div>
                    <div className="contact-card-value">{PROFILE_CONTACT.location}</div>
                    <div className="contact-card-sub">{PROFILE_CONTACT.locationSub}</div>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card-icon sq-violet" aria-hidden="true">
                    <i className="fa-solid fa-globe"></i>
                  </div>
                  <div>
                    <div className="contact-card-label">Profiles &amp; Coding Platforms</div>
                    <div className="social-pill-row">
                      <a
                        href={PROFILE_CONTACT.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-social-pill pill-sky"
                        data-cursor="Open ↗"
                      >
                        <i className="fa-brands fa-linkedin-in" aria-hidden="true"></i>
                        <span>LinkedIn</span>
                      </a>
                      <a
                        href={PROFILE_CONTACT.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-social-pill pill-yellow"
                        data-cursor="Open ↗"
                      >
                        <i className="fa-brands fa-github" aria-hidden="true"></i>
                        <span>GitHub</span>
                      </a>
                      <a
                        href={PROFILE_CONTACT.leetcode}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-social-pill pill-coral"
                        data-cursor="Open ↗"
                      >
                        <i className="fa-solid fa-terminal" aria-hidden="true"></i>
                        <span>LeetCode</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Contact Form Window Card */}
              <div className="contact-form-panel" data-reveal="card" style={{ '--reveal-index': 1 }}>
                <div className="contact-window-bar">
                  <div className="win-dots" aria-hidden="true">
                    <span className="wd wd-coral"></span>
                    <span className="wd wd-white"></span>
                    <span className="wd wd-teal"></span>
                  </div>
                  <span className="win-title">send_message.form</span>
                </div>

                <form
                  onSubmit={handleFormSubmit}
                  className="contact-form"
                  noValidate
                  aria-label="Send a message to Pranathi"
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="name">
                        Your Name <span className="req" aria-hidden="true">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Hiring Manager / Recruiter"
                        className="form-control"
                        aria-invalid={fieldErrors.name ? 'true' : undefined}
                        aria-describedby={fieldErrors.name ? 'name-error' : undefined}
                        value={formData.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        onBlur={() => handleFieldBlur('name')}
                      />
                      {fieldErrors.name && (
                        <span id="name-error" className="field-error">
                          <i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                          {fieldErrors.name}
                        </span>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="email">
                        Your Email <span className="req" aria-hidden="true">*</span>
                      </label>
                      <input
                        ref={emailInputRef}
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        placeholder="e.g. recruiter@company.com"
                        className="form-control"
                        aria-invalid={fieldErrors.email ? 'true' : undefined}
                        aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                        value={formData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        onBlur={() => handleFieldBlur('email')}
                      />
                      {fieldErrors.email && (
                        <span id="email-error" className="field-error">
                          <i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                          {fieldErrors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="subject">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="e.g. Software Engineering Opportunity / Internship"
                      className="form-control"
                      value={formData.subject}
                      onChange={(e) => handleFieldChange('subject', e.target.value)}
                    />
                  </div>

                  <div className="form-group form-group-message">
                    <label className="form-label" htmlFor="message">
                      Message <span className="req" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      ref={messageInputRef}
                      id="message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Hi Pranathi, we would like to discuss an opportunity regarding your background in Python & Full Stack development..."
                      className="form-control textarea"
                      aria-invalid={fieldErrors.message ? 'true' : undefined}
                      aria-describedby={fieldErrors.message ? 'message-error' : undefined}
                      value={formData.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      onBlur={() => handleFieldBlur('message')}
                    ></textarea>
                    {fieldErrors.message && (
                      <span id="message-error" className="field-error">
                        <i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                        {fieldErrors.message}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn-primary btn-submit shimmer-btn"
                    disabled={isSubmitting}
                    data-cursor="Send"
                  >
                    {isSubmitting ? (
                      <>
                        <span>Sending...</span>
                        <i className="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <i className="fa-solid fa-paper-plane btn-icon-nudge" aria-hidden="true"></i>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==================================================================
          BOLD NEO-BRUTALIST INK FOOTER
          ================================================================== */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-flex">
            <div className="footer-left">
              <div className="footer-logo">
                Poorna Pranathi Yarnagula<span>.</span>
              </div>
              <p className="footer-tagline">B.Tech CSE (Data Science) • Raghu Engineering College</p>
            </div>

            <nav aria-label="Footer" className="footer-links">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="footer-nav-link"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="footer-copy">
              © {new Date().getFullYear()} Poorna Pranathi Yarnagula.
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Sunny-Yellow Circular Back-to-Top Button (inspired by Image 2) */}
      <MagneticButton
        onClick={() => scrollToSection('hero')}
        className={`back-to-top-btn ${showBackToTop ? 'is-visible' : ''}`}
        aria-label="Scroll back to top"
        strength={0.25}
        data-cursor="Top ↑"
      >
        <svg className="btt-ring" viewBox="0 0 52 52" aria-hidden="true">
          <circle
            className="btt-ring-track"
            cx="26"
            cy="26"
            r={ringRadius}
            fill="none"
            strokeWidth="3.5"
          />
          <circle
            className="btt-ring-progress"
            cx="26"
            cy="26"
            r={ringRadius}
            fill="none"
            strokeWidth="3.5"
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringDashOffset}
            strokeLinecap="round"
          />
        </svg>
        <i className="fa-solid fa-arrow-up" aria-hidden="true"></i>
      </MagneticButton>

      {/* Accessible Project Quick-View Modal (<dialog>) */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Live Region Toast Notification */}
      <div className="toast-region" role="status" aria-live="polite" aria-atomic="true">
        {toastMessage && (
          <div className="toast-notification">
            <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
