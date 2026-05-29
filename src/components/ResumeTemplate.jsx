import React from 'react';
import portfolioData from '../data/portfolioData';

// ============================================================
// ATS-FRIENDLY RESUME TEMPLATE
// ============================================================
// Renders a clean, single-column, black-and-white resume
// that ATS systems can parse reliably. No icons, no progress
// bars, no tables — just semantic HTML and clean typography.
// ============================================================

const ResumeTemplate = React.forwardRef((_props, ref) => {
  const {
    personal,
    summary,
    skills,
    experience,
    projects,
    education,
    certifications,
  } = portfolioData;

  return (
    <div ref={ref} className="resume-page">
      {/* ───────── HEADER ───────── */}
      <header className="resume-header">
        <h1>{personal.fullName}</h1>
        <p className="resume-header-title">{personal.title}</p>
        <div className="resume-contact-row">
          <span>{personal.email}</span>
          <span>|</span>
          <span>{personal.phone}</span>
          <span>|</span>
          <span>{personal.location}</span>
          <span>|</span>
          <span>
            <a href={personal.linkedin}>{personal.linkedinLabel}</a>
          </span>
        </div>
      </header>

      {/* ───────── SUMMARY ───────── */}
      <section className="resume-section">
        <h2 className="resume-section-title">Professional Summary</h2>
        <p className="resume-summary">{summary}</p>
      </section>

      {/* ───────── SKILLS ───────── */}
      <section className="resume-section">
        <h2 className="resume-section-title">Technical Skills</h2>

        <div className="resume-skills-group">
          <span className="resume-skills-label">ServiceNow: </span>
          <span className="resume-skills-list">
            {skills.serviceNow.map((s) => s.name).join(' | ')}
          </span>
        </div>

        <div className="resume-skills-group">
          <span className="resume-skills-label">Programming & Web: </span>
          <span className="resume-skills-list">
            {skills.technical.map((s) => s.name).join(' | ')}
          </span>
        </div>

        <div className="resume-skills-group">
          <span className="resume-skills-label">Soft Skills: </span>
          <span className="resume-skills-list">
            {skills.soft.join(' | ')}
          </span>
        </div>
      </section>

      {/* ───────── EXPERIENCE ───────── */}
      <section className="resume-section">
        <h2 className="resume-section-title">Work Experience</h2>

        {experience.map((exp) => (
          <div className="resume-entry" key={exp.role + exp.company}>
            <div className="resume-entry-header">
              <span className="resume-entry-role">{exp.role}</span>
              <span className="resume-entry-period">{exp.period}</span>
            </div>
            <p className="resume-entry-company">
              {exp.company}{exp.location ? ` — ${exp.location}` : ''}
            </p>
            {exp.companyNote && (
              <p className="resume-entry-note">{exp.companyNote}</p>
            )}
            <ul className="resume-entry-points">
              {exp.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* ───────── PROJECTS ───────── */}
      <section className="resume-section">
        <h2 className="resume-section-title">Projects</h2>

        {/* ServiceNow Project */}
        <div className="resume-entry">
          <p className="resume-project-title">{projects.serviceNow.title}</p>
          <p className="resume-project-tech">
            Technologies: {projects.serviceNow.tags.join(', ')}
          </p>
          <ul className="resume-entry-points">
            {projects.serviceNow.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>

        {/* Featured Projects */}
        {projects.featured.map((proj) => (
          <div className="resume-entry" key={proj.title}>
            <p className="resume-project-title">{proj.title}</p>
            <p className="resume-project-tech">
              Technologies: {proj.tags.join(', ')}
            </p>
            <p className="resume-project-desc">{proj.description}</p>
          </div>
        ))}
      </section>

      {/* ───────── EDUCATION ───────── */}
      <section className="resume-section">
        <h2 className="resume-section-title">Education</h2>

        {education.map((edu) => (
          <div className="resume-entry" key={edu.degree}>
            <div className="resume-entry-header">
              <span className="resume-edu-degree">
                {edu.degree}
                {edu.status === 'Ongoing' ? ' (Pursuing)' : ''}
              </span>
              <span className="resume-entry-period">{edu.period}</span>
            </div>
            <p className="resume-edu-school">{edu.institution}</p>
            <p className="resume-edu-meta">{edu.location}</p>
          </div>
        ))}
      </section>

      {/* ───────── CERTIFICATIONS ───────── */}
      {certifications && certifications.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-title">Certifications</h2>
          {certifications.map((cert) => (
            <div className="resume-cert" key={cert.title}>
              <span className="resume-cert-title">{cert.title}</span>
              <span className="resume-cert-meta">
                {' — '}{cert.issuer}{cert.date ? ` (${cert.date})` : ''}
              </span>
            </div>
          ))}
        </section>
      )}
    </div>
  );
});

ResumeTemplate.displayName = 'ResumeTemplate';

export default ResumeTemplate;
