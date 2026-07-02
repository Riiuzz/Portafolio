# Portafolio Personal - Cristóbal Martínez

Este repositorio contiene el código fuente de mi portafolio web personal, diseñado para mostrar de manera profesional mi experiencia, mis habilidades técnicas y los proyectos en los que he trabajado.

## Resumen del Proyecto

Este sitio web fue desarrollado con un enfoque en la velocidad y el rendimiento moderno, utilizando **Astro** como motor principal para generar páginas estáticas ultrarrápidas, junto con **React** para los componentes interactivos.

**Características principales:**
- **Rendimiento:** Construido con Astro para tiempos de carga mínimos.
- **Contacto Automatizado:** El formulario de contacto (desarrollado en React) está diseñado y preparado para integrarse de forma asíncrona mediante un Webhook hacia **n8n**, automatizando así la recepción de correos electrónicos.
- **Gestión de Datos Centralizada:** Toda la información personal, experiencia y proyectos se gestiona fácilmente desde un único archivo (`src/data/portfolio-data.js`).
- **Diseño Responsivo:** Interfaz adaptada tanto para dispositivos móviles como pantallas de escritorio, con soporte para modo oscuro/claro.

## Desarrollo Local

Si deseas correr este proyecto de forma local:

1. **Instalar dependencias:**
   ```bash
   npm install
   ```
2. **Configurar Webhook (Opcional):**
   Asegúrate de configurar la variable `PUBLIC_N8N_WEBHOOK_URL` en tu archivo `.env` para que el formulario de contacto funcione correctamente.

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

4. **Compilar para producción:**
   ```bash
   npm run build
   ```
