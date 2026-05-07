import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Highlight active nav link based on scroll position
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'education', 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <>
      <nav
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999,
          paddingLeft: '8%', paddingRight: '8%',
          paddingTop: isScrolled ? '14px' : '22px',
          paddingBottom: isScrolled ? '14px' : '22px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          background: isScrolled ? 'rgba(5,5,5,0.92)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(18px)' : 'none',
          borderBottom: isScrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
          transition: 'all 0.3s ease'
        }}
      >
        {/* Logo */}
        <a href="#home" style={{
          fontSize: '1.4rem', fontWeight: 800,
          background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          letterSpacing: '1px'
        }}>
          YUSUF<span style={{ opacity: 0.6 }}>.</span>
        </a>

        {/* Desktop Menu */}
        <ul id="desktop-nav" style={{ display: 'flex', gap: '6px', listStyle: 'none', margin: 0, padding: 0 }}>
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <li key={link.name}>
                <a
                  href={link.href}
                  style={{
                    fontWeight: 500,
                    fontSize: '0.88rem',
                    padding: '7px 14px',
                    borderRadius: '8px',
                    color: isActive ? 'var(--primary-color)' : 'rgba(255,255,255,0.75)',
                    background: isActive ? 'rgba(232,114,42,0.12)' : 'transparent',
                    border: isActive ? '1px solid rgba(232,114,42,0.25)' : '1px solid transparent',
                    transition: 'all 0.2s ease',
                    textDecoration: 'none',
                    display: 'block'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = 'white';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = 'rgba(255,255,255,0.75)';
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  {link.name}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Hire Me CTA */}
        <a
          href="mailto:yusufshaikh200209@gmail.com"
          id="hire-me-btn"
          className="btn-primary"
          style={{ padding: '8px 22px', fontSize: '0.88rem' }}
        >
          Hire Me
        </a>

        {/* Mobile Menu Icon */}
        <div
          id="mobile-menu-icon"
          style={{ display: 'none', cursor: 'pointer' }}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {isMobileMenuOpen && (
        <div style={{
          position: 'fixed', top: '65px', left: 0, right: 0, zIndex: 998,
          background: 'rgba(8,8,8,0.97)', backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          padding: '20px 8%'
        }}>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    display: 'block', padding: '12px 16px', borderRadius: '10px',
                    fontWeight: 500, fontSize: '1rem',
                    color: 'rgba(255,255,255,0.85)',
                    textDecoration: 'none',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(232,114,42,0.1)'; e.currentTarget.style.color = 'var(--primary-color)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.85)'; }}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          #desktop-nav { display: none !important; }
          #hire-me-btn { display: none !important; }
          #mobile-menu-icon { display: block !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
