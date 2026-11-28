# Café con Pan Nanchital — Sitio web oficial

Sitio informativo de **Café con Pan Nanchital** (Emiliano Zapata #6, Nanchital, Veracruz).
Hecho con HTML5, CSS3 y JavaScript puro. Sin frameworks, sin servidor, sin dependencias de pago.
Pensado para publicarse gratis en **Cloudflare Pages**.

---

## 1. Estructura del proyecto

```
cafe-con-pan-nanchital/
├── index.html                 Página principal (todas las secciones)
├── config/
│   └── negocio.js             ★ DATOS EDITABLES DEL NEGOCIO (horarios, teléfono, dirección…)
├── assets/
│   ├── css/styles.css         Estilos (identidad rosa pastel / crema)
│   ├── js/main.js             Lógica: menú, WhatsApp, horarios, mapa, "Abierto ahora"
│   ├── img/                   logo.png (logotipo oficial), ilustraciones SVG, og-image.png para redes
│   └── icons/                 Iconos SVG (sprite.svg), favicon y icono para iPhone generados del logo
├── site.webmanifest           Nombre e iconos al "agregar a pantalla de inicio"
├── robots.txt / sitemap.xml   SEO
├── _headers                   Cabeceras de seguridad y caché para Cloudflare Pages
├── .gitignore
└── README.md                  Este archivo
```

---

## 2. Cómo editar la información del negocio

**Solo necesitas editar `config/negocio.js`.** Ahí están centralizados:

| Qué quieres cambiar | Campo en `config/negocio.js` |
|---|---|
| Teléfono que se muestra | `telefono` |
| Número de WhatsApp (formato 52 + 10 dígitos) | `whatsapp` |
| Mensaje precargado de WhatsApp | `whatsappMensaje` |
| Frase principal | `eslogan` |
| Dirección y referencia | `direccion.calle`, `direccion.ciudad`, `direccion.referencia` |
| Búsqueda que usa el mapa | `direccion.consultaMaps` |
| Enlace exacto de Google Maps (opcional) | `direccion.enlaceMapsExacto` |
| Horarios (tarjetas) | `horarios` |
| Horarios para "Abierto ahora" | `horariosNumericos` (formato 24 h) |
| Texto de "Nosotros" | `nosotros.titulo`, `nosotros.texto` |
| Facebook / Instagram | `redes.facebook`, `redes.instagram` (si quedan vacíos no se muestran) |

Después de guardar, recarga la página. Si publicaste con Git, haz `git push`; si subiste archivos a mano, vuelve a subir la carpeta.

> **Nota sobre horarios:** si cambias `horarios` (las tarjetas), cambia también `horariosNumericos`
> para que el indicador "Abierto ahora / Cerrado" del inicio coincida. Los días van de 0 (domingo) a 6 (sábado).

### Datos que están fijos en `index.html` (SEO)

Para que Google lea la información aunque JavaScript no cargue, estos datos también aparecen escritos en `index.html`:
título, descripción, datos estructurados (bloque `application/ld+json`), horarios de respaldo y enlaces de WhatsApp.
Si cambias teléfono, dirección u horarios en `config/negocio.js`, actualiza también esas líneas en `index.html`
(busca el valor anterior con Ctrl+F). El sitio funciona aunque no lo hagas, pero el SEO quedará desactualizado.

---

## 3. Ver el sitio en tu computadora

No necesita instalación. Dos opciones:

**Opción A (simple):** doble clic en `index.html`.
> El mapa y las tipografías de Google requieren internet; el resto funciona sin conexión.

**Opción B (recomendada, igual que en producción):** con Python instalado, en la carpeta del proyecto:

```powershell
python -m http.server 8787
```

y abre <http://localhost:8787>.

---

## 4. Publicar gratis en Cloudflare Pages

### Opción 1 — Carga directa de archivos (la más sencilla)

1. Entra a <https://dash.cloudflare.com> y crea una cuenta gratuita si no tienes.
2. Menú lateral: **Workers & Pages → Create → Pages → Upload assets**.
3. Nombre del proyecto: `cafe-con-pan-nanchital`
   (si no está disponible, prueba `cafeconpan-nanchital` o `cafe-con-pan-mx`).
4. Arrastra **toda la carpeta del proyecto** (o un .zip con su contenido) y pulsa **Deploy site**.
5. En 1 minuto tendrás la página en `https://cafe-con-pan-nanchital.pages.dev`.

Para actualizar: **Workers & Pages → tu proyecto → Create new deployment** y vuelve a subir la carpeta.

### Opción 2 — Con GitHub (actualizaciones automáticas al hacer push)

1. Crea un repositorio en <https://github.com/new> (por ejemplo `cafe-con-pan-nanchital`).
2. En la carpeta del proyecto:

```powershell
git init
```
```powershell
git add .
```
```powershell
git commit -m "Sitio oficial Café con Pan Nanchital"
```
```powershell
git branch -M main
```
```powershell
git remote add origin https://github.com/TU-USUARIO/cafe-con-pan-nanchital.git
```
```powershell
git push -u origin main
```

3. En Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** → elige el repositorio.
4. Configuración de build:
   - **Framework preset:** None
   - **Build command:** *(vacío)*
   - **Build output directory:** `/`
5. **Save and Deploy**. Cada `git push` a `main` publicará automáticamente.

### Dominio propio (opcional, más adelante)

Si algún día compras un dominio (por ejemplo `cafeconpannanchital.com`), en el proyecto de Pages ve a
**Custom domains → Set up a custom domain**. No es necesario para que el sitio funcione.

---

## 5. Pendientes de verificar / recursos por proporcionar

| # | Pendiente | Qué hacer |
|---|---|---|
| 1 | **Logotipo en mayor resolución** | Ya está integrado el logo oficial (`assets/img/logo.png`, 474×474 px). Si tienes una versión más grande o en SVG / PNG con fondo transparente, sustituye ese archivo con el mismo nombre y se actualizará en todo el sitio. |
| 2 | **Pin exacto en Google Maps** | El mapa busca "Emiliano Zapata 6, Nanchital, Veracruz". Google lo resolvió en la colonia Gustavo Díaz Ordaz, C.P. 96360: **confírmalo en el lugar**. Si no es correcto, abre Google Maps en tu celular estando en la cafetería, pulsa **Compartir → Copiar enlace** y pégalo en `direccion.enlaceMapsExacto`. |
| 3 | **Fotografías reales** | Las ilustraciones son provisionales. Cuando tengas fotos del local, del café y del pan, sustituye `assets/img/ilustracion-cafe.svg` e `ilustracion-pan.svg` (ideal: JPG/WebP de 1200 px de ancho, menos de 300 KB). |
| 4 | **Imagen para redes sociales** | `assets/img/og-image.png` (1200×630) se generó con el logo sobre fondo blush. Si prefieres una foto del local, sustituye ese archivo con el mismo nombre y tamaño. |
| 5 | **Número de WhatsApp** | Probar en un celular real que `https://wa.me/529213864350` abre el chat correcto con el mensaje precargado. |
| 6 | **Redes sociales** | Si el negocio tiene Facebook o Instagram, agrega las URLs en `config/negocio.js → redes`. |
| 7 | **Nombre del proyecto en Cloudflare** | Verificar que `cafe-con-pan-nanchital` esté disponible al crear el proyecto. |
| 8 | **Perfil de Google Business** | No es parte del sitio, pero registrar la cafetería en <https://business.google.com> hará que aparezca en Maps con el enlace a esta página. |

---

## 6. Expansión futura (arquitectura preparada)

La estructura permite agregar sin rehacer el sitio:

- **Menú digital con fotos y precios:** crear `config/menu.js` con la lista de productos y una sección `#menu` que la lea, igual que hoy se leen los horarios.
- **Promociones:** `config/promociones.js` + tarjeta destacada en el inicio.
- **Pedidos por WhatsApp:** usar la misma función `enlaceWhatsApp()` de `main.js` con un mensaje armado a partir del carrito.
- **Agente de IA / atención 24 h:** se integraría como un widget en `index.html` conectado a un servicio externo (requiere definir proveedor y costos; no incluido por ahora).
- **Administración de productos y precios:** cuando se necesite, Cloudflare ofrece Workers y D1 (base de datos) con plan gratuito.

---

## 7. Compatibilidad y rendimiento

- Probado en escritorio y móvil (375 px). Diseño responsive con 3 puntos de corte (1024 / 880 / 560 px).
- Paleta tomada del logotipo: fondo blush `#F5EBEA`, rosa empolvado `#B9736F`, dorado `#C9A24F` y café `#5C3A2E` (definida en las variables al inicio de `styles.css`).
- Sin librerías externas: solo tipografías de Google Fonts (Cormorant Garamond, Great Vibes, Nunito Sans) y el mapa de Google (ambos gratuitos).
- Respeta `prefers-reduced-motion` (desactiva animaciones para quien lo configura).
- Navegación accesible por teclado, textos alternativos, contraste adecuado y etiquetas ARIA en el menú móvil.
- Datos estructurados `CafeOrCoffeeShop` para que Google muestre horarios y dirección en resultados.
