/* =====================================================================
   CONFIGURACIÓN DEL NEGOCIO — Café con Pan Nanchital
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para cambiar los datos
   del negocio: teléfono, horarios, dirección, redes, frases, etc.
   El resto del sitio lee estos valores automáticamente.
   ===================================================================== */

window.NEGOCIO = {
  nombre: "Café con Pan",
  nombreCompleto: "Café con Pan Nanchital",
  eslogan: "Un buen café siempre merece una buena compañía",
  descripcion:
    "Cafetería en Nanchital, Veracruz. Café, pan y un espacio cálido para compartir momentos. Junto al campo de béisbol Francisco R. Gómez.",

  // ---------- Contacto ----------
  telefono: "9213864350",            // Como se muestra al cliente
  whatsapp: "529213864350",          // Formato internacional sin "+"
  whatsappMensaje: "Hola, Café con Pan. Me gustaría recibir información, por favor.",

  // ---------- Ubicación ----------
  direccion: {
    calle: "Emiliano Zapata #6",
    ciudad: "Nanchital",
    estado: "Veracruz",
    pais: "México",
    referencia: "Junto a la barda del campo de béisbol Francisco R. Gómez",
    // Texto que se envía a Google Maps para buscar la ubicación.
    // PENDIENTE: confirmar el pin exacto en Google Maps y, si se desea,
    // sustituir por el enlace "Compartir" del negocio (ver README).
    consultaMaps: "Emiliano Zapata 6, Nanchital, Veracruz, México",
    // Si tienes el enlace exacto de Google Maps de tu negocio, pégalo aquí
    // (por ejemplo: "https://maps.app.goo.gl/xxxxx"). Si está vacío, se usa la búsqueda.
    enlaceMapsExacto: "",
  },

  // ---------- Horarios ----------
  // Cada tarjeta muestra uno o varios turnos. "cerrado: true" muestra la tarjeta como cerrado.
  horarios: [
    {
      dias: "Martes a Viernes",
      diasCorto: "Mar – Vie",
      turnos: [
        { abre: "6:00 a.m.", cierra: "11:00 a.m." },
        { abre: "5:00 p.m.", cierra: "10:00 p.m." },
      ],
    },
    {
      dias: "Sábado",
      diasCorto: "Sáb",
      turnos: [{ abre: "5:00 p.m.", cierra: "10:00 p.m." }],
    },
    {
      dias: "Domingo",
      diasCorto: "Dom",
      turnos: [
        { abre: "6:00 a.m.", cierra: "11:00 a.m." },
        { abre: "5:00 p.m.", cierra: "10:00 p.m." },
      ],
    },
    {
      dias: "Lunes",
      diasCorto: "Lun",
      cerrado: true,
    },
  ],

  // Horarios en formato numérico (24 h) para calcular "Abierto ahora".
  // Día: 0 = Domingo, 1 = Lunes, ... 6 = Sábado. Horas en formato "HH:MM".
  horariosNumericos: {
    0: [["06:00", "11:00"], ["17:00", "22:00"]],
    1: [],
    2: [["06:00", "11:00"], ["17:00", "22:00"]],
    3: [["06:00", "11:00"], ["17:00", "22:00"]],
    4: [["06:00", "11:00"], ["17:00", "22:00"]],
    5: [["06:00", "11:00"], ["17:00", "22:00"]],
    6: [["17:00", "22:00"]],
  },
  zonaHoraria: "America/Mexico_City",

  // ---------- Textos de secciones ----------
  nosotros: {
    titulo: "Un lugar para hacer una pausa",
    texto:
      "En Café con Pan nos gusta acompañar tus mañanas y tus tardes con algo rico. Somos un espacio para disfrutar un buen café, compartir momentos y hacer una pausa durante el día. Será un gusto recibirte.",
  },

  // ---------- Redes sociales (deja vacío "" para ocultar) ----------
  redes: {
    facebook: "",
    instagram: "",
  },

  // ---------- Sitio ----------
  sitio: {
    url: "https://cafe-con-pan-nanchital.pages.dev",
    anioInicio: 2026,
  },
};
