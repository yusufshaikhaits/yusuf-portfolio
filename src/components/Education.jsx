import React from 'react';
import { motion } from 'framer-motion';

const Education = () => {
  const education = [
    {
      degree: "M.C.A. (Master of Computer Applications)",
      institution: "Institute of Management Studies, Career Development and Research",
      location: "Ahmednagar, Maharashtra",
      period: "2024 – 2026",
      color: "var(--primary-color)",
      emoji: "🎓",
      status: "Ongoing"
    },
    {
      degree: "B.A. (Political Science)",
      institution: "B.P.H.E Society's Ahmednagar College",
      location: "Ahmednagar, India",
      period: "2021 – 2024",
      color: "#6366f1",
      emoji: "📚",
      status: "Completed"
    },
    {
      degree: "HSC (Science)",
      institution: "B.P.H.E Society's Ahmednagar College",
      location: "Ahmednagar, Maharashtra",
      period: "2019 – 2021",
      color: "#06b6d4",
      emoji: "📖",
      status: "Completed"
    },
    {
      degree: "SSC",
      institution: "Saint Saviour's High School and Junior College",
      location: "Ahmednagar, India",
      period: "2018 – 2019",
      color: "#22c55e",
      emoji: "🏫",
      status: "Completed"
    },
  ];

  return (
    <section id="education" className="section-padding">
      <h2 style={{ textAlign: 'center' }}>My <span className="gradient-text">Education</span></h2>
      <p style={{ textAlign: 'center', color: 'var(--text-dim)', marginTop: '10px', marginBottom: '60px' }}>
        Academic background that shaped my technical journey
      </p>

      <div style={{ maxWidth: '850px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '25px' }}>
        {education.map((edu, index) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 }}
            className="glass-card"
            style={{ padding: '30px', position: 'relative', overflow: 'hidden' }}
          >
            {/* Left accent bar */}
            <div style={{
              position: 'absolute', left: 0, top: 0, bottom: 0,
              width: '4px', background: edu.color
            }} />

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.05)', flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '22px'
              }}>
                {edu.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '1rem', lineHeight: '1.4', marginBottom: '0', flex: 1 }}>{edu.degree}</h3>
                  <span style={{
                    padding: '3px 10px', borderRadius: '15px', fontSize: '0.75rem',
                    background: edu.status === 'Ongoing' ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.07)',
                    color: edu.status === 'Ongoing' ? '#22c55e' : 'var(--text-dim)',
                    border: `1px solid ${edu.status === 'Ongoing' ? 'rgba(34,197,94,0.3)' : 'var(--glass-border)'}`,
                    whiteSpace: 'nowrap', marginLeft: '10px'
                  }}>{edu.status}</span>
                </div>
                <p style={{ color: edu.color, fontSize: '0.88rem', fontWeight: 600, marginBottom: '4px' }}>
                  {edu.institution}
                </p>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.82rem', margin: 0 }}>
                  📍 {edu.location} &nbsp;|&nbsp; 📅 {edu.period}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
