# Genera las subpáginas (soluciones, casos, demos, automatizaciones, planes, nosotros)
# a partir de index.html: misma cabecera, menú, agente y pie, y las piezas de la home.
# Uso, desde la raíz del repo:  python3 tools/build-pages.py
import os, re
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src=open(os.path.join(ROOT,'index.html')).read()

# Color de la barra del navegador en celular: el HTML no lee variables de CSS, así que se copia
# de --c-ink en css/colors.css a index.html (y de ahí a las subpáginas). Así la paleta vive en un solo archivo.
ink=re.search(r'--c-ink:\s*(#[0-9A-Fa-f]{3,8})', open(os.path.join(ROOT,'css','colors.css')).read()).group(1)
synced=re.sub(r'<meta name="theme-color" content="[^"]*">', f'<meta name="theme-color" content="{ink}">', src)
if synced!=src:
    src=synced; open(os.path.join(ROOT,'index.html'),'w').write(src)
# ---------- Planes en el HTML ----------
# Se leen de js/plans.data.js con node y se escriben como HTML, para que buscadores y asistentes de IA
# los lean sin ejecutar JavaScript. js/home.js solo conecta los botones.
import json, subprocess, html as H
_pj=subprocess.run(['node','-e','global.window={};require(process.argv[1]);console.log(JSON.stringify({p:window.JD_PLANS,l:window.JD_PLAN_LAUNCH,n:window.JD_PLAN_NOTES}))',os.path.join(ROOT,'js','plans.data.js')],capture_output=True,text=True,check=True)
PL=json.loads(_pj.stdout)
e=lambda t: H.escape(str(t),quote=True)
ICON=lambda i: f'<svg class="ic" aria-hidden="true"><use href="#{i}"/></svg>'
def launch_html():
    l=PL['l']
    return f'<div class="plan-launch"><span class="live"><span class="pulse"></span>{e(l["tag"])}</span><p>{e(l["text"])}</p><a class="plan-launch-go" href="#cotizar">{e(l["cta"])}{ICON("i-arrow")}</a></div>' if l else ''
def plans_html():
    out=''
    for p in PL['p']:
        specs=''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>' for a,b in p.get('specs',[]))
        inc=''.join(f'<li>{ICON("i-check")}<span>{e(t)}</span></li>' for t in p['includes'])
        ex=f'<p class="ex">No incluye: {e(", ".join(p["excludes"]))}.</p>' if p.get('excludes') else ''
        out+=(f'\n      <article class="card plan lift glow{" feat" if p.get("featured") else ""}">'
              +('<span class="badge">Recomendado</span>' if p.get('featured') else '')
              +f'<h3>{e(p["name"])}</h3><p class="who">{e(p["subtitle"])}</p><p>{e(p["who"])}</p>'
              +(f'<dl class="plan-specs">{specs}</dl>' if specs else '')
              +f'<div class="plan-fold"><div class="plan-more-in"><div class="plan-more"><ul>{inc}</ul>{ex}</div></div></div>'
              +f'<button class="plan-toggle" type="button" aria-expanded="false">Ver qué incluye{ICON("i-arrow")}</button>'
              +f'<a class="btn{" btn-dark" if p.get("featured") else " ghost"}" href="#cotizar">Quiero {e(p["name"])}</a></article>')
    return out+'\n    '
def notes_html():
    return ''.join(f'<li>{e(t)}</li>' for t in (PL['n'] or []))
def fill(html,tag,inner):
    return re.sub(rf'<!-- {tag} -->.*?<!-- /{tag} -->',lambda m: f'<!-- {tag} -->{inner}<!-- /{tag} -->',html,flags=re.S)
home=fill(fill(fill(src,'planes',plans_html()),'lanzamiento',launch_html()),'notas',notes_html())
if home!=src:
    src=home; open(os.path.join(ROOT,'index.html'),'w').write(src)

def between(a,b,inc=True):
    i=src.index(a); j=src.index(b,i)
    return src[i:j]
head=src[:src.index('<a class="skip"')]
sprite_end=head
nav=between('<nav class="nav"','<main id="contenido">')
footer=between('<footer class="foot">','<script src="js/plans.data.js')
agent=between('<section class="sec agent-sec"','</main>')
casos_list=between('<div class="casos">','<a class="more" href="casos/">')
demo_grid=between('<div class="demo-grid glow-group">','<p class="fine">')
proceso=between('<section class="sec proceso"','<section class="sec sec-aurora" id="planes">')
panels=between('<div class="panels glow-group">','<a class="more" href="soluciones/">')
scripts=src[src.index('<script src="js/plans.data.js'):src.index('</body>')]

