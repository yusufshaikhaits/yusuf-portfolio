import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section-padding">
      <h2 style={{ textAlign: 'center' }}>Get In <span className="gradient-text">Touch</span></h2>
      <p style={{ textAlign: 'center', color: 'var(--text-dim)', marginTop: '10px', marginBottom: '50px' }}>
        Open for collaborations, freelance work, and full-time opportunities
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '40px',
        maxWidth: '1000px',
        margin: '0 auto',
        alignItems: 'start'
      }}>
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 style={{ marginBottom: '12px', fontSize: '1.3rem' }}>Contact Information</h3>
          <p style={{ marginBottom: '30px', lineHeight: '1.7' }}>
            Feel free to reach out for collaborations, opportunities, or just a friendly hello!
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', marginBottom: '35px' }}>
            <ContactInfo icon={<Mail color="var(--primary-color)" size={20} />} title="Email" value="yusufshaikh200209@gmail.com" href="mailto:yusufshaikh200209@gmail.com" />
            <ContactInfo icon={<Phone color="var(--primary-color)" size={20} />} title="Phone" value="+91 7498547550" href="tel:+917498547550" />
            <ContactInfo icon={<MapPin color="var(--primary-color)" size={20} />} title="Location" value="Ahmednagar, Maharashtra, India" />
          </div>

          {/* Social links */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {[
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yusuf-shaikh-188136292/' },
              { label: 'Instagram', href: 'https://www.instagram.com/yusuflogix' },
              { label: 'YouTube', href: 'https://www.youtube.com/@yusuflogix' },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="btn-outline"
                style={{ padding: '7px 16px', fontSize: '0.82rem' }}>
                {s.label}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card"
          style={{ padding: '30px' }}
        >
          <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} onSubmit={(e) => e.preventDefault()}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px' }}>
              <input type="text" placeholder="Your Name" style={inputStyle} />
              <input type="email" placeholder="Your Email" style={inputStyle} />
            </div>
            <input type="text" placeholder="Subject" style={inputStyle} />
            <textarea placeholder="Your Message" rows="5" style={{ ...inputStyle, resize: 'vertical' }}></textarea>
            <button type="submit" className="btn-primary" style={{ justifyContent: 'center', width: '100%' }}>
              Send Message <Send size={16} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const ContactInfo = ({ icon, title, value, href }) => (
  <div style={{ display: 'flex', gap: '18px', alignItems: 'center' }}>
    <div style={{
      width: '46px', height: '46px', borderRadius: '12px',
      background: 'rgba(232, 114, 42, 0.1)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
    }}>
      {icon}
    </div>
    <div>
      <h4 style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '3px' }}>{title}</h4>
      {href ? (
        <a href={href} style={{ fontSize: '0.95rem', color: 'white', margin: 0 }}
          onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary-color)'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'white'}>
          {value}
        </a>
      ) : (
        <p style={{ fontSize: '0.95rem', color: 'white', margin: 0 }}>{value}</p>
      )}
    </div>
  </div>
);

const inputStyle = {
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid var(--glass-border)',
  borderRadius: '12px',
  padding: '13px 16px',
  color: 'white',
  fontFamily: 'inherit',
  fontSize: '0.95rem',
  width: '100%',
  outline: 'none',
  transition: 'border-color 0.2s',
};

export default Contact;
