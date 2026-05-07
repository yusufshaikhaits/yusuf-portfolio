import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      role: "Full Stack Python Developer",
      company: "Arham IT Solution",
      period: "2026 – Present",
      location: "Ahmednagar, Maharashtra",
      color: "var(--primary-color)",
      emoji: "💻",
      points: [
        "Developing and maintaining web applications using Python and Django framework",
        "Working on a School Management System (teacher attendance, salary management, admin dashboards)",
        "Integrating HTML, CSS, and JavaScript templates with Django backend",
        "Implementing database operations using Django ORM for efficient data handling",
        "Debugging and optimizing backend logic for attendance tracking, payroll, and reports",
        "Creating and modifying views, models, and templates to improve system functionality",
        "Collaborating with team members to convert UI templates into dynamic web pages",
      ]
    },
    {
      role: "Accounts & Administrative Executive",
      company: "Sarkar Enterprises",
      companyNote: "Authorized Distribution Hub of Hindustan Coca-Cola",
      period: "2021 – 2025",
      location: "Ahmednagar, Maharashtra",
      color: "#6366f1",
      emoji: "📊",
      points: [
        "Handled end-to-end accounting operations using Tally ERP",
        "Managed stock and inventory records (inward, outward, balance tracking)",
        "Prepared sales invoices, billing reports, and daily entries",
        "Worked as the sole computer operator and office administrator for 4 years",
        "Maintained accurate documentation and financial reports",
        "Coordinated with vendors, delivery staff, and internal team",
      ]
    }
  ];

  return (
    <>
      <section id="experience" className="section-padding" style={{ background: '#070707' }}>
        <h2 style={{ textAlign: 'center' }}>Work <span className="gradient-text">Experience</span></h2>
        <p style={{ textAlign: 'center', color: 'var(--text-dim)', marginTop: '10px', marginBottom: '55px' }}>
          My professional journey so far
        </p>

        <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '35px' }}>
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="glass-card"
              style={{ padding: '30px', position: 'relative', overflow: 'hidden' }}
            >
              {/* Left accent */}
              <div style={{
                position: 'absolute', left: 0, top: 0, bottom: 0,
                width: '4px', background: exp.color
              }} />

              {/* Header */}
              <div className="exp-card-header" style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '20px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                  <div style={{
                    width: '50px', height: '50px', borderRadius: '12px', flexShrink: 0,
                    background: 'rgba(255,255,255,0.05)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px'
                  }}>
                    {exp.emoji}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '3px' }}>{exp.role}</h3>
                    <p style={{ color: exp.color, fontWeight: 600, fontSize: '0.92rem', margin: 0 }}>{exp.company}</p>
                    {exp.companyNote && (
                      <p style={{ color: 'var(--text-dim)', fontSize: '0.78rem', margin: '2px 0 0' }}>{exp.companyNote}</p>
                    )}
                  </div>
                </div>
                <div>
                  <span style={{
                    padding: '5px 14px', borderRadius: '20px',
                    background: 'rgba(232,114,42,0.1)',
                    border: '1px solid rgba(232,114,42,0.3)',
                    color: 'var(--primary-color)', fontSize: '0.8rem', fontWeight: 600,
                    display: 'inline-block', whiteSpace: 'nowrap'
                  }}>{exp.period}</span>
                  <p style={{ color: 'var(--text-dim)', fontSize: '0.78rem', margin: '6px 0 0', textAlign: 'right' }}>
                    📍 {exp.location}
                  </p>
                </div>
              </div>

              {/* Points */}
              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '18px' }}>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '9px' }}>
                  {exp.points.map((point, i) => (
                    <li key={i} style={{
                      display: 'flex', gap: '10px', alignItems: 'flex-start',
                      fontSize: '0.9rem', color: 'rgba(255,255,255,0.78)', lineHeight: '1.65'
                    }}>
                      <span style={{ color: exp.color, flexShrink: 0, marginTop: '4px' }}>▸</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Experience;
