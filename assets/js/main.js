/* =====================================================================
   CAFÉ CON PAN NANCHITAL — Lógica principal del sitio
   Lee los datos de config/negocio.js y los aplica en la página.
   Sin dependencias externas.
   ===================================================================== */
(function () {
  "use strict";

  var N = window.NEGOCIO;
  if (!N) {
    console.warn("No se encontró window.NEGOCIO. Revisa config/negocio.js");
    return;
  }

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Utilidades ---------- */
  function direccionCompleta() {
    var d = N.direccion;
    return d.calle + ", " + d.ciudad + ", " + d.estado + ", " + d.pais;
  }

  function formatearTelefono(tel) {
    // 9213864350 -> 921 386 4350
    var s = String(tel).replace(/\D/g, "");
    if (s.length === 10) return s.slice(0, 3) + " " + s.slice(3, 6) + " " + s.slice(6);
    return tel;
  }

  function enlaceWhatsApp() {
    return "https://wa.me/" + N.whatsapp + "?text=" + encodeURIComponent(N.whatsappMensaje);
  }

  function enlaceMapsAbrir() {
    if (N.direccion.enlaceMapsExacto) return N.direccion.enlaceMapsExacto;
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(N.direccion.consultaMaps);
  }

  function enlaceMapsDirecciones() {
    return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(N.direccion.consultaMaps);
  }

  function enlaceMapsEmbed() {
    return "https://www.google.com/maps?q=" + encodeURIComponent(N.direccion.consultaMaps) + "&output=embed&hl=es";
  }

  function setText(sel, text) {
    $$(sel).forEach(function (el) { el.textContent = text; });
  }

  /* ---------- 1. Aplicar datos del negocio ---------- */
  function aplicarDatos() {
    var wa = enlaceWhatsApp();
    $$("[data-whatsapp]").forEach(function (a) {
      a.href = wa;
      a.target = "_blank";
      a.rel = "noopener";
    });

    setText("[data-eslogan]", "“" + N.eslogan + "”");
    setText("[data-telefono]", formatearTelefono(N.telefono));
    $$("[data-tel-link]").forEach(function (a) { a.href = "tel:+" + N.whatsapp; });

    setText("[data-direccion-calle]", N.direccion.calle);
    setText("[data-direccion-ciudad]", N.direccion.ciudad + ", " + N.direccion.estado + ", " + N.direccion.pais);
    setText("[data-direccion-referencia]", N.direccion.referencia);
    setText("[data-direccion-completa]", direccionCompleta());

    if (N.nosotros) {
      if (N.nosotros.titulo) setText("[data-nosotros-titulo]", N.nosotros.titulo);
      if (N.nosotros.texto) setText("[data-nosotros-texto]", N.nosotros.texto);
    }

    $$("[data-maps-abrir]").forEach(function (a) { a.href = enlaceMapsAbrir(); });
    $$("[data-maps-direcciones]").forEach(function (a) { a.href = enlaceMapsDirecciones(); });

    var mapa = $("#mapa");
    if (mapa && mapa.getAttribute("src") !== enlaceMapsEmbed()) {
      mapa.setAttribute("src", enlaceMapsEmbed());
    }

    var anio = new Date().getFullYear();
    var inicio = (N.sitio && N.sitio.anioInicio) || anio;
    setText("[data-anio]", inicio < anio ? inicio + " – " + anio : String(anio));

    // Redes sociales (solo si están configuradas)
    var social = $("#footer-social");
    if (social && N.redes) {
      var html = "";
      if (N.redes.facebook) {
        html += '<a href="' + N.redes.facebook + '" target="_blank" rel="noopener" aria-label="Facebook">' +
          '<svg class="icon" aria-hidden="true"><use href="assets/icons/sprite.svg#facebook"></use></svg></a>';
      }
      if (N.redes.instagram) {
        html += '<a href="' + N.redes.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' +
          '<svg class="icon" aria-hidden="true"><use href="assets/icons/sprite.svg#instagram"></use></svg></a>';
      }
      if (html) { social.innerHTML = html; social.hidden = false; }
    }
  }

  /* ---------- 2. Horarios (tarjetas) ---------- */
  var NOMBRES_DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

  function etiquetaTurno(turno) {
    // Decide "Mañana"/"Tarde" según la hora de apertura.
    return /p\.?\s?m/i.test(turno.abre) ? "Tarde" : "Mañana";
  }

  function tarjetaCoincideConHoy(tarjeta, hoy) {
    var nombreHoy = NOMBRES_DIAS[hoy];
    var texto = tarjeta.dias.toLowerCase();
    if (texto.indexOf(nombreHoy) !== -1) return true;
    // Rango "Martes a Viernes"
    var m = texto.match(/(\w+)\s+a\s+(\w+)/);
    if (m) {
      var a = NOMBRES_DIAS.indexOf(m[1]), b = NOMBRES_DIAS.indexOf(m[2]);
      if (a !== -1 && b !== -1 && a <= b) return hoy >= a && hoy <= b;
    }
    return false;
  }

  function renderHorarios() {
    var grid = $("#horarios-grid");
    if (!grid || !Array.isArray(N.horarios)) return;

    var hoy = diaActualEnZona();
    var html = N.horarios.map(function (h) {
      var esHoy = tarjetaCoincideConHoy(h, hoy);
      var clases = "hcard reveal" + (h.cerrado ? " hcard--cerrado" : "") + (esHoy ? " is-today" : "");
      var badge = esHoy ? '<span class="hcard__hoy">Hoy</span>' : "";
      var cuerpo;
      if (h.cerrado) {
        cuerpo = '<p class="hcard__cerrado">Cerrado</p>' +
          (h.nota ? '<p class="hcard__nota">' + h.nota + "</p>" : "");
      } else {
        cuerpo = '<ul class="hcard__turnos">' + h.turnos.map(function (t) {
          return "<li><span>" + etiquetaTurno(t) + "</span><strong>" + t.abre + " – " + t.cierra + "</strong></li>";
        }).join("") + "</ul>";
      }
      return '<article class="' + clases + '"><header class="hcard__head"><h3>' + h.dias + "</h3>" + badge + "</header>" + cuerpo + "</article>";
    }).join("");

    grid.innerHTML = html;
  }

  /* ---------- 3. Estado "Abierto ahora" ---------- */
  function ahoraEnZona() {
    // Devuelve {dia, minutos} en la zona horaria del negocio.
    try {
      var fmt = new Intl.DateTimeFormat("en-US", {
        timeZone: N.zonaHoraria || "America/Mexico_City",
        weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
      });
      var partes = {};
      fmt.formatToParts(new Date()).forEach(function (p) { partes[p.type] = p.value; });
      var dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var hora = parseInt(partes.hour, 10) % 24;
      return { dia: dias[partes.weekday], minutos: hora * 60 + parseInt(partes.minute, 10) };
    } catch (e) {
      var d = new Date();
      return { dia: d.getDay(), minutos: d.getHours() * 60 + d.getMinutes() };
    }
  }

  function diaActualEnZona() { return ahoraEnZona().dia; }

  function aMinutos(hhmm) {
    var p = hhmm.split(":");
    return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
  }

  function formato12(hhmm) {
    var m = aMinutos(hhmm), h = Math.floor(m / 60), min = m % 60;
    var sufijo = h >= 12 ? "p.m." : "a.m.";
    var h12 = h % 12; if (h12 === 0) h12 = 12;
    return h12 + ":" + (min < 10 ? "0" + min : min) + " " + sufijo;
  }

  function actualizarEstado() {
    var el = $("#estado-apertura");
    if (!el || !N.horariosNumericos) return;
    var txt = $(".status-text", el);
    var ahora = ahoraEnZona();
    var turnos = N.horariosNumericos[ahora.dia] || [];

    el.classList.remove("is-open", "is-closed");

    for (var i = 0; i < turnos.length; i++) {
      var abre = aMinutos(turnos[i][0]), cierra = aMinutos(turnos[i][1]);
      if (ahora.minutos >= abre && ahora.minutos < cierra) {
        el.classList.add("is-open");
        txt.textContent = "Abierto ahora · cerramos a las " + formato12(turnos[i][1]);
        return;
      }
    }

    // Cerrado: buscar la próxima apertura
    for (var j = 0; j < turnos.length; j++) {
      if (ahora.minutos < aMinutos(turnos[j][0])) {
        el.classList.add("is-closed");
        txt.textContent = "Cerrado · abrimos hoy a las " + formato12(turnos[j][0]);
        return;
      }
    }
    for (var k = 1; k <= 7; k++) {
      var dia = (ahora.dia + k) % 7;
      var t = N.horariosNumericos[dia];
      if (t && t.length) {
        el.classList.add("is-closed");
        var cuando = k === 1 ? "mañana" : "el " + NOMBRES_DIAS[dia];
        txt.textContent = "Cerrado · abrimos " + cuando + " a las " + formato12(t[0][0]);
        return;
      }
    }
    txt.textContent = "Consulta nuestros horarios";
  }

  /* ---------- 4. Navegación ---------- */
  function initNav() {
    var header = $("#header");
    var toggle = $("#nav-toggle");
    var menu = $("#nav-menu");
    var links = $$(".nav__link");

    function cerrarMenu() {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      document.body.style.overflow = "";
    }

    toggle.addEventListener("click", function () {
      var abierto = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(abierto));
      toggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });

    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) cerrarMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) { cerrarMenu(); toggle.focus(); }
    });

    document.addEventListener("click", function (e) {
      if (menu.classList.contains("is-open") && !e.target.closest(".nav")) cerrarMenu();
    });

    window.addEventListener("hashchange", cerrarMenu);
    window.addEventListener("resize", function () {
      if (window.innerWidth > 880 && menu.classList.contains("is-open")) cerrarMenu();
    });

    // Sombra del header al hacer scroll
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Enlace activo según sección visible
    var secciones = links.map(function (l) { return $(l.getAttribute("href")); }).filter(Boolean);
    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            links.forEach(function (l) {
              l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id);
            });
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
      secciones.forEach(function (s) { obs.observe(s); });
    }
  }

  /* ---------- 5. Animaciones de aparición ---------- */
  function initReveal() {
    var items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { obs.observe(el); });
  }

  /* ---------- Inicio ---------- */
  function init() {
    aplicarDatos();
    renderHorarios();
    actualizarEstado();
    setInterval(actualizarEstado, 60 * 1000);
    initNav();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