def jump(*cards):
    # Atajo corto hacia un bloque que vive completo en otra página, en lugar de repetirlo entero
    items=''.join(f'''<a class="jump glow" href="{href}"><span class="jump-k">{k}</span><span class="jump-t">{t}</span><span class="jump-go">{go} <svg class="ic"><use href="#i-arrow"/></svg></span></a>''' for k,t,go,href in cards)
    return f'''<section class="sec jump-sec">
  <div class="wrap rv">
    <div class="jumps glow-group">{items}</div>
  </div>
</section>
'''
J_PROCESO=('Cómo trabajamos','Del primer mensaje al proceso andando, en cuatro pasos.','Ver el proceso','nosotros/#proceso')
J_DEMOS=('Demos en vivo','Laura, Camila y Mateo: tres negocios con su agente funcionando.','Probar las demos','demos/')
J_PLANES=('Planes','Entrada, Inicia, Crece y Escala, con lo que incluye cada uno.','Ver los planes','planes/')

def fix(html,depth='../'):
    # rutas de recursos y páginas desde una subcarpeta
    html=re.sub(r'(href|src)="(?!https?:|#|\.\./|mailto:)([^"]*)"', lambda m: f'{m.group(1)}="{depth}{m.group(2)}"', html)
    return html

# Datos estructurados propios de cada página: solo dicen lo que ya se lee en ella. Sin precios.
ORG={"@id":"https://jdagents.online/#org"}
svc=lambda n,d,a: {"@type":"Service","name":n,"description":d,"provider":ORG,"areaServed":"Latinoamérica","url":"https://jdagents.online/soluciones/#"+a}
LD={
 'soluciones':[svc('Agentes de IA','Agentes que atienden, agendan, venden y resuelven con la información real del negocio: deciden y ejecutan, y pasan a una persona lo que no pueden resolver.','agentes'),
   svc('Automatizaciones','Lo que hoy se copia a mano o depende de que alguien se acuerde, pasa solo y a tiempo.','auto'),
   svc('Reportes','Los números de la operación llegan listos, sin que nadie arme el informe.','reportes'),
   svc('Procesos','Entender cómo trabaja el negocio y elegir qué conviene automatizar primero.','procesos')],
 'planes':[{"@type":"OfferCatalog","name":"Planes de JD Agents","itemListElement":[{"@type":"Service","name":"Plan "+p["name"],"description":p["subtitle"]+". Para: "+p["who"]+".","provider":ORG} for p in PL['p']]}],
 'nosotros':[{"@type":"AboutPage","url":"https://jdagents.online/nosotros/","about":ORG},
   {"@type":"Person","name":"Diana Camila","jobTitle":"Producto, UX/UI y web","worksFor":ORG},
   {"@type":"Person","name":"Jorge Naranjo","jobTitle":"Product builder, IA y diseño","worksFor":ORG}],
}

