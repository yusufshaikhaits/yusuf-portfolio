import React, { useRef, useState } from 'react';
import html2pdf from 'html2pdf.js';
import ResumeTemplate from './ResumeTemplate';
import portfolioData from '../data/portfolioData';
import './resume.css';

// ============================================================
// RESUME DOWNLOAD BUTTON + HIDDEN RENDER TARGET
// ============================================================
// Drop <ResumeDownload /> anywhere in your portfolio.
// On click it renders the resume off-screen, converts it to a
// high-quality PDF via html2pdf.js, then triggers a download.
// ============================================================

const ResumeDownload = () => {
  const resumeRef = useRef(null);
  const [generating, setGenerating] = useState(false);

  const handleDownload = async () => {
    if (generating || !resumeRef.current) return;
    setGenerating(true);

    try {
      const element = resumeRef.current;

      const options = {
        margin: [0.15, 0.25, 0.2, 0.25],        // inches: top, right, bottom, left
        filename: `${portfolioData.personal.fullName.replace(/\s+/g, '_')}_Resume.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: 2,                               // 2× for crisp text
          useCORS: true,
          letterRendering: true,
          logging: false,
        },
        jsPDF: {
          unit: 'in',
          format: 'letter',                       // US Letter (8.5 × 11)
          orientation: 'portrait',
        },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
      };

      await html2pdf().set(options).from(element).save();
    } catch (err) {
      console.error('PDF generation failed:', err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <>
      {/* Download Button */}
      <button
        id="download-resume-btn"
        className="resume-download-btn"
        onClick={handleDownload}
        disabled={generating}
        aria-label="Download Resume as PDF"
      >
        {generating ? (
          <>
            <span className="btn-spinner" />
            Generating…
          </>
        ) : (
          <>
            <DownloadIcon />
            Download Resume
          </>
        )}
      </button>

      {/* Hidden off-screen render target for PDF generation */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-9999px',
          top: 0,
          width: '800px',
          zIndex: -1,
          background: '#ffffff',
        }}
      >
        <ResumeTemplate ref={resumeRef} />
      </div>
    </>
  );
};

/* Inline SVG — no external dependency */
const DownloadIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export default ResumeDownload;
