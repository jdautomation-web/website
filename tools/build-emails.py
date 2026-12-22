# Genera las plantillas de correo de las demos en emails/ (HTML listo para pegar en Satia).
# Por demo hay dos: la confirmación que manda el agente (cita, pedido o visita) y el «gracias por
# probar la demo» que manda JD Agents. Cada una con la estética de su demo.
# Uso, desde la raíz del repo:  python3 tools/build-emails.py
#
# Reglas de correo: tablas, estilos en línea, 600 px de ancho, sin fuentes web (cada demo cae a una
# serif o sans del sistema parecida), imágenes JPG/PNG alojadas en jdagents.online, botones hechos
# con tablas para que se vean en Outlook. Las variables van como {{variable}}; ver emails/README.md.
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'emails')
SITE = 'https://jdagents.online'
JD_MAIL = 'hola@jdagents.online'  # de ejemplo, igual que en el pie del sitio

SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif"
SERIF = "Georgia, 'Times New Roman', serif"

THEMES = {
    'piel-clara': dict(
        name='Piel Clara', agent='Laura', role='asistente de agenda', page='#eef3ef', card='#ffffff', ink='#1b2724',
        body='#3f4b46', muted='#56625d', accent='#2f5d50', accent_ink='#ffffff', soft='#e4ece8', line='#d3ded8',
        word='#9fb8ad', head=SERIF, kicker='Dermatología clínica y estética · Bogotá', foot_bg='#e4ece8', foot_ink='#2f5d50',
        img=f'{SITE}/demos/piel-clara/assets/email/cabecera.jpg', img_alt='Frascos de cuidado de la piel, toalla verde y hojas de eucalipto',
        av=f'{SITE}/demos/piel-clara/assets/email/laura.png', demo_url=f'{SITE}/demos/piel-clara/', radius='22px', btn_radius='999px'),
    'don-hogar': dict(
        name='Don Hogar', agent='Camila', role='mostrador y pedidos', page='#f6ede3', card='#fff8f0', ink='#3a2418',
        body='#5a4030', muted='#7a5a44', accent='#c45c26', accent_ink='#fff8f0', soft='#f6e2d2', line='#e4d2bf',
        word='#fff3e4', head=SERIF, kicker='Chapinero · Bogotá', foot_bg='#3a2418', foot_ink='#f3c9a6',
        img=f'{SITE}/demos/don-hogar/assets/email/cabecera.jpg', img_alt='Mostrador de madera con ollas, jarras y toallas en estantes',
        av=f'{SITE}/demos/don-hogar/assets/email/camila.png', demo_url=f'{SITE}/demos/don-hogar/', radius='20px', btn_radius='999px'),
    'casa-norte': dict(
        name='Casa Norte', agent='Mateo', role='calificación y visitas', page='#f4f1ea', card='#faf8f3', ink='#1a1916',
        body='#3f3c36', muted='#6e6a62', accent='#7d5a38', accent_ink='#ffffff', soft='#e8e2d6', line='#d5cfc3',
        word='#a67c52', head="'Palatino Linotype', Palatino, Georgia, serif", kicker='Venta y arriendo · norte de Bogotá',
        foot_bg='#2c2a26', foot_ink='#c9a476',
        img=f'{SITE}/demos/casa-norte/assets/email/cabecera.jpg', img_alt='Edificio de ladrillo con balcones y plantas, con los cerros al fondo',
        av=f'{SITE}/demos/casa-norte/assets/email/mateo.png', demo_url=f'{SITE}/demos/casa-norte/', radius='6px', btn_radius='999px'),
}


def esc_attr(t):
    return t.replace('"', '&quot;')


def button(t, label, href, solid=True):
    bg = t['accent'] if solid else 'transparent'
    fg = t['accent_ink'] if solid else t['accent']
    border = t['accent']
    return f'''<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;">
  <tr><td bgcolor="{bg}" style="background:{bg};border:1.5px solid {border};border-radius:{t['btn_radius']};mso-padding-alt:14px 26px;">
    <a href="{href}" style="display:inline-block;padding:14px 26px;font-family:{SANS};font-size:15px;font-weight:700;line-height:1;color:{fg};text-decoration:none;border-radius:{t['btn_radius']};">{label}</a>
  </td></tr>
</table>'''


