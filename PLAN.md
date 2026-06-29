# 🚀 Portafolio Personal — Cristóbal Martínez Soperrey

Creación de un portafolio profesional moderno usando **Astro** como framework principal y **React** para los componentes interactivos (islands architecture).

---

## ✅ Decisiones Confirmadas

| Pregunta | Respuesta |
|----------|-----------|
| **Lenguaje** | JavaScript (sin TypeScript) |
| **Idioma** | Bilingüe: Español 🇨🇱 / Inglés 🇺🇸 con toggle |
| **Dark mode** | Dark: fondo oscuro + acentos cyan/azul eléctrico |
| **Light mode** | Blanco con detalles de color (a definir el color exacto después) |
| **Foto** | ✅ Fotos recibidas (usar la del traje para sección profesional) |
| **Toggle modo** | Botón switch para cambiar Dark ↔ Light |

---

## 👤 Datos Personales (del CV)

- **Nombre**: Cristóbal Martínez Soperrey
- **Título profesional**: Ingeniero en Informática | Desarrollador Full Stack Junior | Automatización con IA
- **Email**: cristobalsoperrey@gmail.com
- **Teléfono**: +56 9 87249384
- **Ubicación**: Santiago, Chile
- **GitHub**: https://github.com/Riiuzz
- **LinkedIn**: https://www.linkedin.com/in/cristóbal-martínez-soperrey-731b7a289
- **Proyecto destacado**: https://trabajotitulo.andresmmartinez.com

---

## 📋 Resumen Ejecutivo

> Ingeniero en Informática y Desarrollador Full Stack especializado en la construcción de soluciones web eficientes y escalables utilizando el ecosistema JavaScript/TypeScript (React, Node.js) y Python (Django). Experiencia comprobada en la optimización de procesos empresariales mediante la orquestación de flujos con n8n y la integración de modelos de Inteligencia Artificial (Gemini, ChatGPT).

---

## 🛠️ Competencias Clave

- **Backend**: Python (Django), Node.js, C# (.NET / Blazor), Go, C/C++, Arquitectura Limpia, Hexagonal, SOLID
- **Frontend y mobile**: React, TypeScript, JavaScript, Vite, Flutter, Android Studio, Figma
- **IA y automatización**: n8n, API Gemini y ChatGPT, Prompt Engineering, web scraping
- **Datos y cloud**: PostgreSQL, MongoDB, MySQL, Firebase, Google Cloud
- **Herramientas**: Git, GitHub, Visual Studio Code

---

## 💼 Experiencia Profesional

### Desarrollador Full Stack — Virtualizar (Práctica Profesional)
**Feb 2026 – Mayo 2026**
- Desarrollo del sistema "DASHBOARD-PRACTICANTES" con Django
- Centralización de información y seguimiento operativo
- Metodología Lean Startup con ciclos rápidos de entrega

### Desarrollador Full Stack — Trabajo de Título
**Agosto 2025 – Diciembre 2025**
- Chatbot inteligente con n8n para orquestación de flujos
- Frontend con React + Vite integrado al portal web corporativo
- Web scraping para recolección y estructuración de datos

---

## 📦 Proyectos Seleccionados

1. **Dashboard Practicantes** — Sistema interno con Django para gestión y seguimiento
2. **Chatbot Corporativo con IA** — React + Vite, n8n, web scraping, modelos de IA
3. **App móvil tipo Exchange** — Flutter con backend, autenticación y operaciones de criptomonedas

---

## 🎓 Educación

- **Ingeniería en Informática** — Universidad Tecnológica Metropolitana (UTEM), 2020–2025

---

## Estructura del Portafolio

| Sección | Descripción |
|---------|-------------|
| **Hero** | Presentación con nombre, título, foto y botones CTA |
| **Sobre mí** | Resumen ejecutivo |
| **Competencias** | Skills organizados por categoría con iconos |
| **Experiencia** | Timeline profesional |
| **Proyectos** | Cards con proyectos destacados |
| **Educación** | Formación académica |
| **Contacto** | Formulario + links (email, LinkedIn, GitHub) |

---

## Plan de Fases

| Fase | Tema | Estado |
|------|------|--------|
| **Fase 1** | Setup del Proyecto (Astro + React) | ⏳ En curso |
| **Fase 2** | Layout Base y Navegación | ⬜ Pendiente |
| **Fase 3** | Sección Hero | ⬜ Pendiente |
| **Fase 4** | Sobre Mí + Competencias | ⬜ Pendiente |
| **Fase 5** | Experiencia + Educación | ⬜ Pendiente |
| **Fase 6** | Proyectos | ⬜ Pendiente |
| **Fase 7** | Contacto + Footer | ⬜ Pendiente |
| **Fase 8** | Dark/Light Mode Toggle + i18n (Bilingüe) | ⬜ Pendiente |
| **Fase 9** | Polish Final + Deploy | ⬜ Pendiente |

---

## Stack Tecnológico

| Tecnología | Uso |
|-----------|-----|
| **Astro 5** | Framework principal, SSG |
| **React 19** | Componentes interactivos (islands) |
| **CSS Vanilla** | Estilos (sin Tailwind) |
| **JavaScript** | Sin TypeScript |

---

## Estructura de Carpetas

```
Portafolio/
├── public/
│   ├── favicon.svg
│   └── images/
│       └── foto-cristobal.jpg
├── src/
│   ├── components/
│   │   ├── Navbar.astro
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── Skills.astro
│   │   ├── Experience.astro
│   │   ├── Projects.astro
│   │   ├── Education.astro
│   │   ├── Contact.jsx          ← React
│   │   ├── MobileMenu.jsx       ← React
│   │   └── ThemeToggle.jsx      ← React (dark/light switch)
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   └── index.astro
│   ├── styles/
│   │   └── global.css
│   └── data/
│       └── portfolio-data.js    ← Todos tus datos centralizados
├── astro.config.mjs
└── package.json
```
