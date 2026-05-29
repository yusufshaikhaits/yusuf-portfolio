import React from 'react';
import portfolioData from '../data/portfolioData';

const Footer = () => {
  const { personal } = portfolioData;

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer style={{
      padding: '60px 10% 30px',
      borderTop: '1px solid rgba(255,255,255,0.07)',
      background: '#050505'
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '50px', marginBottom: '50px' }}>
        {/* Brand */}
        <div>
          <h2 style={{
            fontSize: '1.6rem', fontWeight: 800, marginBottom: '16px',
            background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>SHAIKH YUSUF</h2>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-dim)', lineHeight: '1.8', maxWidth: '260px' }}>
            {personal.title} based in {personal.location.split(',')[0]}, Maharashtra.
            Open for collaborations and new opportunities.
          </p>
          <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <a href={`mailto:${personal.email}`} style={{ fontSize: '0.88rem', color: 'var(--text-dim)', textDecoration: 'none' }}>
              ✉️ {personal.email}
            </a>
            <a href={`tel:${personal.phone.replace(/\s+/g, '')}`} style={{ fontSize: '0.88rem', color: 'var(--text-dim)', textDecoration: 'none' }}>
              📞 {personal.phone}
            </a>
            <span style={{ fontSize: '0.88rem', color: 'var(--text-dim)' }}>
              📍 {personal.location}
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ fontSize: '1rem', marginBottom: '18px', color: 'white', fontWeight: 600 }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} style={{
                  fontSize: '0.9rem', color: 'var(--text-dim)', textDecoration: 'none',
                  transition: 'color 0.2s'
                }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary-color)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-dim)'}
                >
                  → {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h4 style={{ fontSize: '1rem', marginBottom: '18px', color: 'white', fontWeight: 600 }}>Connect</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { label: 'LinkedIn', href: personal.linkedin, icon: '🔗' },
              { label: 'Instagram', href: personal.instagram, icon: '📸' },
              { label: 'YouTube', href: personal.youtube, icon: '▶️' },
              { label: 'Email Me', href: `mailto:${personal.email}`, icon: '✉️' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '10px',
                  fontSize: '0.9rem', color: 'var(--text-dim)', textDecoration: 'none',
                  transition: 'color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary-color)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-dim)'}
              >
                <span>{item.icon}</span> {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        paddingTop: '25px',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px'
      }}>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', margin: 0 }}>
          © {new Date().getFullYear()} {personal.fullName}. All rights reserved.
        </p>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', margin: 0 }}>
          {personal.title}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
