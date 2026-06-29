// MobileMenu.jsx — Menú hamburguesa responsive con React
import { useState, useEffect } from 'react';

const links = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Sobre mí', href: '#about' },
  { label: 'Competencias', href: '#skills' },
  { label: 'Experiencia', href: '#experience' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Educación', href: '#education' },
  { label: 'Contacto', href: '#contact' },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  // Close on scroll
  useEffect(() => {
    const handleScroll = () => setOpen(false);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleLinkClick = () => setOpen(false);

  return (
    <>
      {/* Hamburger button */}
      <button
        id="mobile-menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={open}
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '5px',
          width: '42px',
          height: '42px',
          padding: '8px',
          borderRadius: '8px',
          border: '1.5px solid var(--border-hover)',
          background: 'var(--bg-card)',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
        }}
      >
        {[0, 1, 2].map(i => (
          <span
            key={i}
            style={{
              display: 'block',
              width: '100%',
              height: '2px',
              background: 'var(--text-primary)',
              borderRadius: '2px',
              transition: 'all 0.3s ease',
              transform: open
                ? i === 0 ? 'translateY(7px) rotate(45deg)'
                : i === 1 ? 'opacity: 0; scaleX(0)'
                : 'translateY(-7px) rotate(-45deg)'
                : 'none',
              opacity: open && i === 1 ? 0 : 1,
            }}
          />
        ))}
      </button>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(4px)',
            zIndex: 998,
          }}
        />
      )}

      {/* Drawer */}
      <nav
        id="mobile-nav"
        aria-hidden={!open}
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: 'min(80vw, 320px)',
          background: 'var(--bg-secondary)',
          borderLeft: '1px solid var(--border)',
          zIndex: 999,
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex',
          flexDirection: 'column',
          padding: '5rem 2rem 2rem',
          gap: '0.5rem',
        }}
      >
        {links.map(link => (
          <a
            key={link.href}
            href={link.href}
            onClick={handleLinkClick}
            style={{
              display: 'block',
              padding: '0.85rem 1.25rem',
              borderRadius: '10px',
              fontSize: '1.05rem',
              fontWeight: '600',
              color: 'var(--text-secondary)',
              transition: 'all 0.2s ease',
              border: '1px solid transparent',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--bg-card)';
              e.currentTarget.style.color = 'var(--accent-primary)';
              e.currentTarget.style.borderColor = 'var(--border)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.borderColor = 'transparent';
            }}
          >
            {link.label}
          </a>
        ))}

        {/* CTA */}
        <a
          href="#contact"
          onClick={handleLinkClick}
          style={{
            marginTop: '1.5rem',
            display: 'block',
            textAlign: 'center',
            padding: '0.85rem 1.5rem',
            borderRadius: '10px',
            background: 'var(--accent-gradient)',
            color: '#fff',
            fontWeight: '700',
            fontSize: '0.95rem',
          }}
        >
          ✉️ Contáctame
        </a>
      </nav>
    </>
  );
}
