import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

const About = () => {
  return (
    <>
      <section id="about" className="section-padding" style={{ background: '#070707' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '50px' }}>About <span className="gradient-text">Me</span></h2>

        <div style={{ maxWidth: '950px', margin: '0 auto' }}>
          {/* Bio + Info */}
          <div className="about-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '40px',
            alignItems: 'start',
            marginBottom: '50px'
          }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '18px', fontSize: '1.25rem' }}>
                ServiceNow Developer &amp; Full Stack Developer
              </h3>
              <p style={{ fontSize: '1rem', lineHeight: '1.9', marginBottom: '16px', color: 'rgba(255,255,255,0.85)' }}>
                I am a ServiceNow Developer with hands-on experience in ITSM modules, scripting, and workflow
                automation. Skilled in creating Business Rules, Client Scripts, UI Policies, and Flow Designer
                automation with a strong understanding of Incident, Problem, and Change Management.
              </p>
              <p style={{ fontSize: '1rem', lineHeight: '1.9', color: 'rgba(255,255,255,0.72)' }}>
                I also have experience integrating frontend (HTML, CSS, JavaScript) with backend logic and
                building scalable web applications using Python and Django. Currently pursuing M.C.A. and
                seeking a growth-oriented organization to apply my skills.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              <InfoRow icon={<Mail size={17} color="var(--primary-color)" />} label="Email" value="yusufshaikh200209@gmail.com" />
              <InfoRow icon={<Phone size={17} color="var(--primary-color)" />} label="Phone" value="+91 7498547550" />
              <InfoRow icon={<MapPin size={17} color="var(--primary-color)" />} label="Location" value="Ahmednagar, Maharashtra, India" />
              <InfoRow icon={<span style={{ fontSize: '17px' }}>🎓</span>} label="Education" value="M.C.A. – IMS CDR, Ahmednagar (2024–2026)" />
              <InfoRow icon={<span style={{ fontSize: '17px' }}>💼</span>} label="Current Role" value="Full Stack Python Developer @ Arham IT Solution" />
            </motion.div>
          </div>

          {/* Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '20px'
          }}>
            {[
              { value: '4+', label: 'Years Work Experience' },
              { value: '2+', label: 'Projects Delivered' },
              { value: '10+', label: 'ServiceNow Modules' },
              { value: '8+', label: 'Technologies Known' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card"
                style={{ padding: '25px', textAlign: 'center' }}
              >
                <h3 style={{ color: 'var(--primary-color)', fontSize: '2.2rem', marginBottom: '6px' }}>{stat.value}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-dim)' }}>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

const InfoRow = ({ icon, label, value }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
    <div style={{
      width: '38px', height: '38px', borderRadius: '10px',
      background: 'rgba(232,114,42,0.1)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
    }}>
      {icon}
    </div>
    <div>
      <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: '2px' }}>{label}</p>
      <p style={{ fontSize: '0.92rem', color: 'white', margin: 0 }}>{value}</p>
    </div>
  </div>
);

export default About;
