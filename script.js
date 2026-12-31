// ============================================================
// CONFIGURACIÓN RÁPIDA (edita estos 2 datos con los tuyos)
// ============================================================
const SITE_CONFIG = {
  whatsappNumber: "34722819792", // Formato internacional sin '+' ni espacios
  contactEmail: "gestorambientalnatural@gmail.com",
  whatsappMessage:
    "Hola, vengo de la web de Gestor Ambiental Natural y me gustaría pedir un diagnóstico gratuito.",
  supabaseUrl: "https://wrntvpzeetcmijnzbwjy.supabase.co",
  supabasePublishableKey: "sb_publishable_nNmhCQeeM7rs7B8B-ZUqgg_dwpMboKA",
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

  // Animación suave de aparición al hacer scroll (con respaldo para scroll rápido y saltos por ancla)
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  const revealElement = (el) => {
    el.classList.add("is-visible");
  };

  if ("IntersectionObserver" in window && revealItems.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            revealElement(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -20px 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));

    const revealPassedItems = () => {
      const triggerY = window.innerHeight + 60;
      revealItems.forEach((item) => {
        if (!item.classList.contains("is-visible") && item.getBoundingClientRect().top <= triggerY) {
          revealElement(item);
          observer.unobserve(item);
        }
      });
    };

    revealPassedItems();
    window.addEventListener("scroll", revealPassedItems, { passive: true });
    window.addEventListener("hashchange", () => window.setTimeout(revealPassedItems, 150));
  } else {
    revealItems.forEach(revealElement);
  }

  // Asistente de Diagnóstico Rápido ISO 14001:2026 e IA
  const diagApp = document.getElementById("diagnostic-app");
  if (diagApp) {
    const diagState = { tipo: "", iso: "", dolor: "" };
    const steps = diagApp.querySelectorAll(".diag-step");
    const stepLabel = document.getElementById("diag-step-label");
    const progressBar = document.getElementById("diag-progress-bar");
    const resultSummary = document.getElementById("diag-result-summary");
    const resultPriority = document.getElementById("diag-result-priority");
    const resultAgent = document.getElementById("diag-result-agent");
    const diagWhatsapp = document.getElementById("diag-whatsapp-link");
    const resetBtn = document.getElementById("diag-reset-btn");

    const AGENT_MAP = {
      "Preparar auditorías y documentos": {
        agent: "Agente de Cumplimiento ISO 14001:2026",
        priority: "Checklist de evidencias, clima y biodiversidad",
      },
      "Facturas y huella de carbono (ISO 14064)": {
        agent: "Agente de Huella de Carbono (ISO 14064)",
        priority: "Extracción de consumos y borrador GEI trazable",
      },
      "Inventarios y control de residuos": {
        agent: "Agente de Inventario y Residuos",
        priority: "Ordenar registros, recursos y desvíos periódicos",
      },
      "Seguimiento en campo e incidencias": {
        agent: "Agente de Atención y Triaje Ambiental",
        priority: "Partes de campo, seguimiento con drones y avisos",
      },
    };

    function showDiagStep(target) {
      steps.forEach((el) => {
        el.classList.toggle("is-active", el.getAttribute("data-step") === String(target));
      });

      if (stepLabel && progressBar) {
        if (target === "result") {
          stepLabel.textContent = "Diagnóstico completado";
          progressBar.style.width = "100%";
        } else {
          const n = Number(target);
          stepLabel.textContent = `Paso ${n} de 3`;
          progressBar.style.width = `${(n / 3) * 100}%`;
        }
      }
    }

    function renderDiagResult() {
      const rec = AGENT_MAP[diagState.dolor] || {
        agent: "Agente de Cumplimiento ISO 14001:2026",
        priority: "Diagnóstico ambiental inicial y hoja de ruta",
      };

      const isTransition = diagState.iso.includes("Transición");
      const priorityText = isTransition
        ? `Transición a ISO 14001:2026 + ${rec.priority}`
        : rec.priority;

      if (resultSummary) {
        resultSummary.textContent = `Para un proyecto de tipo "${diagState.tipo}" en situación de "${diagState.iso}", el mayor ahorro de tiempo rápido viene de abordar "${diagState.dolor}".`;
      }
      if (resultPriority) resultPriority.textContent = priorityText;
      if (resultAgent) resultAgent.textContent = rec.agent;

      if (diagWhatsapp) {
        const msg =
          `Hola, acabo de hacer el diagnóstico rápido en la web:\n` +
          `• Tipo de proyecto: ${diagState.tipo}\n` +
          `• Situación ISO 14001: ${diagState.iso}\n` +
          `• Principal cuello de botella: ${diagState.dolor}\n` +
          `• Recomendación que me salió: ${rec.agent}`;
        diagWhatsapp.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      }
    }

    diagApp.querySelectorAll(".diag-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        const field = btn.getAttribute("data-field");
        const value = btn.getAttribute("data-value");
        if (!field || !value) return;

        diagState[field] = value;

        if (field === "tipo") {
          showDiagStep(2);
        } else if (field === "iso") {
          showDiagStep(3);
        } else if (field === "dolor") {
          renderDiagResult();
          showDiagStep("result");
        }
      });
    });

    diagApp.querySelectorAll(".diag-back").forEach((btn) => {
      btn.addEventListener("click", () => {
        const goto = btn.getAttribute("data-goto");
        if (goto) showDiagStep(goto);
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        diagState.tipo = "";
        diagState.iso = "";
        diagState.dolor = "";
        showDiagStep(1);
      });
    }
  }

  // Formulario de contacto conectado a Supabase (tabla public.leads)
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  if (form && feedback) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : "Enviar solicitud";

    form.addEventListener("submit", async (event) => {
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

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Enviando...";
      }

      try {
        const response = await fetch(`${SITE_CONFIG.supabaseUrl}/rest/v1/leads`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: SITE_CONFIG.supabasePublishableKey,
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            full_name: nombre,
            email,
            subject: servicio,
            message: mensaje,
            source: "web",
          }),
        });

        if (!response.ok) {
          const errorBody = await response.text();
          throw new Error(`Supabase ${response.status}: ${errorBody}`);
        }

        feedback.textContent =
          "¡Gracias! Hemos recibido tu solicitud correctamente. Nos pondremos en contacto contigo pronto.";
        feedback.classList.add("is-success");
        form.reset();
      } catch (error) {
        console.error("Error enviando lead a Supabase:", error);
        const subject = encodeURIComponent(`Consulta web: ${servicio} (${nombre})`);
        const body = encodeURIComponent(
          `Nombre: ${nombre}\nCorreo: ${email}\nÁrea de interés: ${servicio}\n\nMensaje:\n${mensaje}`
        );
        feedback.textContent =
          "No se pudo guardar online ahora mismo. Se ha preparado un correo como alternativa.";
        feedback.classList.add("is-error");
        window.location.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }
});