def rows(t, items):
    # Filas de detalle: etiqueta pequeña en mayúsculas y valor
    out = ''
    for i, (k, v) in enumerate(items):
        top = '' if i == 0 else f'border-top:1px solid {t["line"]};'
        out += f'''<tr>
  <td style="{top}padding:13px 0;font-family:{SANS};font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:{t['muted']};width:38%;vertical-align:top;">{k}</td>
  <td style="{top}padding:13px 0;font-family:{SANS};font-size:15px;line-height:1.45;color:{t['ink']};font-weight:600;vertical-align:top;">{v}</td>
</tr>'''
    return f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">{out}</table>'


def checklist(t, items, color=None):
    color = color or t['accent']
    out = ''
    for it in items:
        out += f'''<tr>
  <td width="26" style="vertical-align:top;padding:5px 0;"><div style="width:18px;height:18px;border-radius:50%;background:{color};color:#ffffff;font-family:{SANS};font-size:11px;line-height:18px;text-align:center;font-weight:700;">&#10003;</div></td>
  <td style="vertical-align:top;padding:4px 0 6px;font-family:{SANS};font-size:15px;line-height:1.5;color:{t['body']};">{it}</td>
</tr>'''
    return f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">{out}</table>'


def doc(t, title, preheader, inner):
    return f'''<!DOCTYPE html>
<html lang="es" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<meta name="robots" content="noindex">
<title>{title}</title>
<!--[if mso]><style>table,td,div,p,a{{font-family:Arial,sans-serif !important;}}</style><![endif]-->
<style>
  body {{ margin:0; padding:0; width:100% !important; background:{t['page']}; }}
  img {{ border:0; outline:none; text-decoration:none; display:block; }}
  a {{ color:{t['accent']}; }}
  @media (max-width:620px) {{
    .px {{ padding-left:22px !important; padding-right:22px !important; }}
    .h1 {{ font-size:30px !important; line-height:1.12 !important; }}
    .word {{ font-size:46px !important; }}
    .stack {{ display:block !important; width:100% !important; }}
  }}
</style>
</head>
<body style="margin:0;padding:0;background:{t['page']};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:{t['page']};font-size:1px;line-height:1px;">{preheader}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{t['page']}" style="background:{t['page']};">
  <tr><td align="center" style="padding:28px 12px 40px;">
    <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
{inner}
    </table>
    <!--[if mso]></td></tr></table><![endif]-->
  </td></tr>
</table>
</body>
</html>
'''


def demo_note(t):
    return (f'{t["name"]} es un negocio ficticio de demostración de JD Agents. '
            f'Este correo lo envió {t["agent"]}, su agente de IA, para mostrar cómo funciona.')


# ---------------------------------------------------------------- cabeceras de cada demo
def head_piel(t):
    # Marca grande en verde niebla, sin recuadro, y la foto redondeada debajo (como el hero)
    return f'''      <tr><td class="px" style="padding:0 34px 6px;font-family:{SANS};font-size:13px;font-weight:700;color:{t['accent']};">
        <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:{t['accent']};vertical-align:middle;"></span>&nbsp; {t['name']}
      </td></tr>
      <tr><td align="center" class="px word" style="padding:4px 20px 0;font-family:{t['head']};font-size:64px;line-height:1;letter-spacing:-2px;color:{t['word']};">{t['name']}</td></tr>
      <tr><td style="padding:10px 0 0;"><img src="{t['img']}" width="600" alt="{esc_attr(t['img_alt'])}" style="width:100%;max-width:600px;height:auto;border-radius:{t['radius']};"></td></tr>'''


def head_hogar(t):
    # Bloque terracota con la marca en crema, como la tarjeta del hero
    return f'''      <tr><td bgcolor="{t['accent']}" style="background:{t['accent']};border-radius:{t['radius']} {t['radius']} 0 0;padding:30px 30px 18px;" class="px" align="center">
        <div class="word" style="font-family:{t['head']};font-size:60px;line-height:1;letter-spacing:-2px;color:{t['word']};font-weight:600;">{t['name']}</div>
        <div style="padding-top:12px;font-family:{SANS};font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#f3c9a6;">{t['kicker']}</div>
      </td></tr>
      <tr><td bgcolor="{t['accent']}" style="background:{t['accent']};padding:0 14px 14px;"><img src="{t['img']}" width="572" alt="{esc_attr(t['img_alt'])}" style="width:100%;max-width:572px;height:auto;border-radius:14px;"></td></tr>'''


