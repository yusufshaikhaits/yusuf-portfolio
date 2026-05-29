import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import portfolioData from '../data/portfolioData';
import ResumeDownload from './ResumeDownload';

const Hero = () => {
  const { personal } = portfolioData;

  return (
    <>
      <section id="home" className="section-padding" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '50px',
        flexWrap: 'wrap',
        paddingTop: '130px'
      }}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{ flex: '1', minWidth: '280px' }}
        >
          <h3 style={{ color: 'var(--primary-color)', marginBottom: '10px', fontSize: '1.1rem', fontWeight: 600 }}>
            Hello, I'm
          </h3>
          <h1 className="hero-title" style={{ fontSize: '4rem', lineHeight: '1.1', marginBottom: '16px' }}>
            {personal.fullName}
          </h1>
          <h2 className="hero-subtitle" style={{ fontSize: '1.5rem', color: 'var(--text-dim)', marginBottom: '25px', fontWeight: 500 }}>
            {personal.title}
          </h2>
          <p style={{ fontSize: '1rem', maxWidth: '560px', marginBottom: '36px', lineHeight: '1.8' }}>
            ServiceNow Developer with hands-on experience in ITSM modules, scripting, and workflow automation.
            Skilled in Business Rules, Client Scripts, UI Policies, and Flow Designer — plus Python &amp; Django web development.
          </p>

          <div className="hero-cta-buttons" style={{ display: 'flex', gap: '16px', marginBottom: '36px', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn-primary">View My Work</a>
            <a href="#contact" className="btn-outline">Contact Me</a>
            <ResumeDownload />
          </div>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <SocialLink href={personal.linkedin} icon={<LinkedInIcon />} label="LinkedIn" />
            <SocialLink href={personal.instagram} icon={<InstagramIcon />} label="Instagram" />
            <SocialLink href={personal.youtube} icon={<YoutubeIcon />} label="YouTube" />
            <SocialLink href={`mailto:${personal.email}`} icon={<Mail size={20} />} label="Email" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          style={{ flex: '1', display: 'flex', justifyContent: 'center', minWidth: '260px' }}
        >
          <div className="hero-image-wrap" style={{
            width: '320px',
            height: '430px',
            borderRadius: '28px',
            overflow: 'hidden',
            border: '3px solid var(--glass-border)',
            position: 'relative',
            background: 'var(--card-bg)'
          }}>
            <img
              src="/images/profile.png"
              alt={personal.fullName}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </motion.div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          #home { flex-direction: column !important; text-align: center; padding-top: 110px !important; justify-content: center !important; }
          #home .hero-cta-buttons { justify-content: center; }
          #home > div:first-child > div:last-child { justify-content: center; }
          .hero-title { font-size: 2.6rem !important; }
          .hero-subtitle { font-size: 1.2rem !important; }
          .hero-image-wrap { width: 240px !important; height: 320px !important; }
        }
        @media (max-width: 480px) {
          .hero-title { font-size: 2rem !important; }
          .hero-subtitle { font-size: 1rem !important; }
          .hero-image-wrap { width: 200px !important; height: 270px !important; }
          #home .hero-cta-buttons { flex-direction: column; align-items: center; }
          #home .hero-cta-buttons a, #home .hero-cta-buttons button { width: 80%; text-align: center; justify-content: center; }
        }
      `}</style>
    </>
  );
};

const SocialLink = ({ href, icon, label }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} style={{
    width: '44px', height: '44px', borderRadius: '12px',
    background: 'var(--glass-bg)', display: 'flex',
    alignItems: 'center', justifyContent: 'center',
    border: '1px solid var(--glass-border)', color: 'var(--text-main)',
    transition: 'var(--transition)'
  }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = 'var(--primary-color)';
      e.currentTarget.style.borderColor = 'var(--primary-color)';
      e.currentTarget.style.transform = 'translateY(-3px)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = 'var(--glass-bg)';
      e.currentTarget.style.borderColor = 'var(--glass-border)';
      e.currentTarget.style.transform = 'translateY(0)';
    }}
  >
    {icon}
  </a>
);

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

const YoutubeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
);

export default Hero;
