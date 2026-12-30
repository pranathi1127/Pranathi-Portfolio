import React, { useEffect, useRef } from 'react';
import ProjectVisual from './ProjectVisual';

/**
 * Accessible native <dialog> case-study preview with light-dismiss,
 * Esc closing, focus restoration, and smooth top-layer animation.
 */
export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const lastProjectRef = useRef(project);

  if (project) {
    lastProjectRef.current = project;
  }
  const activeProject = project || lastProjectRef.current;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      }
    } else if (dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
  }, [project]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onClick={handleBackdropClick}
      {...{ closedby: 'any' }}
    >
      {activeProject && (
        <div className="project-dialog-inner">
          <div
            className="dialog-topbar"
            style={{ '--card-header-bg': activeProject.headerColor }}
          >
            <div className="dialog-badges">
              <span className="project-badge">{activeProject.badgeText}</span>
              <span className="project-category-label">{activeProject.category}</span>
            </div>
            <button
              type="button"
              className="dialog-close-btn"
              onClick={onClose}
              aria-label="Close project preview"
              data-cursor="Close"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
          </div>

          <div className="dialog-visual-wrap">
            <ProjectVisual type={activeProject.visualType} />
          </div>

          <div className="dialog-body">
            <h2 id="project-dialog-title" className="dialog-title">
              {activeProject.title}
            </h2>
            <p className="dialog-desc">{activeProject.description}</p>

            <div className="dialog-highlights">
              {activeProject.highlights.map((item) => (
                <div key={item.label} className="dialog-highlight-item">
                  <span className="dialog-highlight-label">{item.label}</span>
                  <span className="dialog-highlight-value">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="dialog-section-block">
              <h3 className="dialog-subheading">Key Features</h3>
              <ul className="project-feature-list">
                {activeProject.features.map((feat) => (
                  <li key={feat}>
                    <i className="fa-solid fa-circle-dot" aria-hidden="true"></i>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="dialog-section-block">
              <h3 className="dialog-subheading">Tech Stack</h3>
              <div className="project-tags-wrap dialog-tags">
                {activeProject.tags.map((tag) => (
                  <span key={tag} className="project-tech-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="dialog-footer">
            <a
              href={activeProject.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary dialog-action"
              data-cursor="Open ↗"
            >
              <span>Open Live Demo</span>
              <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
            </a>
            <a
              href={activeProject.codeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline dialog-action"
              data-cursor="Code"
            >
              <i className="fa-brands fa-github" aria-hidden="true"></i>
              <span>View Source Code</span>
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