def head_norte(t):
    # Foto a todo el ancho y la marca en serif sobre una franja oscura, como el hero y «Lo que hizo Mateo»
    return f'''      <tr><td><img src="{t['img']}" width="600" alt="{esc_attr(t['img_alt'])}" style="width:100%;max-width:600px;height:auto;border-radius:{t['radius']} {t['radius']} 0 0;"></td></tr>
      <tr><td bgcolor="#221c16" class="px" style="background:#221c16;padding:22px 34px 20px;">
        <span style="font-family:{t['head']};font-size:30px;color:#fff7ec;letter-spacing:-0.5px;">{t['name']}</span>
        <span style="font-family:{SANS};font-size:10px;font-weight:700;letter-spacing:2.4px;text-transform:uppercase;color:{t['foot_ink']};">&nbsp;&nbsp;Bogotá</span>
      </td></tr>'''


HEADS = {'piel-clara': head_piel, 'don-hogar': head_hogar, 'casa-norte': head_norte}


def card_open(t, demo):
    radius = '0 0 ' + t['radius'] + ' ' + t['radius'] if demo != 'piel-clara' else t['radius']
    top = '' if demo != 'piel-clara' else 'padding-top:18px;'
    return f'''      <tr><td style="{top}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{t['card']}" style="background:{t['card']};border-radius:{radius};{'border:1px solid ' + t['line'] + ';' if demo == 'piel-clara' else ''}">'''


CARD_CLOSE = '''      </table></td></tr>'''


def agent_line(t, text):
    return f'''<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
  <td width="44" style="vertical-align:middle;"><img src="{t['av']}" width="36" height="36" alt="" style="width:36px;height:36px;border-radius:50%;"></td>
  <td style="vertical-align:middle;font-family:{SANS};font-size:13px;line-height:1.4;color:{t['muted']};"><strong style="color:{t['ink']};">{t['agent']}</strong> · {text}</td>
</tr></table>'''


def heading(t, kicker, title):
    k = f'<div style="font-family:{SANS};font-size:11px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;color:{t["accent"]};padding-bottom:10px;">{kicker}</div>' if kicker else ''
    upper = 'text-transform:uppercase;font-family:' + SANS + ';font-weight:800;letter-spacing:-0.5px;font-size:28px;' if t['name'] == 'Don Hogar' else f'font-family:{t["head"]};font-weight:600;font-size:34px;letter-spacing:-0.8px;'
    return f'{k}<div class="h1" style="{upper}line-height:1.08;color:{t["ink"]};">{title}</div>'


def footer(t, demo, jd=False):
    light = demo == 'piel-clara'
    ink = t['foot_ink']
    txt = t['ink'] if light else '#e9dccd'
    mut = t['muted'] if light else '#bfae9a'
    word_color = t['word'] if demo != 'don-hogar' else '#c45c26'
    lines = (f'JD Agents · Bogotá · <a href="mailto:{JD_MAIL}" style="color:{ink};">{JD_MAIL}</a><br>'
             f'Recibes este correo porque probaste la demo de {t["name"]} en jdagents.online. '
             f'<a href="{{{{enlace_baja}}}}" style="color:{ink};">No quiero recibir más correos</a>.') if jd else demo_note(t)
    return f'''      <tr><td style="padding-top:18px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{t['foot_bg']}" style="background:{t['foot_bg']};border-radius:{t['radius']};">
        <tr><td class="px" style="padding:26px 34px 8px;font-family:{SANS};font-size:12px;line-height:1.6;color:{mut};">{lines}</td></tr>
        <tr><td align="center" class="px word" style="padding:6px 20px 18px;font-family:{t['head']};font-size:58px;line-height:1;letter-spacing:-2px;color:{word_color};opacity:.55;">{t['name']}</td></tr>
      </table></td></tr>'''


