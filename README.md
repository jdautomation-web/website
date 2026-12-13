# JD Automation — sitio

Sitio estático de [JD Automation](https://jdautomation-web.github.io/website/) (Bogotá). Agentes de IA y automatizaciones para pymes, construidos sobre [Satia](https://satia.so).

Texto en español en la sección nueva. La home sigue siendo bilingüe ES/EN mientras se unifica.

Sin paso de build. Rutas relativas para GitHub Pages bajo `/website/`.

## Cómo verlo en local

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Abre `http://127.0.0.1:8080/` y `http://127.0.0.1:8080/automatizaciones/`.

## Estructura

```
index.html                 # Home
automatizaciones/          # Sección Automatizaciones y demos
demos/piel-clara/
demos/don-hogar/
demos/casa-norte/
css/fonts.css              # Fuentes autoalojadas (woff2)
css/home.css
css/showcase.css
js/plans.data.js           # Planes (sin precios) — edita aquí el alcance
js/demos.config.js         # URLs de embed Satia — único archivo de demos
js/access.js               # Flag de acceso a demos (desactivado)
js/demo-page.js
js/motion.js               # Scroll reveal, tilt, magnetismo, spotlight
assets/fonts/
```

## Planes (sin precios)

Los precios son de uso interno (Notion) y **no van en la web ni en el chat**. En `js/plans.data.js` están nombres, alcance y CTAs.

- **Entrada: Recepción por WhatsApp** e **Inicia**: alcance alineado con la oferta de arranque.
- **Crece** y **Escala**: alcance general; aún no confirmados (`status: "unconfirmed"`).
- CTA: «Agenda una llamada / Cotiza» → `#cotizar`.
- El descuento anual existe; el porcentaje no se publica.

## Demos

Tres demos en vivo (negocios de demostración, no clientes publicados):

| Demo | Agente | Página |
| --- | --- | --- |
| Piel Clara (consultorio) | Laura | `/demos/piel-clara/` |
| Don Hogar (tienda de hogar) | Camila | `/demos/don-hogar/` |
| Casa Norte (inmobiliaria) | Mateo | `/demos/casa-norte/` |

Las URLs de iframe se editan **solo** en `js/demos.config.js`. Si `chatEmbedUrl` está vacío, la página muestra un estado de carga; no monta un iframe roto. Camila y Mateo no tienen mensaje de bienvenida: el texto introductorio y las preguntas de prueba viven en el mismo archivo (`intro`, `tryPrompts`).

Piel Clara reutiliza el enfoque del sitio estático en Origin `jorge-naranjo/piel-clara` (rama `cursor/piel-clara-site-8db0`): chat embebido, disponibilidad pública y `postMessage` `piel_clara_horario` con `event.origin` restringido a `https://satia.so` y `https://www.satia.so`. El enlace «Acceso consultorio» abre Satia en pestaña nueva (login); **no se embebe** porque hay datos de pacientes.

Camila y Mateo: pega sus URLs de embed en el mismo config cuando las tengas.

### Acceso a demos (preparado, no simulado)

Hoy el acceso es abierto. `js/access.js` tiene `enabled: false`.

**No** implementes un código “secreto” en el cliente: en un sitio estático cualquiera lo lee.

Cuando quieras pedir un código de un solo uso por correo:

1. Genera códigos en servidor (hash, no texto plano), con expiración y límite de intentos.
2. Expón una función serverless, Supabase Edge Function o un webhook de automatización de Satia que:
   - valide el código,
   - lo marque como consumido,
   - emita una cookie / token de sesión de corta duración (`HttpOnly`, `Secure`, `SameSite`).
3. Pon `JD_DEMO_ACCESS.enabled = true` y `sessionEndpoint` a esa URL.
4. `demo-page.js` entonces muestra la pantalla de espera y **no** compara códigos en el navegador.

Límite: los iframes `satia.so/shared/view/...` siguen siendo URLs públicas. Un código en esta web no cierra esos enlaces. Para cerrarlos de verdad hay que restringir las vistas compartidas en Satia (orígenes permitidos, caducidad o login).

## Seguridad

- **CSP** por meta tag: `script-src` y `style-src` `'self'` (sin inline); `frame-src` solo `https://satia.so` y `https://www.satia.so`; `object-src 'none'`; `base-uri` y `form-action` `'self'`.
- **Referrer-policy** `strict-origin-when-cross-origin`. Iframes con `referrerpolicy="no-referrer"`.
- Iframes con `sandbox` (scripts, same-origin, forms, popups) y `allow="clipboard-write"`. Si Satia deja de pintar el chat, prueba a quitar `allow-same-origin` o el `sandbox` entero y anótalo: a veces el embed exige storage.
- Enlaces externos: `rel="noopener noreferrer"` y `target="_blank"`.
- Sin `innerHTML` con datos de `postMessage`. Solo `textContent` / `createElement`.
- Fuentes autoalojadas; sin CDN.
- Sin secretos, tokens, correos personales ni datos de pacientes en el repo.
- `postMessage`: se ignora cualquier origen que no sea exactamente `https://satia.so` o `https://www.satia.so`.
- Si el iframe no carga: CSP, sandbox, o `allowed_origins` en Satia (hay que incluir `https://jdautomation-web.github.io`).

La CSP en meta es más débil que un header HTTP. En GitHub Pages no controlamos headers; si más adelante hay un proxy (Cloudflare), mueve la CSP allí.

## Motion

Vanilla JS/CSS. Respeta `prefers-reduced-motion`. Tilt, magnetismo, spotlight y cursor extra solo con `hover: hover` y `pointer: fine` (no en táctil). El cursor nativo se mantiene.

## Iterar

1. Alcance de un plan → `js/plans.data.js`.
2. URL de un chat → `js/demos.config.js`.
3. Activar gate de demos → servidor primero, luego `js/access.js`.
4. Visual → `css/showcase.css` y `js/motion.js`.
