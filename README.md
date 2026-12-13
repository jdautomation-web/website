# JD Automation — sitio

Sitio estático de [JD Automation](https://jdautomation-web.github.io/website/) (Bogotá). Agentes de IA y automatizaciones para pymes, construidos sobre [Satia](https://satia.so).

Texto en español en Automatizaciones y demos. La home sigue siendo bilingüe ES/EN mientras se unifica.

Sin paso de build. Rutas relativas para GitHub Pages bajo `/website/`.

## Cómo verlo en local

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Abre `http://127.0.0.1:8080/`, `http://127.0.0.1:8080/automatizaciones/` y las tres demos.

## Estructura

```
index.html                 # Home JD Automation
automatizaciones/          # «El hilo» — relato editorial + vitrina + planes
demos/piel-clara/          # Sitio completo del consultorio (Origin, adaptado)
demos/don-hogar/           # Tienda de barrio (marca propia)
demos/casa-norte/          # Inmobiliaria (marca propia)
css/fonts.css              # Fuentes autoalojadas (woff2)
css/home.css
css/hilo.css               # Dirección de arte de Automatizaciones
js/plans.data.js           # Planes (sin precios)
js/demos.config.js         # URLs de embed Satia — único archivo de chats
js/satia-embed.js          # Iframes: origen, sandbox, allow
js/access.js               # Flag de acceso a demos (desactivado)
js/hilo.js                 # Pliego de planes + cursor-hilo
assets/fonts/
```

## Dirección de arte: El hilo

La sección `/automatizaciones/` no es un listado SaaS. El concepto es **el hilo de un mensaje**: un WhatsApp que, al tirar, se convierte en cita, pedido o visita.

- Relato editorial en cuatro tiempos (entra → entiende → escribe → sigue).
- Cursor que deja un hilo de tinta (solo `hover: hover` + `pointer: fine`; se apaga con `prefers-reduced-motion`). Al pasar por cada cartel, el hilo toma el color de esa marca.
- Vitrina de tres carteles: cada uno anticipa la piel de su sitio (sage de Piel Clara, arcilla de Don Hogar, bronce de Casa Norte).
- Planes como pliego tipográfico, no tarjetas. Sin precios.

Cada demo es un sitio de marca, no una plantilla JD:

| Demo | Agente | Piel |
| --- | --- | --- |
| Piel Clara | Laura | Fraunces + Jakarta, sage/blush, gota ilustrada. Port del sitio Origin `jorge-naranjo/piel-clara` (`cursor/piel-clara-site-8db0`), con CSP, rutas bajo `/website/demos/piel-clara/` y una cinta «Demo de JD Automation · volver». |
| Don Hogar | Camila | Newsreader + Figtree, arcilla y madera. Tienda de barrio en Chapinero: catálogo, envíos, mostrador y bodega. |
| Casa Norte | Mateo | Cormorant + Outfit, carbón y bronce. Inmobiliaria de venta y arriendo: alzados, inmuebles, zonas, visitas. |

Las tres llevan chat flotante. Las URLs viven **solo** en `js/demos.config.js`.

Piel Clara: disponibilidad pública embebida y `postMessage` `piel_clara_horario` con origen `https://satia.so` / `https://www.satia.so`. «Acceso consultorio» abre Satia en pestaña nueva; **no se embebe** (datos de pacientes). El mapa de Google no va en iframe (la CSP no lo permite): hay ilustración y enlace.

Camila y Mateo no tienen bienvenida: `intro` y `tryPrompts` salen del mismo config y se pintan en el panel.

Marcas ficticias. Sin datos reales de clientes. Las tarifas de Piel Clara son las del consultorio de demostración Origin, no precios de JD Automation.

## Planes (sin precios)

Los precios de JD Automation son internos (Notion) y **no van en la web ni en el chat**. En `js/plans.data.js`: nombres, alcance y CTAs.

- **Entrada** e **Inicia**: alcance alineado con la oferta de arranque.
- **Crece** y **Escala**: alcance general; aún no confirmados (`status: "unconfirmed"`).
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

Vanilla. Respeta `prefers-reduced-motion`. El cursor-hilo y los hovers 3D solo con puntero fino.

## Iterar

1. Alcance de un plan → `js/plans.data.js`.
2. URL de un chat → `js/demos.config.js`.
3. Gate de demos → servidor primero, luego `js/access.js`.
4. Relato / vitrina → `css/hilo.css` y `js/hilo.js`.
5. Piel de una demo → CSS/HTML de esa carpeta, no una plantilla compartida.