# ---------------------------------------------------------------- 1. confirmaciones del agente
def confirm_piel(t):
    body = f'''        <tr><td class="px" style="padding:30px 34px 6px;">{agent_line(t, 'asistente de agenda de Piel Clara')}</td></tr>
        <tr><td class="px" style="padding:18px 34px 6px;">{heading(t, 'Cita confirmada', 'Tu cita está lista, {{nombre}}.')}</td></tr>
        <tr><td class="px" style="padding:10px 34px 18px;font-family:{SANS};font-size:16px;line-height:1.6;color:{t['body']};">Te esperamos. Estos son los datos de tu cita; guárdalos o agrégalos a tu calendario.</td></tr>
        <tr><td class="px" style="padding:0 34px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{t['page']}" style="background:{t['page']};border-radius:16px;"><tr><td style="padding:6px 22px;">
          {rows(t, [('Servicio', '{{servicio}}'), ('Especialista', '{{especialista}}'), ('Fecha', '{{fecha}}'), ('Hora', '{{hora}} · hora de Bogotá'), ('Duración', '{{duracion}}'), ('Tarifa', '{{tarifa}}')])}
        </td></tr></table></td></tr>
        <tr><td class="px" style="padding:26px 34px 8px;font-family:{t['head']};font-size:20px;font-weight:600;color:{t['ink']};">Antes de tu cita</td></tr>
        <tr><td class="px" style="padding:0 34px;">{checklist(t, ['Llega 10 minutos antes.', 'Trae una lista de los productos o medicamentos que usas en la piel, si los tienes.', '{{indicacion_servicio}}'])}</td></tr>
        <tr><td class="px" style="padding:22px 34px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{t['soft']}" style="background:{t['soft']};border-radius:14px;"><tr><td style="padding:16px 20px;font-family:{SANS};font-size:14px;line-height:1.55;color:{t['body']};"><strong style="color:{t['accent']};">¿Necesitas cambiarla?</strong> Avísanos con 12 horas o más y la cambias o cancelas sin cargo. Con menos tiempo aplica la política de aviso corto.</td></tr></table></td></tr>
        <tr><td class="px" style="padding:26px 34px 34px;">{button(t, 'Cambiar o cancelar con Laura', '{{enlace_chat}}')}</td></tr>
        <tr><td class="px" style="padding:0 34px 28px;font-family:{SANS};font-size:12px;line-height:1.55;color:{t['muted']};">Laura agenda e informa; no da diagnósticos ni indicaciones médicas. En una urgencia, acude a un servicio de urgencias.</td></tr>'''
    return body


def confirm_hogar(t):
    item = f'''<tr>
  <td width="64" style="padding:12px 0;border-top:1px solid {t['line']};vertical-align:middle;"><img src="{{{{foto_producto}}}}" width="52" height="52" alt="" style="width:52px;height:52px;border-radius:12px;background:{t['soft']};"></td>
  <td style="padding:12px 0;border-top:1px solid {t['line']};vertical-align:middle;font-family:{t['head']};font-size:17px;color:{t['ink']};">{{{{producto}}}}<br><span style="font-family:{SANS};font-size:13px;color:{t['muted']};">{{{{cantidad}}}} · {{{{detalle_producto}}}}</span></td>
  <td align="right" style="padding:12px 0;border-top:1px solid {t['line']};vertical-align:middle;"><span style="display:inline-block;padding:5px 10px;border-radius:999px;background:{t['soft']};font-family:{SANS};font-size:11px;font-weight:700;color:{t['accent']};white-space:nowrap;">{{{{estado_producto}}}}</span></td>
</tr>'''
    body = f'''        <tr><td class="px" style="padding:28px 30px 6px;">{agent_line(t, 'mostrador de Don Hogar')}</td></tr>
        <tr><td class="px" style="padding:18px 30px 6px;">{heading(t, 'Pedido {{numero_pedido}}', 'Tu pedido quedó anotado, {{nombre}}.')}</td></tr>
        <tr><td class="px" style="padding:10px 30px 16px;font-family:{SANS};font-size:16px;line-height:1.6;color:{t['body']};">Ya lo tenemos separado. Así va:</td></tr>
        <tr><td class="px" style="padding:0 30px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <!-- Repite esta fila por cada producto del pedido -->
          {item}
          <tr><td colspan="3" style="border-top:1px solid {t['line']};font-size:0;line-height:0;">&nbsp;</td></tr>
        </table></td></tr>
        <tr><td class="px" style="padding:18px 30px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{t['soft']}" style="background:{t['soft']};border-radius:16px;"><tr><td style="padding:6px 20px;">
          {rows(t, [('Entrega', '{{tipo_entrega}}'), ('Barrio', '{{barrio}}'), ('Cuándo', '{{fecha_entrega}}'), ('Pago', 'Contraentrega o en la tienda, como prefieras')])}
        </td></tr></table></td></tr>
        <tr><td class="px" style="padding:22px 30px 6px;font-family:{SANS};font-size:15px;line-height:1.6;color:{t['body']};">Si algo cambia o se acaba, Camila te escribe antes de despachar. ¿Quieres sumar algo?</td></tr>
        <tr><td class="px" style="padding:16px 30px 32px;">{button(t, 'Escribirle a Camila', '{{enlace_chat}}')}</td></tr>'''
    return body


