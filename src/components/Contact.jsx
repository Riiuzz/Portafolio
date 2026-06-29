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

    // Mailto fallback — opens email client with pre-filled data
    const subject = encodeURIComponent(form.subject || `Contacto desde portfolio — ${form.name}`);
    const body = encodeURIComponent(
      `Hola Cristóbal,\n\nMe llamo ${form.name} y me contacto desde tu portfolio.\n\n${form.message}\n\nDe: ${form.email}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 500);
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
            🐙 GitHub
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.6rem 1.25rem', borderRadius: '10px',
            border: '1.5px solid var(--border-hover)', background: 'var(--bg-card)',
            color: 'var(--text-secondary)', fontSize: '0.88rem', fontWeight: 600,
            transition: 'all 0.3s ease',
          }}>
            💼 LinkedIn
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
          {status === 'sending' ? '⏳ Abriendo correo...'
           : status === 'success' ? '✅ ¡Listo! Correo abierto'
           : '✉️ Enviar mensaje'}
        </button>

        {status === 'success' && (
          <p style={{ textAlign: 'center', fontSize: '0.88rem', color: '#22c55e', fontWeight: 600 }}>
            Se abrió tu cliente de correo con el mensaje prellenado 🎉
          </p>
        )}
      </form>
    </div>
  );
}
