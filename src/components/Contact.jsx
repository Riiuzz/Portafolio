// Contact.jsx — Formulario de contacto como React island
import { useState } from 'react';

const personalInfo = {
  email: 'cristobalsoperrey@gmail.com',
  phone: '+56 9 87249384',
  location: 'Santiago, Chile',
  github: 'https://github.com/Riiuzz',
  linkedin: 'https://www.linkedin.com/in/cristóbal-martínez-soperrey-731b7a289',
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('sending');

    // URL del Webhook de n8n (configurada en .env)
    const N8N_WEBHOOK_URL = import.meta.env.PUBLIC_N8N_WEBHOOK_URL;

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error("Error al conectar con n8n:", error);
      setStatus('error');
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '0.85rem 1.1rem',
    borderRadius: '10px',
    border: '1.5px solid var(--border-hover)',
    background: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    fontSize: '0.95rem',
    fontFamily: 'var(--font-body)',
    outline: 'none',
    transition: 'all 0.3s ease',
  };

  const focusInput = e => {
    e.target.style.borderColor = 'var(--accent-primary)';
    e.target.style.boxShadow = '0 0 0 3px rgba(0, 212, 255, 0.1)';
  };

  const blurInput = e => {
    e.target.style.borderColor = 'var(--border-hover)';
    e.target.style.boxShadow = 'none';
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
      {/* Left: Info */}
      <div>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
          ¡Hablemos!
        </h3>
        <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem' }}>
          Estoy disponible para oportunidades laborales, colaboraciones y proyectos freelance.
          No dudes en escribirme, te respondo a la brevedad.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[
            { icon: '✉️', label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
            { icon: '📱', label: 'Teléfono', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
            { icon: '📍', label: 'Ubicación', value: personalInfo.location, href: null },
          ].map(item => (
            <div key={item.label} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '1rem 1.25rem',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              transition: 'all 0.3s ease',
            }}>
              <span style={{ fontSize: '1.4rem' }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {item.label}
                </div>
                {item.href ? (
                  <a href={item.href} style={{ fontSize: '0.95rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                    {item.value}
                  </a>
                ) : (
                  <span style={{ fontSize: '0.95rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                    {item.value}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Social links */}
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.6rem 1.25rem', borderRadius: '10px',
            border: '1.5px solid var(--border-hover)', background: 'var(--bg-card)',
            color: 'var(--text-secondary)', fontSize: '0.88rem', fontWeight: 600,
            transition: 'all 0.3s ease',
          }}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"></path>
            </svg>
            GitHub
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.6rem 1.25rem', borderRadius: '10px',
            border: '1.5px solid var(--border-hover)', background: 'var(--bg-card)',
            color: 'var(--text-secondary)', fontSize: '0.88rem', fontWeight: 600,
            transition: 'all 0.3s ease',
          }}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
            </svg>
            LinkedIn
          </a>
        </div>
      </div>

      {/* Right: Form */}
      <form id="contact-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Nombre *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              placeholder="Tu nombre"
              value={form.name}
              onChange={handleChange}
              onFocus={focusInput}
              onBlur={blurInput}
              style={inputStyle}
            />
          </div>
          <div>
            <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Email *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="tu@email.com"
              value={form.email}
              onChange={handleChange}
              onFocus={focusInput}
              onBlur={blurInput}
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Asunto
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            placeholder="¿En qué puedo ayudarte?"
            value={form.subject}
            onChange={handleChange}
            onFocus={focusInput}
            onBlur={blurInput}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Mensaje *
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            placeholder="Cuéntame sobre tu proyecto o consulta..."
            value={form.message}
            onChange={handleChange}
            onFocus={focusInput}
            onBlur={blurInput}
            style={{ ...inputStyle, resize: 'vertical', minHeight: '130px' }}
          />
        </div>

        <button
          type="submit"
          id="contact-submit"
          disabled={status === 'sending'}
          style={{
            padding: '0.9rem 2rem',
            borderRadius: '10px',
            background: status === 'success'
              ? 'linear-gradient(135deg, #22c55e, #16a34a)'
              : 'var(--accent-gradient)',
            color: '#fff',
            fontSize: '1rem',
            fontWeight: 700,
            fontFamily: 'var(--font-body)',
            cursor: status === 'sending' ? 'not-allowed' : 'pointer',
            border: 'none',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            opacity: status === 'sending' ? 0.7 : 1,
            boxShadow: '0 4px 20px rgba(0, 212, 255, 0.25)',
          }}
        >
          {status === 'sending' ? '⏳ Enviando...'
           : status === 'success' ? '✅ ¡Mensaje enviado!'
           : status === 'error' ? '❌ Error, intenta de nuevo'
           : '✉️ Enviar mensaje'}
        </button>

        {status === 'success' && (
          <p style={{ textAlign: 'center', fontSize: '0.88rem', color: '#22c55e', fontWeight: 600 }}>
            ¡Gracias! Tu mensaje ha sido enviado exitosamente 🎉
          </p>
        )}
        {status === 'error' && (
          <p style={{ textAlign: 'center', fontSize: '0.88rem', color: '#ef4444', fontWeight: 600 }}>
            Hubo un problema al enviar tu mensaje. Intenta nuevamente o escríbeme directamente a {personalInfo.email}
          </p>
        )}
      </form>
    </div>
  );
}