def confirm_norte(t):
    body = f'''        <tr><td class="px" style="padding:30px 34px 6px;">{agent_line(t, 'calificación y visitas de Casa Norte')}</td></tr>
        <tr><td class="px" style="padding:18px 34px 6px;">{heading(t, 'Visita agendada', 'Te esperamos en la visita, {{nombre}}.')}</td></tr>
        <tr><td class="px" style="padding:10px 34px 18px;font-family:{SANS};font-size:16px;line-height:1.6;color:{t['body']};">Agendé tu visita con un asesor. Con lo que me contaste, este inmueble encaja con lo que buscas.</td></tr>
        <tr><td class="px" style="padding:0 34px;"><img src="{{{{foto_inmueble}}}}" width="532" alt="{{{{inmueble}}}}" style="width:100%;max-width:532px;height:auto;border-radius:4px;"></td></tr>
        <tr><td class="px" style="padding:14px 34px 0;">
          {rows(t, [('Inmueble', '{{inmueble}}'), ('Zona', '{{zona}}'), ('Fecha', '{{fecha}}'), ('Hora', '{{hora}}'), ('Asesor', '{{asesor}}'), ('Punto de encuentro', 'Tu asesor te lo confirma por mensaje el día anterior')])}
        </td></tr>
        <tr><td class="px" style="padding:24px 34px 8px;font-family:{t['head']};font-size:22px;font-weight:600;color:{t['ink']};">Para la visita</td></tr>
        <tr><td class="px" style="padding:0 34px;">{checklist(t, ['Tu documento de identidad.', 'Si es arriendo: tus últimos desprendibles de pago o extractos.', 'Las preguntas que quieras hacerle al asesor sobre el inmueble y el barrio.'])}</td></tr>
        <tr><td class="px" style="padding:26px 34px 34px;">{button(t, 'Cambiar la visita con Mateo', '{{enlace_chat}}')}</td></tr>'''
    return body


CONFIRMS = {
    'piel-clara': ('confirmacion-cita', 'Tu cita en Piel Clara está confirmada', 'Tu cita está lista: {{servicio}} el {{fecha}} a las {{hora}}.', confirm_piel),
    'don-hogar': ('confirmacion-pedido', 'Tu pedido en Don Hogar quedó anotado', 'Pedido {{numero_pedido}}: ya lo tenemos separado.', confirm_hogar),
    'casa-norte': ('confirmacion-visita', 'Tu visita con Casa Norte quedó agendada', 'Visita a {{inmueble}} el {{fecha}} a las {{hora}}.', confirm_norte),
}