def page(slug,title,desc,eyebrow,h1,lede,body,cy='0.8',robots=None,outfile=None,depth='../',with_agent=True,hero=None):
    h=head.replace('<title>JD Agents · Agentes de IA, automatizaciones y reportes para pymes</title>',f'<title>{title} · JD Agents</title>')
    h=re.sub(r'<meta name="description" content="[^"]*">',f'<meta name="description" content="{desc}">',h)
    h=re.sub(r'<meta property="og:title" content="[^"]*">',f'<meta property="og:title" content="{title} · JD Agents">',h)
    h=re.sub(r'<link rel="preload"(?![^>]*as="font")[^>]*>\n?','',h)
    url=f'https://jdagents.online/{slug}/' if slug else 'https://jdagents.online/'
    h=h.replace('<link rel="canonical" href="https://jdagents.online/">',f'<link rel="canonical" href="{url}">')
    h=h.replace('<meta property="og:url" content="https://jdagents.online/">',f'<meta property="og:url" content="{url}">')
    h=re.sub(r'<meta property="og:description" content="[^"]*">',f'<meta property="og:description" content="{desc}">',h)
    if slug and not outfile:
        g=[{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://jdagents.online/"},{"@type":"ListItem","position":2,"name":title,"item":url}]}]+LD.get(slug,[])
        h=h.replace('</head>','<script type="application/ld+json">'+json.dumps({"@context":"https://schema.org","@graph":g},ensure_ascii=False)+'</script>\n</head>')
    if outfile: h=re.sub(r'<link rel="canonical"[^>]*>\n?','',h); h=re.sub(r'<meta property="og:url"[^>]*>\n?','',h)
    if robots: h=h.replace('<meta name="referrer"',f'<meta name="robots" content="{robots}">\n<meta name="referrer"',1)
    n=nav.replace('href="#inicio"','href="./"').replace('href="#cotizar"','href="#cotizar"')
    n=n.replace(f'href="{slug}/">',f'href="{slug}/" aria-current="page">')
    agent_html=fix(agent,depth) if with_agent else ''
    hero_html=fix(hero,depth) if hero else f'''<header class="page-hero" data-gl-host>
  <canvas class="gl-ribbons" data-cy="{cy}" data-amp="0.85" aria-hidden="true"></canvas>
  <div class="hero-veil" aria-hidden="true"></div>
  <div class="wrap page-hero-in">
    <h1>{h1}</h1>
    <p class="lede">{lede}</p>
  </div>
</header>'''
    out=fix(h,depth)+'<a class="skip" href="#contenido">Saltar al contenido</a>\n\n'+fix(n,depth)+f'''
<main>
{hero_html}
{fix(body,depth)}
{agent_html}</main>

{fix(footer,depth)}{fix(scripts,depth)}</body>
</html>
'''
    # el logo y "inicio" vuelven a la home
    out=out.replace('href=".././"','href="../"').replace('href="/./"','href="/"').replace('<main>','<main id="contenido">',1)
    if not with_agent: out=out.replace('href="#cotizar"',f'href="{depth}#cotizar"')
    path=os.path.join(ROOT,outfile) if outfile else os.path.join(ROOT,slug,'index.html')
    os.makedirs(os.path.dirname(path),exist_ok=True)
    open(path,'w').write(out)

# ---------- Soluciones: las 12 tarjetas por categoría ----------
def split_panels(html):
    # Devuelve [(id, tarjetas)] contando la profundidad de los <div>, porque las tarjetas traen divs anidados
    out=[]
    for m in re.finditer(r'<div class="panel[^"]*" role="tabpanel" id="panel-(\w+)"[^>]*>', html):
        i=m.end(); depth=1
        for t in re.finditer(r'<div\b|</div>', html[i:]):
            depth+= 1 if t.group(0)!='</div>' else -1
            if depth==0: out.append((m.group(1), html[i:i+t.start()])); break
    return out
cats=split_panels(panels)
titles={'agentes':('01','Agentes de IA','Atienden, agendan, venden y resuelven con la información real de tu negocio, y pasan a una persona lo que no pueden resolver. No es un chatbot que contesta: es un agente que decide y ejecuta.'),
        'auto':('02','Automatizaciones','Lo que hoy se copia a mano o depende de que alguien se acuerde, pasa solo y a tiempo.'),
        'reportes':('03','Reportes','Los números de tu operación llegan listos, sin que nadie arme el informe.'),
        'procesos':('04','Procesos','Antes de automatizar, entendemos cómo trabajas y elegimos qué conviene montar primero.')}
body=''
for i,(k,cards) in enumerate(cats):
    n,t,d=titles[k]
    alt=' sec-alt' if i%2 else ''
    body+=f'''<section class="sec svc-page{alt}" id="{k}" data-gl-host>
  <div class="wrap rv">
    <h2>{t}</h2>
    <p class="sub">{d}</p>
    <div class="panel glow-group">{cards}</div>
  </div>
</section>
'''
body+=jump(J_PROCESO,J_DEMOS)
page('soluciones','Soluciones','Agentes de IA, automatizaciones, reportes y diseño de procesos para pymes de Latinoamérica.','Soluciones','Cuatro formas de <span class="hl hl-long">quitarte trabajo</span> de encima','Agentes que atienden, automatizaciones que mueven el trabajo, reportes que llegan solos y procesos pensados contigo. Pasa el cursor por cada tarjeta para ver el detalle.',body)

# ---------- Casos de uso ----------
body=f'''<section class="sec casos-page sec-dots">
  <div class="dots-bg" aria-hidden="true"></div>
  <div class="wrap rv">
    <h2>Un agente para cada parte del negocio</h2>
    {casos_list}
  </div>
</section>
'''+jump(J_DEMOS,J_PROCESO)
page('casos','Casos de uso','Ventas, reservas, soporte, cobranza, operación interna y compras: lo que un agente de IA puede hacer en cada parte de tu negocio.','Casos de uso','Lo que un agente <span class="hl">hace por ti</span>','Ventas, reservas, soporte, cobranza, operación interna y compras. Mira qué resuelve en cada parte del negocio y cómo se ve en uno parecido al tuyo.',body,'0.84')

# ---------- Demos ----------
body=f'''<section class="sec sec-aurora">
  <div class="aurora a2" aria-hidden="true"></div>
  <div class="wrap rv">
    <h2>No nos creas. <span class="hl">Escríbeles.</span></h2>
    <p class="sub">Tres negocios de demostración con su agente funcionando. Entra, pregunta lo que preguntaría un cliente y mira cómo corre el proceso.</p>
    {demo_grid}
    <p class="fine">Negocios de demostración, no clientes publicados. <a href="automatizaciones/">Ver cómo corre cada automatización, paso a paso</a></p>
  </div>
</section>
'''
page('demos','Demos en vivo','Habla con Laura, Camila y Mateo: agentes de IA funcionando en un consultorio, una tienda y una inmobiliaria de demostración.','Demos en vivo','Habla con un agente <span class="hl">de verdad</span>','Laura agenda en un consultorio, Camila vende en una tienda de barrio y Mateo muestra inmuebles. Los tres están en línea ahora mismo.',body,'0.84')

# ---------- Automatizaciones ----------
auto_cards=dict(cats)['auto']
body=f'''<section class="sec proceso" data-gl-host>
  <canvas class="gl-ribbons" data-cy="0.58" data-amp="0.9" aria-hidden="true"></canvas>
  <div class="wrap rv">
    <h2>Del mensaje al <span class="hl">trabajo hecho</span></h2>
    <div class="line hide-sm" aria-hidden="true"><div class="draw"></div><span class="runner"></span></div>
    <div class="pasos glow-group">
      <article class="card paso lift glow"><span class="num">01</span><h3>Entra</h3><p>El cliente escribe por WhatsApp o por la web: una cita, un pedido, una visita.</p><p class="out"><span class="ok"><svg class="ic"><use href="#i-check"/></svg></span>Respuesta al instante</p></article>
      <article class="card paso lift glow"><span class="num">02</span><h3>Entiende</h3><p>El agente consulta la agenda, el inventario o la ficha real. Si no puede resolver, pasa a una persona.</p><p class="out"><span class="ok"><svg class="ic"><use href="#i-check"/></svg></span>Nada inventado</p></article>
      <article class="card paso lift glow"><span class="num">03</span><h3>Ejecuta</h3><p>Queda la cita, el pedido o la visita, con correo de confirmación y aviso a tu equipo.</p><p class="out"><span class="ok"><svg class="ic"><use href="#i-check"/></svg></span>Proceso cerrado</p></article>
      <article class="card paso lift glow"><span class="num">04</span><h3>Sigue</h3><p>Cambios, cancelaciones y repeticiones siguen por el mismo canal, y al cierre te llega el resumen del día.</p><p class="out"><span class="ok"><svg class="ic"><use href="#i-check"/></svg></span>Resumen diario</p></article>
    </div>
  </div>
</section>
<section class="sec svc-page sec-alt">
  <div class="wrap rv">
    <h2>Automatizaciones que <span class="hl">no se olvidan</span></h2>
    <p class="sub">Lo que hoy depende de que alguien se acuerde o copie datos a mano, pasa solo y a tiempo. Pasa el cursor por cada tarjeta para ver el detalle.</p>
    <div class="panel glow-group">{auto_cards}</div>
  </div>
</section>
'''+jump(J_DEMOS,J_PLANES)
page('automatizaciones','Automatizaciones','Un mensaje de WhatsApp se convierte en cita, pedido o visita: automatizaciones y agentes de IA para pymes.','Automatizaciones','Un mensaje se vuelve <span class="hl hl-long">cita, pedido o visita</span>','No montamos un chatbot genérico. Seguimos la conversación hasta que el trabajo queda hecho: el cupo tomado, el pedido armado, la visita agendada.',body,'0.84')

# ---------- Planes ----------
body=f'''<section class="sec sec-aurora">
  <div class="aurora a4" aria-hidden="true"></div>
  <div class="wrap rv">
    <h2>Un plan según el tamaño de tu negocio</h2>
    <p class="sub">Pagas una implementación al inicio y luego una mensualidad que cubre operación, ajustes y soporte. El precio te lo damos en la llamada, según lo que necesites.</p>
    {launch_html()}
    <div class="plan-grid glow-group is-open no-fold" id="plan-grid" data-open>{plans_html()}</div>
    <ul class="plan-notes" id="plan-notes">{notes_html()}</ul>
  </div>
</section>
'''+jump(J_PROCESO,J_DEMOS)
page('planes','Planes','Entrada, Inicia, Crece y Escala: planes mensuales de agentes de IA y automatizaciones según el tamaño de tu negocio.','Planes','Empieza pequeño, <span class="hl">crece</span> cuando quieras','Cuatro planes con implementación al inicio y una mensualidad. Sin permanencia mínima: subes de plan cuando lo necesites.',body,'0.84')

# ---------- Nosotros ----------
team=open(os.path.join(ROOT,'tools','partials','equipo.html')).read().strip()
body=f'''<section class="sec sec-dots">
  <div class="dots-bg" aria-hidden="true"></div>
  <div class="wrap rv">
    <h2>Dos personas de producto detrás de tu proyecto</h2>
    <p class="sub">Diseñamos y construimos productos digitales en Latinoamérica. Ahora ponemos ese oficio al servicio de negocios que quieren crecer sin sumar trabajo manual.</p>
    {team}
  </div>
</section>
'''+proceso
page('nosotros','Nosotros','Diana Camila y Jorge Naranjo: dos personas de producto que diseñan y construyen agentes de IA y automatizaciones para pymes.','Nosotros','Hecho por gente de <span class="hl">producto</span>','Venimos de diseñar y construir productos digitales. Usamos ese oficio para que cada agente tenga sentido para tu negocio, no solo para la tecnología.',body,'0.84')
# ---------- Privacidad ----------
mail=re.search(r'href="mailto:([^"]+)"',footer).group(1)
body=f'''<section class="sec legal-sec">
  <div class="wrap legal rv">
    <p class="legal-date">Última actualización: 22 de diciembre de 2026</p>
    <h2>Qué datos recogemos</h2>
    <p>Solo lo que tú nos cuentas cuando le escribes a nuestro agente o nos contactas: tu nombre, tu correo o teléfono, el nombre y el tipo de tu negocio, y lo que nos describas de tu operación. No pedimos datos sensibles y te pedimos no compartirlos.</p>
    <h2>Para qué los usamos</h2>
    <ul>
      <li>Responder tus preguntas y entender qué necesita tu negocio.</li>
      <li>Preparar y enviarte una propuesta.</li>
      <li>Contactarte para seguir la conversación que empezaste.</li>
    </ul>
    <p>No vendemos tus datos ni los usamos para fines distintos a estos.</p>
    <h2>Quién más los ve</h2>
    <p>Nuestro agente funciona sobre Satia, la plataforma que usamos para operar agentes de IA. Satia procesa la conversación solo para que el agente pueda responderte. Fuera de eso, tus datos los ve únicamente el equipo de JD Agents.</p>
    <h2>Las demos</h2>
    <p>Piel Clara, Don Hogar y Casa Norte son negocios ficticios de demostración. Si pruebas sus agentes, no escribas datos reales: lo que escribas se usa solo para mostrar cómo funciona el agente.</p>
    <h2>Cuánto tiempo los guardamos</h2>
    <p>Mientras sigamos en conversación contigo o tengamos una relación comercial, y luego el tiempo que exija la ley. Puedes pedir que los borremos antes.</p>
    <h2>Tus derechos</h2>
    <p>De acuerdo con la Ley 1581 de 2012 de Colombia, puedes conocer, actualizar y corregir tus datos, pedir que los borremos, retirar tu autorización y saber cómo los hemos usado. También puedes presentar una queja ante la Superintendencia de Industria y Comercio.</p>
    <h2>Cómo pedirlo</h2>
    <p>Escríbenos a <a href="mailto:{mail}">{mail}</a> con tu nombre y lo que necesitas. Te respondemos dentro de los plazos de la ley.</p>
    <h2>Cambios</h2>
    <p>Si cambiamos esta política, publicaremos aquí la nueva versión con su fecha.</p>
  </div>
</section>
'''
page('privacidad','Privacidad y tratamiento de datos','Cómo JD Agents recoge, usa y protege los datos que compartes con nuestro agente, y cómo ejercer tus derechos según la Ley 1581 de 2012.','Privacidad','Tus datos, <span class="hl">claros</span>','Qué datos recogemos cuando le escribes a nuestro agente, para qué los usamos y cómo pedir que los corrijamos o los borremos.',body,'0.84')

# ---------- 404 ----------
# El 404 con volumen real: cada número son 16 capas apiladas en profundidad (CSS 3D), la de adelante con luz.
# Flota solo y gira un poco con el cursor (js/home.js). En el 0 va una ficha de mensaje, como las del inicio.
def digit(n,cls,extra=''):
    return f'<span class="nf-d {cls}"><span class="nf-rot">'+''.join(f'<i>{n}</i>' for _ in range(16))+extra+'</span></span>'
hero404=f'''<header class="nf" data-gl-host>
  <canvas class="gl-ribbons" data-cy="0.52" data-amp="0.9" aria-hidden="true"></canvas>
  <div class="wrap nf-in">
    <div class="nf-num" aria-hidden="true">{digit(4,"d1")}{digit(0,"d0",'<b class="nf-tile"><svg class="ic"><use href="#i-hx-chat"/></svg></b>')}{digit(4,"d2")}</div>
    <h1>Esta página <span class="hl">no existe</span></h1>
    <p class="lede">El enlace está mal escrito o la página cambió de lugar.</p>
    <div class="nf-ctas">
      <a class="btn" href="./">Ir al inicio<svg class="ic"><use href="#i-arrow"/></svg></a>
      <a class="btn ghost" href="demos/">Probar las demos</a>
    </div>
  </div>
</header>'''
page('','Página no encontrada','Esta página no existe o cambió de dirección.','404','','','','0.84',robots='noindex',outfile='404.html',depth='/',with_agent=False,hero=hero404)

# ---------- sitemap.xml, robots.txt y llms.txt ----------
SITE='https://jdagents.online/'
urls=['','soluciones/','casos/','automatizaciones/','demos/','planes/','nosotros/','privacidad/']
open(os.path.join(ROOT,'sitemap.xml'),'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  +''.join(f'  <url><loc>{SITE}{u}</loc><lastmod>2026-12-22</lastmod></url>\n' for u in urls)+'</urlset>\n')
DISALLOW="Disallow: /emails/\nDisallow: /pr-preview/\n"
open(os.path.join(ROOT,'robots.txt'),'w').write(f'''# JD Agents: todo el sitio se puede rastrear, menos las plantillas de correo (/emails/) y las vistas
# previas de los PR (/pr-preview/). Las demos (negocios ficticios) no se bloquean aquí: llevan
# <meta name="robots" content="noindex">, y el buscador tiene que poder leer la página para ver esa etiqueta.
# Cada rastreador con grupo propio ignora el grupo «*», por eso las exclusiones se repiten en cada uno.

User-agent: *
Allow: /
{DISALLOW}
# Buscadores con IA y buscadores principales: permitidos de forma explícita
User-agent: OAI-SearchBot
User-agent: PerplexityBot
User-agent: Claude-SearchBot
User-agent: Bingbot
User-agent: Googlebot
Allow: /
{DISALLOW}
Sitemap: {SITE}sitemap.xml
''')
open(os.path.join(ROOT,'llms.txt'),'w').write(f'''# JD Agents

> Agentes de IA, automatizaciones y reportes para pymes de Latinoamérica. Atienden a los clientes por WhatsApp, Instagram, web y otros canales, agendan, toman pedidos, cobran y dejan el trabajo hecho en las herramientas del negocio. Base en Bogotá, Colombia.

## Páginas

- [Inicio]({SITE}): qué hacemos y cómo funciona
- [Soluciones]({SITE}soluciones/): agentes de IA, automatizaciones, reportes y procesos
- [Casos de uso]({SITE}casos/): ventas, reservas, soporte, cobranza, operación interna y compras
- [Automatizaciones]({SITE}automatizaciones/): cómo un mensaje se vuelve cita, pedido o visita
- [Planes]({SITE}planes/): Entrada, Inicia, Crece y Escala (precio en la llamada)
- [Demos]({SITE}demos/): tres negocios ficticios con su agente funcionando
- [Nosotros]({SITE}nosotros/): el equipo
- [Privacidad]({SITE}privacidad/): tratamiento de datos

## Notas

- Piel Clara, Don Hogar y Casa Norte son negocios ficticios de demostración, no clientes.
- No publicamos precios: dependen del plan y se dan en una llamada.
''')
print('ok')
