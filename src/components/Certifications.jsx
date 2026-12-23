import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  CalendarDays,
  Eye,
  FileBadge,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import certificateFiles from 'virtual:certificates';
import './Certifications.css';

const certificateDetails = {
  'cc.pdf': {
    title: 'Learn Cloud Computing Fundamentals for Free',
    issuer: 'Simplilearn SkillUp',
    year: '2026',
    type: 'Course completion',
    category: 'Technical Certifications',
  },
  'cn.png': {
    title: 'Computer Network & Internet Security',
    issuer: 'Infosys Springboard',
    year: '2026',
    type: 'Course completion',
    category: 'Technical Certifications',
  },
  'confrence.png': {
    title: 'AI-Based Intelligent Video Analytics Platform for Border Surveillance Using Existing CCTV Infrastructure',
    issuer: 'Dhanalakshmi Srinivasan College of Engineering · IEEE',
    year: '2026',
    type: 'Paper presentation',
    category: 'Paper Presentation Certificates',
  },
  'data analytics.pdf': {
    title: 'Hands-On Data Analytics for Beginners with Google Colaboratory',
    issuer: 'Infosys Springboard',
    year: '2026',
    type: 'Course completion',
    category: 'Technical Certifications',
  },
  'DL.pdf': {
    title: 'Deep Learning with Tensorflow and Pytorch',
    issuer: 'Simplilearn SkillUp',
    year: '2026',
    type: 'Course completion',
    category: 'Technical Certifications',
  },
  'hackthon.png': {
    title: "HACKZEN'26",
    issuer: 'PPG Institute of Technology',
    year: '2026',
    type: 'Certificate of appreciation',
    category: 'Hackathon & Event Certificates',
  },
  'internship.png': {
    title: 'Internship Completion Certificate',
    issuer: 'InternPe',
    year: '2025',
    type: 'Internship',
    category: 'Internship Certificates',
  },
  'ml.png': {
    title: 'Introduction to Machine Learning',
    issuer: 'Infosys Springboard',
    year: '2026',
    type: 'Course completion',
    category: 'Technical Certifications',
  },
  'ns.pdf': {
    title: 'Hands-On Network Scanning with Nmap for Network Security',
    issuer: 'Infosys Springboard',
    year: '2026',
    type: 'Course completion',
    category: 'Technical Certifications',
  },
  'psg workshop.png': {
    title: 'From Prompts to Agents Using N&N',
    issuer: 'PSG Institute of Technology and Applied Research',
    year: '2026',
    type: 'Workshop participation',
    category: 'Hackathon & Event Certificates',
  },
  'python.pdf': {
    title: 'Advanced Python',
    issuer: 'Simplilearn SkillUp',
    year: '2026',
    type: 'Course completion',
    category: 'Technical Certifications',
  },
  'wh.pdf': {
    title: 'Data Warehouse Concepts (DWH)',
    issuer: 'Infosys Springboard',
    year: '2026',
    type: 'Course completion',
    category: 'Technical Certifications',
  },
};

const categoryOrder = [
  'Internship Certificates',
  'Technical Certifications',
  'Hackathon & Event Certificates',
  'Paper Presentation Certificates',
  'Other Certifications',
];

const getFallbackTitle = (filename) =>
  filename
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());