# ---------------------------------------------------------------- 2. gracias por probar la demo
DID = {
    'piel-clara': ['Revisó los cupos reales de cada especialista y te ofreció solo horarios libres.',
                   'Dejó la cita en la agenda del consultorio y te mandó la confirmación por correo.',
                   'Le avisó al equipo y la sumó al resumen del día del dueño.'],
    'don-hogar': ['Consultó el stock de mostrador y de bodega antes de responderte.',
                  'Anotó tu pedido con la entrega y el barrio, listo para despachar.',
                  'Avisó al equipo si algo estaba por acabarse y lo sumó al resumen del día.'],
    'casa-norte': ['Te hizo las preguntas justas para saber si el inmueble encaja contigo.',
                   'Propuso horarios reales de los asesores y dejó la visita agendada.',
                   'Le dejó al asesor tus datos y lo que buscas, para que llegue preparado.'],
}
VERB = {'piel-clara': 'agenda citas', 'don-hogar': 'toma pedidos', 'casa-norte': 'agenda visitas'}


def thanks(t, demo):
    other = 'a nuestros planes'
    return f'''        <tr><td class="px" style="padding:30px 34px 4px;font-family:{SANS};font-size:12px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:{t['muted']};">JD Agents &times; {t['name']}</td></tr>
        <tr><td class="px" style="padding:12px 34px 6px;">{heading(t, '', 'Gracias por probar a ' + t['agent'] + ', {{nombre}}.')}</td></tr>
        <tr><td class="px" style="padding:12px 34px 6px;font-family:{SANS};font-size:16px;line-height:1.6;color:{t['body']};">Mientras conversabas, {t['agent']} no solo te respondió. Esto es lo que hizo por detrás, sin que nadie del equipo tocara nada:</td></tr>
        <tr><td class="px" style="padding:12px 34px 0;">{checklist(t, DID[demo])}</td></tr>
        <tr><td class="px" style="padding:26px 34px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{t['soft']}" style="background:{t['soft']};border-radius:16px;"><tr><td style="padding:22px 24px;">
          <div style="font-family:{t['head']};font-size:22px;font-weight:600;line-height:1.2;color:{t['ink']};">¿Y en tu negocio?</div>
          <div style="padding-top:8px;font-family:{SANS};font-size:15px;line-height:1.6;color:{t['body']};">Armamos un agente como {t['agent']} con la información real de tu negocio: atiende por WhatsApp o por tu web, {VERB[demo]} y deja todo anotado en las herramientas que ya usas. Cuéntanos qué te quita más tiempo y te decimos qué se puede automatizar.</div>
        </td></tr></table></td></tr>
        <tr><td class="px" style="padding:26px 34px 10px;">{button(t, 'Agenda una llamada con JD Agents', SITE + '/#cotizar')}</td></tr>
        <tr><td class="px" style="padding:4px 34px 30px;font-family:{SANS};font-size:14px;color:{t['muted']};">O mira lo que incluye cada plan: <a href="{SITE}/planes/" style="color:{t['accent']};font-weight:700;">ver los planes</a>.</td></tr>
        <tr><td class="px" style="padding:0 34px 30px;font-family:{SANS};font-size:14px;line-height:1.6;color:{t['body']};">Un saludo,<br><strong style="color:{t['ink']};">Jorge y Diana</strong><br><span style="color:{t['muted']};">JD Agents</span></td></tr>'''


def build():
    os.makedirs(OUT, exist_ok=True)
    made = []
    for demo, t in THEMES.items():
        slug, title, pre, fn = CONFIRMS[demo]
        inner = HEADS[demo](t) + '\n' + card_open(t, demo) + '\n' + fn(t) + '\n' + CARD_CLOSE + '\n' + footer(t, demo)
        path = os.path.join(OUT, f'{demo}-{slug}.html')
        open(path, 'w').write(doc(t, title, pre, inner)); made.append(path)
        inner = HEADS[demo](t) + '\n' + card_open(t, demo) + '\n' + thanks(t, demo) + '\n' + CARD_CLOSE + '\n' + footer(t, demo, jd=True)
        path = os.path.join(OUT, f'{demo}-gracias.html')
        open(path, 'w').write(doc(t, f'Gracias por probar a {t["agent"]} · JD Agents',
                                  f'Esto es lo que hizo {t["agent"]} mientras conversabas, y cómo se vería en tu negocio.', inner))
        made.append(path)
    print('\n'.join(os.path.relpath(p, ROOT) for p in made))


if __name__ == '__main__':
    build()
