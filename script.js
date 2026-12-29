// ============================================================
// CONFIGURACIÓN RÁPIDA (edita estos 2 datos con los tuyos)
// ============================================================
const SITE_CONFIG = {
  whatsappNumber: "34600000000", // Formato internacional sin '+' ni espacios
  contactEmail: "hola@gestorambientalnatural.com",
  whatsappMessage:
    "Hola, vengo de la web de Gestor Ambiental Natural y me gustaría pedir un diagnóstico gratuito.",
};

// Ejemplos interactivos del Agente Ambiental IA en el Hero
const AGENT_DEMOS = {
  huella: {
    user: "“Aquí tienes las facturas de luz y gasoil del trimestre. Prepárame el resumen de emisiones y detecta picos.”",
    agent:
      "Listo. He extraído 14 facturas, separado Alcance 1 y Alcance 2, y detectado un aumento del 18% en consumo eléctrico en octubre respecto al trimestre anterior.",
    outputs: [
      "Registro listo para revisión técnica",
      "Alertas de consumo priorizadas",
      "Borrador de informe trimestral",
    ],
  },
  sga: {
    user: "“Tenemos auditoría interna de ISO 14001:2026 en dos semanas. ¿Qué evidencias nos faltan revisar?”",
    agent:
      "He comprobado el checklist ISO 14001:2026: 19 evidencias completas y 3 pendientes (análisis de riesgos climáticos y biodiversidad, control de proveedores en el ciclo de vida y última acta de inspección).",
    outputs: [
      "Checklist transición 2015 → 2026",
      "Pendientes priorizados",
      "Resumen para dirección",
    ],
  },
  campo: {
    user: "“Acabamos de hacer vuelo de dron en la parcela norte y hay una zona con posible fuga de riego.”",
    agent:
      "Incidencia clasificada como prioridad media. He generado la ficha con ubicación, fecha, propuesta de revisión presencial y aviso para el responsable de mantenimiento.",
    outputs: [
      "Parte de campo estructurado",
      "Aviso rápido al equipo",
      "Trazabilidad para seguimiento",
    ],
  },
};

document.addEventListener("DOMContentLoaded", () => {
  // Año automático en el footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Enlaces dinámicos de WhatsApp y correo
  const whatsappBtn = document.getElementById("whatsapp-btn");
  if (whatsappBtn) {
    const encoded = encodeURIComponent(SITE_CONFIG.whatsappMessage);
    whatsappBtn.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
  }

  const emailLink = document.getElementById("email-link");
  if (emailLink) {
    emailLink.href = `mailto:${SITE_CONFIG.contactEmail}`;
    emailLink.textContent = SITE_CONFIG.contactEmail;
  }

  // Menú móvil
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Abrir menú");
      });
    });
  }

  // Tabs interactivos del Agente Ambiental IA
  const tabButtons = document.querySelectorAll(".tab-btn");
  const demoBody = document.getElementById("agent-demo-body");
  const userTextEl = document.getElementById("demo-user-text");
  const agentTextEl = document.getElementById("demo-agent-text");
  const outputsEl = document.getElementById("demo-outputs");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-demo");
      const demo = key ? AGENT_DEMOS[key] : null;
      if (!demo || !demoBody || !userTextEl || !agentTextEl || !outputsEl) return;

      tabButtons.forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      demoBody.classList.add("is-switching");
      window.setTimeout(() => {
        userTextEl.textContent = demo.user;
        agentTextEl.textContent = demo.agent;
        outputsEl.innerHTML = "";
        demo.outputs.forEach((label) => {
          const li = document.createElement("li");
          li.textContent = label;
          outputsEl.appendChild(li);
        });
        demoBody.classList.remove("is-switching");
      }, 140);
    });
  });

  // Animación suave de aparición al hacer scroll
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Formulario de contacto (sin backend de pago: abre correo preparado)
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  if (form && feedback) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      feedback.className = "form-feedback";

      const nombre = form.nombre.value.trim();
      const email = form.email.value.trim();
      const servicio = form.servicio.value;
      const mensaje = form.mensaje.value.trim();

      if (!nombre || !email || !mensaje) {
        feedback.textContent = "Por favor, completa nombre, correo y un breve resumen.";
        feedback.classList.add("is-error");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.textContent = "Introduce un correo electrónico válido.";
        feedback.classList.add("is-error");
        return;
      }

      const subject = encodeURIComponent(`Consulta web: ${servicio} (${nombre})`);
      const body = encodeURIComponent(
        `Nombre: ${nombre}\nCorreo: ${email}\nÁrea de interés: ${servicio}\n\nMensaje:\n${mensaje}`
      );

      feedback.textContent =
        "¡Gracias! Se ha preparado el correo con tu solicitud. Pulsa enviar en tu gestor de correo.";
      feedback.classList.add("is-success");

      window.location.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
      form.reset();
    });
  }
});
