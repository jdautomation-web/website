# JD Agents — sitio

Sitio estático de [JD Agents](https://jdautomation-web.github.io/website/) (Bogotá). Agentes de IA y automatizaciones para pymes, construidos sobre [Satia](https://satia.so).

Todo el sitio está en español. Todas las páginas de JD Agents comparten un solo diseño, con modo oscuro (por defecto) y modo claro.

Sin paso de build para publicar. Rutas relativas para GitHub Pages bajo `/website/`.

**Caché:** GitHub Pages deja que el navegador guarde CSS y JS unos 10 minutos. Las páginas los piden con `?v=AAAAMMDD`; cuando cambies un `.css` o `.js`, sube esa versión en todas las páginas (búsqueda y reemplazo de `?v=`) para que nadie vea estilos viejos con el HTML nuevo.

## Cómo verlo en local

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Abre `http://127.0.0.1:8080/`, las subpáginas y las tres demos.

## Estructura

```
index.html                 # Home JD Agents (modo oscuro/claro, fondo vivo)
soluciones/ casos/ demos/  # Subpáginas con el mismo diseño (el menú lleva a páginas completas)
automatizaciones/ planes/  # Las genera tools/build-pages.py a partir de index.html
nosotros/
tools/build-pages.py       # Regenera las subpáginas: python3 tools/build-pages.py
tools/partials/equipo.html # Tarjetas del equipo (Nosotros)
demos/piel-clara/          # Sitio completo del consultorio (Origin, adaptado)
demos/don-hogar/           # Tienda de barrio (marca propia)
demos/casa-norte/          # Inmobiliaria (marca propia)
css/colors.css             # COLORES DE MARCA: el único lugar donde se definen
css/fonts.css              # Fuentes autoalojadas (woff2)
css/home.css               # Diseño de todas las páginas: tonos de cada modo, efectos y parallax
css/jd-ribbon.css          # Franja «Demo de JD Agents» arriba de cada demo
js/plans.data.js           # Planes (sin precios) — también los pinta la home
js/theme-init.js           # Aplica el modo guardado antes de pintar
js/ribbons.js              # Fondo vivo en WebGL (hero, proceso y cierre)
js/home.js                 # Home: navbar flotante, modo, pestañas, chat en vivo del hero, demos y planes
js/agent.config.js         # URL del agente real de Satia para el cierre
js/agent.js                # Agente del cierre: embebe Satia o corre el guiado
assets/hero/               # Imágenes fijas del fondo (sin WebGL o con movimiento reducido)
assets/cards/              # Portadas de las demos
js/demos.config.js         # URLs de embed Satia — único archivo de chats
js/satia-embed.js          # Iframes: origen, sandbox, allow
js/access.js               # Flag de acceso a demos (desactivado)
assets/brand/              # Marca sage, logo con nombre, avatar de LinkedIn y favicon
assets/fonts/
```

## Colores

Todos los colores de JD Agents salen de `css/colors.css`:

| Variable | Color | Uso |
| --- | --- | --- |
| `--c-ink` | Deep Forest Black `#0E1613` | Fondo en oscuro, texto en claro |
| `--c-charcoal` | Forest Charcoal `#1B2A24` | Superficies en oscuro |
| `--c-sage` | Muted Sage `#52796F` | Acento profundo |
| `--c-mint` | Sage Mint `#84A98C` | Acento principal y botones |
| `--c-mist` | Mist White `#F1F5F2` | Fondo en claro, texto en oscuro |
| `--c-glint` | `#C9F0D4` | Brillo de bordes vivos y destellos |
| `--c-warm`, `--c-warm-strong`, `--c-alert` | ámbar y rojo tierra | Estados «vence hoy» y «vencida» |
| `--c-fx-1` a `--c-fx-3` | durazno, azul, rosa | Tintes del fondo animado del inicio en modo claro |

Cambia un valor ahí y cambia todo: los tonos de cada modo en `css/home.css` se calculan a partir de esas variables (con `color-mix`), el fondo animado de `js/ribbons.js` las lee al cargar y al cambiar de modo, la barra del navegador toma el fondo del modo activo y la franja de las demos usa los mismos colores. No escribas colores sueltos en `home.css`: usa una variable o un `color-mix` sobre ellas. Las imágenes (logo, portadas de demos, fondos fijos de `assets/hero/`) no cambian solas.

## Dirección de arte

Space Grotesk para titulares e Inter para texto. Colores en `css/colors.css` (ver arriba).

- **Dos modos con las mismas piezas.** `data-theme` en `<html>`; los tonos de cada modo viven en `css/home.css` y salen de `css/colors.css`. El botón del menú cambia el modo y lo recuerda (`localStorage`, clave `jd-theme`).
- **Fondo vivo.** Cintas de vidrio, hilos y partículas que reaccionan al cursor, dibujadas en WebGL (`js/ribbons.js`) a resolución reducida y máximo 40 cuadros por segundo. Cada lienzo se detiene fuera de pantalla o con la pestaña oculta. Sin WebGL o con `prefers-reduced-motion`, se ve la imagen fija de `assets/hero/`.
- **Sin cortes en bloque.** Las secciones se funden con degradados. Entre ellas hay elementos vivos distintos: manchas de luz que derivan, una rejilla de puntos que se enciende alrededor del cursor y un hilo punteado que cruza el borde.
- **Borde vivo.** Las tarjetas iluminan solo la zona del borde por donde pasa el cursor (`.glow` dentro de `.glow-group`).
- **Parallax de scroll nativo.** `animation-timeline: view()` en CSS, sin JavaScript; donde el navegador no lo soporta, las secciones solo entran con una animación simple.
- **Navbar.** A ras arriba; al hacer scroll se separa y flota como píldora, igual que el portafolio.
- **Subpáginas.** Soluciones, Casos de uso, Demos, Automatizaciones, Planes y Nosotros son páginas propias. `tools/build-pages.py` las genera con el mismo marcado de la home (cabecera, menú, agente y pie compartidos): si cambias algo compartido en `index.html`, vuelve a correrlo. También copia el color de la barra del navegador en celular (`theme-color`) desde `--c-ink` de `css/colors.css`, así que después de cambiar la paleta basta con correrlo.
- **Pestañas de soluciones.** Agentes, Automatizaciones, Reportes y Procesos cambian las tarjetas de vidrio sin mover la página. Cada tarjeta trae una ilustración de su contexto hecha en HTML (sigue el modo claro/oscuro) y deja ver desenfocadas las cintas vivas que pasan detrás. Al pasar el cursor (o tocar en celular) se ve el texto completo.
- **Casos de uso.** La sección de servicios queda fija y la de casos sube por encima como una tarjeta, con una banda viva en forma de lente en su borde.
- **Agente del cierre.** Reemplaza el formulario. Con `chatEmbedUrl` en `js/agent.config.js` embebe el agente de Satia en la misma tarjeta (sandbox y origen de las demos). Si la URL queda vacía, corre un agente guiado local que recomienda un plan con `js/plans.data.js` y no envía nada.
- **Ventana del hero.** El chat se escribe en vivo y cada paso del flujo se enciende a su ritmo: orden, información procesada, cobro, factura creada en el sistema de facturación del cliente, entrega y reporte.

## Automatizaciones

`/automatizaciones/` usa el mismo diseño que el resto: cómo corre un mensaje hasta el trabajo hecho (entra → entiende → ejecuta → sigue), las tarjetas de automatizaciones, las tres demos y los planes.

## Demos

Cada demo es un sitio de marca, no una plantilla JD:

| Demo | Agente | Piel |
| --- | --- | --- |
| Piel Clara | Laura | Fraunces + Jakarta, sage/blush, gota ilustrada. Port del sitio Origin `jorge-naranjo/piel-clara` (`cursor/piel-clara-site-8db0`), con CSP, rutas bajo `/website/demos/piel-clara/` y la franja «Demo de JD Agents · volver a las demos» (`css/jd-ribbon.css`). |
| Don Hogar | Camila | Newsreader + Figtree, arcilla y madera. Tienda de barrio en Chapinero: catálogo, envíos, mostrador y bodega. |
| Casa Norte | Mateo | Cormorant + Outfit, carbón y bronce. Inmobiliaria de venta y arriendo: alzados, inmuebles, zonas, visitas. |

Las tres llevan chat flotante y, en «Lo que hizo el agente», el panel en vivo de Satia (un iframe por demo, con las pestañas internas de Calendario/Pedidos y Clientes). Las URLs viven **solo** en `js/demos.config.js` (`views.panel` y `views.clientes`).

Piel Clara: disponibilidad pública embebida y `postMessage` `piel_clara_horario` con origen `https://satia.so` / `https://www.satia.so`. El mapa de Google no va en iframe (la CSP no lo permite): hay ilustración y enlace.

Camila y Mateo no tienen bienvenida: `intro` y `tryPrompts` salen del mismo config y se pintan en el panel.

Marcas ficticias. Sin datos reales de clientes. Las tarifas de Piel Clara son las del consultorio de demostración Origin, no precios de JD Agents.

## Planes (sin precios)

Los precios de JD Agents son internos (Notion) y **no van en la web ni en el chat**. En `js/plans.data.js`: nombres, alcance y CTAs.

- **Entrada** e **Inicia**: alcance alineado con la oferta de arranque.
- **Crece** y **Escala**: alcance confirmado por Diana el 16 dic 2026.
- CTA → `#cotizar`.
- El descuento anual existe; el porcentaje no se publica.

## Acceso a demos (preparado, no simulado)

Hoy el acceso es abierto. `js/access.js` tiene `enabled: false`.

**No** implementes un código “secreto” en el cliente.

Cuando exista backend: códigos de un solo uso en servidor, endpoint que los consume y emite cookie de sesión, luego `enabled: true`. Las demos solo preguntan si hay sesión. Los iframes `satia.so/shared/view/...` siguen siendo URLs públicas hasta que Satia las restrinja.

## Seguridad

- **CSP** por meta: `script-src` y `style-src` `'self'` (sin estilos inline en HTML); `frame-src` solo `https://satia.so` y `https://www.satia.so`; `object-src 'none'`.
- **Referrer-policy** `strict-origin-when-cross-origin`. Iframes con `referrerpolicy="no-referrer"`.
- Iframes con `sandbox` (scripts, same-origin, forms, popups) y `allow="clipboard-write"`.
- Enlaces externos: `rel="noopener noreferrer"` y `target="_blank"`.
- Sin `innerHTML` con datos de `postMessage`. Fuentes autoalojadas; sin CDN.
- Sin secretos, tokens ni datos de pacientes.

## Motion

Vanilla. Respeta `prefers-reduced-motion`. Los hovers y el borde vivo siguen el cursor con puntero fino; en pantallas táctiles el borde da la vuelta solo.

## Iterar

1. Colores → `css/colors.css`.
2. Alcance de un plan → `js/plans.data.js` (se refleja en la home, Planes y Automatizaciones).
3. URL de un chat → `js/demos.config.js` (demos) o `js/agent.config.js` (cierre de la home).
4. Gate de demos → servidor primero, luego `js/access.js`.
5. Texto o secciones de una subpágina → `tools/build-pages.py`, y luego correrlo.
6. Piel de una demo → CSS/HTML de esa carpeta, no una plantilla compartida.

## Versión en inglés (/en/)

`python3 tools/build-pages.py` genera el español y al final `/en/` (necesita node y `pip install beautifulsoup4`). No edites `en/` a mano.

- Traducciones: `tools/i18n/en.json`. Si cambias un texto en español, agrega su traducción; si falta alguna, el generador se detiene y la lista. Los precios se copian solos.
- Direcciones en inglés: `tools/i18n/routes.py`. Textos que escribe el JavaScript: `js/i18n.en.js`.
- Demos: se editan en `demos/<nombre>/`, y después se corre el generador.
- Satia en inglés: las páginas de `/en/` abren las mismas vistas con `&lang=en`. Cada vista carga `<script src="https://jdagents.online/js/satia-i18n.js"></script>` antes de su código; ahí están todas las traducciones de chats, paneles y calendario.
