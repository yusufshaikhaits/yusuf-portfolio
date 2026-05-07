import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Projects = () => {
  const featuredProjects = [
    {
      title: "Edunovaa – Smart School Management",
      description: "A comprehensive SaaS platform for digitizing school administration, including attendance, fees, and reporting.",
      tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "Python", "Django", "MySQL"],
      link: "https://edunovaa.in/login",
      github: "#",
      image: "/images/edunovaa.png"
    },
    {
      title: "Full-Stack E-Commerce Platform",
      description: "An online marketplace with product listings, shopping cart, and secure checkout architecture built with Python and Django.",
      tags: ["Python", "Django", "HTML/CSS", "MySQL"],
      link: "https://yusufshaikhaits.pythonanywhere.com/",
      github: "#",
      image: "/images/ecommerce.png"
    },
    {
      title: "OPD Care v3.0",
      description: "A robust desktop application for medical clinics to manage patient history and outpatient appointments.",
      tags: ["Python", "MySQL", "Desktop App"],
      link: "#",
      github: "https://github.com/aniruddha-aits/OPD-Care-v3.0",
      image: "/images/opdcare.png"
    },
  ];

  const serviceNowProject = {
    title: "ServiceNow ITSM Automation Project",
    description: "A hands-on personal project demonstrating real-world ITSM workflows in ServiceNow. Developed Incident and Service Request flows, Business Rules for auto-assignment and prioritization, SLA policies, approval workflows, and user role management. Completed to build practical skills and understanding of real-world ITSM processes.",
    tags: ["ServiceNow", "Flow Designer", "Business Rules", "ITSM", "ACL", "SLA", "GlideRecord"],
    emoji: "⚙️",
    color: "#22c55e",
    highlights: [
      "Incident & Service Request workflows via Flow Designer",
      "Business Rules for auto-assignment & prioritization",
      "Service Catalog items & Record Producers",
      "SLA policies, notifications & approval workflows",
      "User role management & ACL configuration",
      "Form customization, UI Policies & Client Scripts",
    ]
  };

  return (
    <section id="projects" className="section-padding">
      <h2 style={{ textAlign: 'center' }}>Featured <span className="gradient-text">Projects</span></h2>
      <p style={{ textAlign: 'center', color: 'var(--text-dim)', marginTop: '10px', marginBottom: '50px' }}>
        A showcase of real-world projects — ServiceNow ITSM, web apps & more
      </p>

      {/* === Image Card Projects === */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '25px',
        marginBottom: '40px'
      }}>
        {featuredProjects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            className="glass-card"
            style={{ padding: '0', overflow: 'hidden' }}
          >
            <div style={{ width: '100%', height: '190px', overflow: 'hidden', position: 'relative' }}>
              <img
                src={project.image}
                alt={project.title}
                className="project-img"
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(5,5,5,0.7) 0%, transparent 60%)'
              }} />
            </div>
            <div style={{ padding: '22px' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: '10px', lineHeight: '1.4' }}>{project.title}</h3>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.65)', marginBottom: '16px', lineHeight: '1.7' }}>
                {project.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                {project.tags.map(tag => (
                  <span key={tag} style={{
                    padding: '3px 10px',
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '20px', fontSize: '0.75rem',
                    color: 'var(--primary-color)',
                    border: '1px solid var(--glass-border)'
                  }}>{tag}</span>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {project.link !== '#' && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ padding: '7px 16px', fontSize: '0.82rem' }}>
                    Live Demo <ExternalLink size={13} />
                  </a>
                )}
                {project.github !== '#' && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="btn-outline"
                    style={{ padding: '7px 16px', fontSize: '0.82rem' }}>
                    GitHub <GithubIcon />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* === ServiceNow ITSM Project === */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card"
        style={{ padding: '35px', position: 'relative', overflow: 'hidden' }}
      >
        {/* Top accent bar */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
          background: `linear-gradient(90deg, ${serviceNowProject.color}, transparent)`
        }} />

        <div className="cv-project-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '30px',
          alignItems: 'start'
        }}>
          {/* Left */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '15px', flexWrap: 'wrap' }}>
              <span style={{
                fontSize: '1.8rem', width: '50px', height: '50px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.05)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>{serviceNowProject.emoji}</span>
              <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{serviceNowProject.title}</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {serviceNowProject.tags.map(tag => (
                    <span key={tag} style={{
                      padding: '2px 10px', background: 'rgba(255,255,255,0.04)',
                      borderRadius: '20px', fontSize: '0.73rem',
                      color: 'var(--primary-color)', border: '1px solid var(--glass-border)'
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.91rem', lineHeight: '1.75', color: 'rgba(255,255,255,0.72)', marginBottom: '20px' }}>
              {serviceNowProject.description}
            </p>
            <span style={{
              padding: '8px 18px', fontSize: '0.85rem',
              background: 'rgba(255,255,255,0.06)', borderRadius: '10px',
              color: 'var(--text-dim)', border: '1px solid var(--glass-border)',
              display: 'inline-block'
            }}>Personal Project</span>
          </div>

          {/* Right: Highlights */}
          <div>
            <h4 style={{ fontSize: '0.78rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '14px' }}>
              Key Highlights
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '9px' }}>
              {serviceNowProject.highlights.map((h, i) => (
                <li key={i} style={{
                  display: 'flex', alignItems: 'flex-start', gap: '10px',
                  fontSize: '0.88rem', color: 'rgba(255,255,255,0.78)', lineHeight: '1.6'
                }}>
                  <span style={{ color: serviceNowProject.color, flexShrink: 0, marginTop: '3px' }}>▸</span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      <style>{`
        .glass-card:hover .project-img { transform: scale(1.07); }
      `}</style>
    </section>
  );
};

const GithubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

export default Projects;
