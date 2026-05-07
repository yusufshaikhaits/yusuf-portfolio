import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const serviceNowSkills = [
    { name: 'ITSM Modules (Incident, Problem, Change)', level: '88%' },
    { name: 'Business Rules & Client Scripts', level: '85%' },
    { name: 'Flow Designer & Workflow Automation', level: '82%' },
    { name: 'Service Catalog & Record Producers', level: '80%' },
    { name: 'SLA, Notifications & ACL', level: '80%' },
    { name: 'Form Customization & UI Policies', level: '83%' },
  ];

  const techSkills = [
    { name: 'HTML & CSS', level: '95%' },
    { name: 'JavaScript', level: '85%' },
    { name: 'Python (Django Framework)', level: '85%' },
    { name: 'MySQL & GlideRecord', level: '80%' },
    { name: 'Bootstrap', level: '88%' },
    { name: 'Git (Basic)', level: '70%' },
  ];

  const softSkills = [
    'Effective Communication',
    'Problem-Solving',
    'Team Collaboration',
    'Adaptability & Flexibility',
    'Time Management',
    'Continuous Learning',
  ];

  return (
    <section id="skills" className="section-padding">
      <h2 style={{ textAlign: 'center' }}>My <span className="gradient-text">Skills</span></h2>
      <p style={{ textAlign: 'center', color: 'var(--text-dim)', marginTop: '10px', marginBottom: '50px' }}>
        A blend of ServiceNow expertise and Full Stack development skills
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '40px' }}>
        {/* ServiceNow Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card"
          style={{ padding: '35px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '30px' }}>
            <div style={{
              width: '42px', height: '42px', borderRadius: '10px',
              background: 'rgba(232,114,42,0.15)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontSize: '20px'
            }}>⚙️</div>
            <h3 style={{ fontSize: '1.2rem' }}>ServiceNow Skills</h3>
          </div>
          {serviceNowSkills.map((skill, index) => (
            <SkillBar key={skill.name} skill={skill} index={index} />
          ))}
        </motion.div>

        {/* Tech / Web Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass-card"
          style={{ padding: '35px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '30px' }}>
            <div style={{
              width: '42px', height: '42px', borderRadius: '10px',
              background: 'rgba(232,114,42,0.15)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontSize: '20px'
            }}>💻</div>
            <h3 style={{ fontSize: '1.2rem' }}>Programming & Web</h3>
          </div>
          {techSkills.map((skill, index) => (
            <SkillBar key={skill.name} skill={skill} index={index} />
          ))}
        </motion.div>
      </div>

      {/* Soft Skills */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        style={{ marginTop: '40px' }}
        className="glass-card"
      >
        <div style={{ padding: '35px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '25px' }}>
            <div style={{
              width: '42px', height: '42px', borderRadius: '10px',
              background: 'rgba(232,114,42,0.15)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontSize: '20px'
            }}>🤝</div>
            <h3 style={{ fontSize: '1.2rem' }}>Soft Skills</h3>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {softSkills.map((skill) => (
              <span key={skill} style={{
                padding: '8px 20px',
                background: 'rgba(232,114,42,0.1)',
                borderRadius: '25px',
                fontSize: '0.9rem',
                color: 'var(--primary-color)',
                border: '1px solid rgba(232,114,42,0.3)'
              }}>{skill}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const SkillBar = ({ skill, index }) => (
  <div style={{ marginBottom: '18px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
      <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)' }}>{skill.name}</span>
      <span style={{ color: 'var(--primary-color)', fontWeight: 600, fontSize: '0.9rem' }}>{skill.level}</span>
    </div>
    <div style={{ width: '100%', height: '7px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: skill.level }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
        style={{ height: '100%', background: 'linear-gradient(90deg, var(--primary-color), var(--secondary-color))', borderRadius: '4px' }}
      />
    </div>
  </div>
);

export default Skills;