const Certifications = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [imageZoom, setImageZoom] = useState(1);
  const closeTimeoutRef = useRef(null);
  const openerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const restoreButtonRef = useRef(null);

  const openCertificate = (certificate, opener) => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }

    openerRef.current = opener;
    setSelectedCertificate(certificate);
    setIsMinimized(false);
    setIsClosing(false);
    setImageZoom(1);
  };

  const closeViewer = useCallback(() => {
    if (closeTimeoutRef.current !== null) {
      return;
    }

    setIsClosing(true);
    closeTimeoutRef.current = window.setTimeout(() => {
      setSelectedCertificate(null);
      setIsMinimized(false);
      setIsClosing(false);
      setImageZoom(1);
      closeTimeoutRef.current = null;
    }, 190);
  }, []);

  useEffect(() => {
    if (!selectedCertificate || isMinimized) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeViewer();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCertificate, isMinimized, closeViewer]);

  useEffect(() => {
    if (selectedCertificate && isMinimized) {
      restoreButtonRef.current?.focus();
    } else if (selectedCertificate) {
      closeButtonRef.current?.focus();
    } else if (openerRef.current) {
      openerRef.current.focus();
      openerRef.current = null;
    }
  }, [selectedCertificate, isMinimized]);

  useEffect(
    () => () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    },
    [],
  );

  const certificates = certificateFiles.map((file) => {
    const details = certificateDetails[file.name] || {};

    return {
      ...file,
      ...details,
      title: details.title || getFallbackTitle(file.name),
      issuer: details.issuer || 'Open certificate to view issuer',
      type: details.type || `${file.format} certificate`,
      category: details.category || 'Other Certifications',
    };
  });

  const categories = categoryOrder
    .map((category) => ({
      name: category,
      certificates: certificates.filter((certificate) => certificate.category === category),
    }))
    .filter((category) => category.certificates.length > 0);

  const isSelectedPdf = selectedCertificate?.format === 'PDF';

  return (
    <>
      <section id="certifications" className="section certifications-section">
        <h2 className="section-title">
          <span className="text-gradient">Certifications &amp; Achievements</span>
        </h2>

        <div className="cert-container reveal active">
          {categories.map((category) => (
            <div className="cert-group" key={category.name}>
              <h3 className="cert-group-title">
                <Award className="cert-group-icon" size={21} aria-hidden="true" />
                {category.name}
              </h3>

              <div className="cert-grid">
                {category.certificates.map((certificate) => {
                  const isPdf = certificate.format === 'PDF';
                  const handleOpen = (event) => {
                    event.preventDefault();
                    openCertificate(certificate, event.currentTarget);
                  };

                  return (
                    <article className="cert-card" key={certificate.name}>
                      <div className={`cert-preview${isPdf ? ' cert-preview-pdf' : ''}`}>
                        {isPdf ? (
                          <iframe
                            className="cert-preview-frame"
                            src={`${certificate.url}#page=1&view=FitH&toolbar=0&navpanes=0`}
                            title={`${certificate.title} PDF preview`}
                            loading="lazy"
                            tabIndex={-1}
                          />
                        ) : (
                          <img
                            className="cert-preview-image"
                            src={certificate.url}
                            alt={`Preview of ${certificate.title}`}
                            loading="lazy"
                          />
                        )}
                        <button
                          className="cert-preview-open"
                          type="button"
                          aria-label={`Open ${certificate.title} in certificate viewer`}
                          onClick={(event) => openCertificate(certificate, event.currentTarget)}
                        />
                        <span className="cert-format-badge">
                          <FileBadge size={14} aria-hidden="true" />
                          {isPdf ? 'PDF' : 'IMAGE'}
                        </span>
                      </div>

                      <div className="cert-card-content">
                        <div className="cert-card-meta">
                          <span className="cert-type">{certificate.type}</span>
                          {certificate.year && (
                            <span className="cert-year">
                              <CalendarDays size={14} aria-hidden="true" />
                              {certificate.year}
                            </span>
                          )}
                        </div>
                        <h4 className="cert-title">{certificate.title}</h4>
                        <p className="cert-issuer">{certificate.issuer}</p>
                        <a
                          className="cert-view-button"
                          href={certificate.url}
                          aria-haspopup="dialog"
                          onClick={handleOpen}
                        >
                          {isPdf ? 'View PDF' : 'View Certificate'}
                          <Eye size={16} aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedCertificate &&
        !isMinimized &&
        createPortal(
          <div
            className={`cert-viewer-overlay${isClosing ? ' is-closing' : ''}`}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeViewer();
              }
            }}
          >
            <div
              className="cert-viewer-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-viewer-title"
            >
              <div className="cert-viewer-toolbar">
                <div className="cert-viewer-heading">
                  <h2 id="cert-viewer-title">{selectedCertificate.title}</h2>
                  <p>{selectedCertificate.issuer}</p>
                </div>
                <div className="cert-viewer-controls">
                  {!isSelectedPdf && (
                    <div
                      className="cert-viewer-zoom-controls"
                      role="group"
                      aria-label="Image zoom controls"
                    >
                      <button
                        className="cert-viewer-control"
                        type="button"
                        aria-label="Zoom out"
                        title="Zoom out"
                        disabled={imageZoom <= 0.5}
                        onClick={() => setImageZoom((zoom) => Math.max(0.5, zoom - 0.25))}
                      >
                        <ZoomOut size={19} aria-hidden="true" />
                      </button>
                      <span className="cert-viewer-zoom-level" aria-live="polite">
                        {Math.round(imageZoom * 100)}%
                      </span>
                      <button
                        className="cert-viewer-control"
                        type="button"
                        aria-label="Zoom in"
                        title="Zoom in"
                        disabled={imageZoom >= 2.5}
                        onClick={() => setImageZoom((zoom) => Math.min(2.5, zoom + 0.25))}
                      >
                        <ZoomIn size={19} aria-hidden="true" />
                      </button>
                      <button
                        className="cert-viewer-control cert-viewer-reset"
                        type="button"
                        aria-label="Reset image zoom"
                        title="Reset zoom"
                        onClick={() => setImageZoom(1)}
                      >
                        <RotateCcw size={17} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                  <button
                    className="cert-viewer-control"
                    type="button"
                    aria-label="Minimize certificate viewer"
                    title="Minimize"
                    onClick={() => setIsMinimized(true)}
                  >
                    <Minimize2 size={20} aria-hidden="true" />
                  </button>
                  <button
                    ref={closeButtonRef}
                    className="cert-viewer-control cert-viewer-close"
                    type="button"
                    aria-label="Close certificate viewer"
                    title="Close"
                    onClick={closeViewer}
                  >
                    <X size={21} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className={`cert-viewer-stage${isSelectedPdf ? ' is-pdf' : ''}`}>
                {isSelectedPdf ? (
                  <iframe
                    className="cert-viewer-pdf"
                    src={`${selectedCertificate.url}#toolbar=1&navpanes=0&view=FitH`}
                    title={`${selectedCertificate.title} PDF`}
                  />
                ) : (
                  <img
                    className="cert-viewer-image"
                    src={selectedCertificate.url}
                    alt={`${selectedCertificate.title} certificate`}
                    style={
                      imageZoom > 1
                        ? {
                            width: `${imageZoom * 100}%`,
                            maxWidth: `${1100 * imageZoom}px`,
                            maxHeight: 'none',
                          }
                        : undefined
                    }
                  />
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}

      {selectedCertificate &&
        isMinimized &&
        createPortal(
          <button
            ref={restoreButtonRef}
            className="cert-viewer-restore"
            type="button"
            aria-label={`Restore certificate viewer for ${selectedCertificate.title}`}
            onClick={() => setIsMinimized(false)}
          >
            <Maximize2 size={18} aria-hidden="true" />
            <span>Restore certificate</span>
          </button>,
          document.body,
        )}
    </>
  );
};

export default Certifications;
