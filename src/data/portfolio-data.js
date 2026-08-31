// =============================================
// 📁 portfolio-data.js
// Todos tus datos centralizados en un solo lugar.
// Si cambias algo (trabajo, proyecto, skill),
// solo modificas ESTE archivo.
// =============================================

export const personalInfo = {
  name: "Cristóbal Martínez Soperrey",
  title: "Ingeniero en Informática",
  subtitle: "Desarrollador Full Stack | Automatización con IA",
  email: "cristobalsoperrey@gmail.com",
  phone: "+56 9 87249384",
  location: "Santiago, Chile",
  github: "https://github.com/Riiuzz",
  linkedin: "https://www.linkedin.com/in/cristóbal-martínez-soperrey-731b7a289",
  resume: "Ingeniero en Informática y Desarrollador Full Stack especializado en la construcción de soluciones web eficientes y escalables utilizando el ecosistema JavaScript/TypeScript (React, Node.js) y Python (Django). Experiencia comprobada en la optimización de procesos empresariales mediante la orquestación de flujos con n8n y la integración de modelos de Inteligencia Artificial (Gemini, ChatGPT).",
};

export const skills = [
  {
    category: "Backend",
    icon: "🖥️",
    items: ["Python (Django)", "Node.js", "C# (.NET / Blazor)", "Go", "C/C++"],
  },
  {
    category: "Frontend & Mobile",
    icon: "🎨",
    items: ["React", "TypeScript", "JavaScript", "Vite", "Flutter", "Android Studio", "Figma"],
  },
  {
    category: "IA & Automatización",
    icon: "🤖",
    items: ["n8n", "API Gemini", "API ChatGPT", "Prompt Engineering", "Web Scraping"],
  },
  {
    category: "Datos & Cloud",
    icon: "☁️",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Firebase", "Google Cloud"],
  },
  {
    category: "Herramientas",
    icon: "🛠️",
    items: ["Git", "GitHub", "Visual Studio Code"],
  },
];

export const experience = [
  {
    role: "Desarrollador Full Stack",
    company: "Virtualizar",
    type: "Práctica Profesional",
    period: "Feb 2026 – Mayo 2026",
    description: [
      "Desarrollo del sistema 'DASHBOARD-PRACTICANTES' con Django",
      "Centralización de información y seguimiento operativo",
      "Metodología Lean Startup con ciclos rápidos de entrega",
    ],
    techs: ["Django", "Python", "PostgreSQL"],
  },
  {
    role: "Desarrollador Full Stack",
    company: "Trabajo de Título",
    type: "Proyecto Académico",
    period: "Agosto 2025 – Diciembre 2025",
    description: [
      "Chatbot inteligente con n8n para orquestación de flujos",
      "Frontend con React + Vite integrado al portal web corporativo",
      "Web scraping para recolección y estructuración de datos",
    ],
    techs: ["React", "Vite", "n8n", "Web Scraping"],
    link: "https://trabajotitulo.andresmmartinez.com",
  },
];

export const projects = [
  {
    title: "Dashboard Practicantes",
    description: "Sistema interno con Django para gestión y seguimiento de practicantes en la empresa.",
    techs: ["Django", "Python", "PostgreSQL", "HTML/CSS"],
    // github: "", // Agrega el link cuando lo tengas
    // demo: "",   // Agrega el link cuando lo tengas
  },
  {
    title: "Chatbot Corporativo con IA",
    description: "Chatbot inteligente integrado a portal web corporativo, usando n8n para orquestación y modelos de IA.",
    techs: ["React", "Vite", "n8n", "Gemini API", "Web Scraping"],
    chatWebhook: "https://n8n.demochatbot.cristobalmartinez.cloud/webhook/16c33621-7861-4465-bf06-0a2978c07d3a/chat",
    demo: "https://trabajotitulo.andresmmartinez.com",
  },
  {
    title: "App Exchange Criptomonedas",
    description: "Aplicación móvil tipo Exchange con autenticación y operaciones de criptomonedas.",
    techs: ["Flutter", "Firebase", "Dart"],
    // github: "",
    // demo: "",
  },
];

export const education = [
  {
    degree: "Ingeniería en Informática",
    institution: "Universidad Tecnológica Metropolitana (UTEM)",
    period: "2020 – 2025",
    location: "Santiago, Chile",
  },
];

export const navLinks = [
  { label: "Inicio", href: "#hero" },
  { label: "Sobre mí", href: "#about" },
  { label: "Competencias", href: "#skills" },
  { label: "Experiencia", href: "#experience" },
  { label: "Proyectos", href: "#projects" },
  { label: "Educación", href: "#education" },
  { label: "Contacto", href: "#contact" },
];
