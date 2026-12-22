# Plantillas de correo de las demos

Seis plantillas HTML para pegar en Satia, dos por demo, cada una con la estética de su demo. Se generan con
`python3 tools/build-emails.py`: edita ese archivo y vuelve a correrlo, no edites los `.html` a mano.

Las imágenes (cabeceras y fotos de los agentes) viven en `demos/<demo>/assets/email/` y se cargan desde
`https://jdagents.online/...`, así que se ven en los correos cuando este cambio está publicado.

## Confirmaciones que manda el agente

| Archivo | Lo envía | Asunto sugerido | Variables |
|---|---|---|---|
| `piel-clara-confirmacion-cita.html` | Laura, al confirmar una cita | Tu cita en Piel Clara está confirmada | `nombre`, `servicio`, `especialista`, `fecha`, `hora`, `duracion`, `tarifa`, `indicacion_servicio`, `enlace_chat` |
| `don-hogar-confirmacion-pedido.html` | Camila, al anotar un pedido | Tu pedido en Don Hogar quedó anotado | `nombre`, `numero_pedido`, `producto`, `cantidad`, `detalle_producto`, `estado_producto`, `foto_producto`, `tipo_entrega`, `barrio`, `fecha_entrega`, `enlace_chat` |
| `casa-norte-confirmacion-visita.html` | Mateo, al agendar una visita | Tu visita con Casa Norte quedó agendada | `nombre`, `inmueble`, `foto_inmueble`, `zona`, `fecha`, `hora`, `asesor`, `enlace_chat` |

- En Don Hogar, la fila del producto está marcada con un comentario: repítela por cada producto del pedido.
- `foto_producto` y `foto_inmueble` son direcciones de imagen completas (JPG o PNG), por ejemplo
  `https://jdagents.online/demos/casa-norte/assets/email/inmueble.jpg`.
- `enlace_chat` es la página de la demo, por ejemplo `https://jdagents.online/demos/piel-clara/`.
- `tarifa` va en dólares, como en la página: `US$ 80`.

## Gracias por probar la demo (los manda JD Agents)

| Archivo | Cuándo | Asunto sugerido | Variables |
|---|---|---|---|
| `piel-clara-gracias.html` | Después de completar la demo de Laura | Gracias por probar a Laura | `nombre`, `enlace_baja` |
| `don-hogar-gracias.html` | Después de completar la demo de Camila | Gracias por probar a Camila | `nombre`, `enlace_baja` |
| `casa-norte-gracias.html` | Después de completar la demo de Mateo | Gracias por probar a Mateo | `nombre`, `enlace_baja` |

- Son correos comerciales: `enlace_baja` es obligatorio (el enlace para no recibir más correos).
- El correo de contacto es el de ejemplo del sitio (`hola@jdagents.online`). Cámbialo en `JD_MAIL`
  dentro de `tools/build-emails.py` cuando tengas el real.

## Si tu plataforma usa otra forma de variables

Las variables van como `{{nombre}}`. Si Satia usa otra sintaxis, reemplázala con buscar y reemplazar.
