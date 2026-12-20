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

def fix(html,depth='../'):
    # rutas de recursos y páginas desde una subcarpeta
    html=re.sub(r'(href|src)="(?!https?:|#|\.\./|mailto:)([^"]*)"', lambda m: f'{m.group(1)}="{depth}{m.group(2)}"', html)
    return html

def page(slug,title,desc,eyebrow,h1,lede,body,cy='0.8'):
    h=head.replace('<title>JD Agents · Agentes de IA, automatizaciones y reportes para pymes</title>',f'<title>{title} · JD Agents</title>')
    h=re.sub(r'<meta name="description" content="[^"]*">',f'<meta name="description" content="{desc}">',h)
    h=re.sub(r'<meta property="og:title" content="[^"]*">',f'<meta property="og:title" content="{title} · JD Agents">',h)
    h=re.sub(r'<link rel="preload"(?![^>]*as="font")[^>]*>\n?','',h)
    n=nav.replace('href="#inicio"','href="./"').replace('href="#cotizar"','href="#cotizar"')
    n=n.replace(f'href="{slug}/">',f'href="{slug}/" aria-current="page">')
    out=fix(h)+'<a class="skip" href="#contenido">Saltar al contenido</a>\n\n'+fix(n)+f'''
<main>
<header class="page-hero" data-gl-host>
  <canvas class="gl-ribbons" data-cy="{cy}" data-amp="0.85" aria-hidden="true"></canvas>
  <div class="hero-veil" aria-hidden="true"></div>
  <div class="wrap page-hero-in">
    <p class="eyebrow">[ {eyebrow} ]</p>
    <h1>{h1}</h1>
    <p class="lede">{lede}</p>
  </div>
</header>
{fix(body)}
{fix(agent)}</main>

{fix(footer)}{fix(scripts)}</body>
</html>
'''
    # el logo y "inicio" vuelven a la home
    out=out.replace('href=".././"','href="../"').replace('<main>','<main id="contenido">',1)
    os.makedirs(os.path.join(ROOT,slug),exist_ok=True)
    open(os.path.join(ROOT,slug,'index.html'),'w').write(out)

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
titles={'agentes':('01','Agentes de IA','Atienden, agendan, venden y resuelven con la información real de tu negocio, y pasan a una persona lo que no pueden resolver.'),
        'auto':('02','Automatizaciones','Lo que hoy se copia a mano o depende de que alguien se acuerde, pasa solo y a tiempo.'),
        'reportes':('03','Reportes','Los números de tu operación llegan listos, sin que nadie arme el informe.'),
        'procesos':('04','Procesos','Antes de automatizar, entendemos cómo trabajas y elegimos qué conviene montar primero.')}
body=''
for i,(k,cards) in enumerate(cats):
    n,t,d=titles[k]
    alt=' sec-alt' if i%2 else ''
    body+=f'''<section class="sec svc-page{alt}" id="{k}" data-gl-host>
  <div class="wrap rv">
    <p class="eyebrow">[ {n} / {t} ]</p>
    <h2>{t}</h2>
    <p class="sub">{d}</p>
    <div class="panel glow-group">{cards}</div>
  </div>
</section>
'''
body+=proceso
page('soluciones','Soluciones','Agentes de IA, automatizaciones, reportes y diseño de procesos para pymes de Latinoamérica.','Soluciones','Cuatro formas de <span class="hl">quitarte trabajo</span> de encima','Agentes que atienden, automatizaciones que mueven el trabajo, reportes que llegan solos y procesos pensados contigo. Pasa el cursor por cada tarjeta para ver el detalle.',body)

# ---------- Casos de uso ----------
body=f'''<section class="sec casos-page sec-dots">
  <div class="dots-bg" aria-hidden="true"></div>
  <div class="wrap rv">
    <p class="eyebrow">[ Por área del negocio ]</p>
    <h2>Un agente para cada parte del negocio</h2>
    {casos_list}
  </div>
</section>
<section class="sec sec-aurora">
  <div class="aurora a3" aria-hidden="true"></div>
  <div class="wrap rv">
    <p class="eyebrow">[ Por tipo de negocio ]</p>
    <h2>Así se ve en <span class="hl">tres negocios</span></h2>
    <p class="sub">Un consultorio, una tienda y una inmobiliaria, cada uno con su agente funcionando. Entra y pregunta lo que preguntaría un cliente.</p>
    {demo_grid}
  </div>
</section>
'''
page('casos','Casos de uso','Ventas, reservas, soporte, cobranza, operación interna y compras: lo que un agente de IA puede hacer en cada parte de tu negocio.','Casos de uso','Lo que un agente <span class="hl">hace por ti</span>','Ventas, reservas, soporte, cobranza, operación interna y compras. Mira qué resuelve en cada parte del negocio y cómo se ve en uno parecido al tuyo.',body,'0.84')

# ---------- Demos ----------
body=f'''<section class="sec sec-aurora">
  <div class="aurora a2" aria-hidden="true"></div>
  <div class="wrap rv">
    <p class="eyebrow">[ Demos en vivo ]</p>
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
    <p class="eyebrow">[ Cómo corre ]</p>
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
    <p class="eyebrow">[ Lo que corre solo ]</p>
    <h2>Automatizaciones que <span class="hl">no se olvidan</span></h2>
    <p class="sub">Lo que hoy depende de que alguien se acuerde o copie datos a mano, pasa solo y a tiempo. Pasa el cursor por cada tarjeta para ver el detalle.</p>
    <div class="panel glow-group">{auto_cards}</div>
  </div>
</section>
<section class="sec sec-aurora">
  <div class="aurora a2" aria-hidden="true"></div>
  <div class="wrap rv">
    <p class="eyebrow">[ Tres negocios, en vivo ]</p>
    <h2>Cada demo es un negocio con <span class="hl">su propio agente</span></h2>
    <p class="sub">Entra, pregunta lo que preguntaría un cliente y mira cómo se agenda la cita, se arma el pedido o se programa la visita.</p>
    {demo_grid}
    <p class="fine">Negocios de demostración, no clientes publicados.</p>
  </div>
</section>
<section class="sec sec-aurora">
  <div class="aurora a4" aria-hidden="true"></div>
  <div class="wrap rv">
    <p class="eyebrow">[ Planes ]</p>
    <h2>El alcance, claro desde el inicio</h2>
    <p class="sub">Una implementación al inicio y una mensualidad que cubre operación, ajustes y soporte. El precio te lo damos en la llamada, según lo que necesites.</p>
    <div class="plan-grid glow-group" id="plan-grid"></div>
    <ul class="plan-notes" id="plan-notes"></ul>
  </div>
</section>
'''
page('automatizaciones','Automatizaciones','Un mensaje de WhatsApp se convierte en cita, pedido o visita: automatizaciones y agentes de IA para pymes.','Automatizaciones','Un mensaje se vuelve <span class="hl">cita, pedido o visita</span>','No montamos un chatbot genérico. Seguimos la conversación hasta que el trabajo queda hecho: el cupo tomado, el pedido armado, la visita agendada.',body,'0.84')

# ---------- Planes ----------
body=f'''<section class="sec sec-aurora">
  <div class="aurora a4" aria-hidden="true"></div>
  <div class="wrap rv">
    <p class="eyebrow">[ Planes ]</p>
    <h2>Un plan según el tamaño de tu negocio</h2>
    <p class="sub">Pagas una implementación al inicio y luego una mensualidad que cubre operación, ajustes y soporte. El precio te lo damos en la llamada, según lo que necesites.</p>
    <div class="plan-grid glow-group" id="plan-grid"></div>
    <ul class="plan-notes" id="plan-notes"></ul>
  </div>
</section>
'''+proceso
page('planes','Planes','Entrada, Inicia, Crece y Escala: planes mensuales de agentes de IA y automatizaciones según el tamaño de tu negocio.','Planes','Empieza pequeño, <span class="hl">crece</span> cuando quieras','Cuatro planes con implementación al inicio y una mensualidad. Sin permanencia mínima: subes de plan cuando lo necesites.',body,'0.84')

# ---------- Nosotros ----------
team=open(os.path.join(ROOT,'tools','partials','equipo.html')).read().strip()
body=f'''<section class="sec sec-dots">
  <div class="dots-bg" aria-hidden="true"></div>
  <div class="wrap rv">
    <p class="eyebrow">[ El equipo ]</p>
    <h2>Dos personas de producto detrás de tu proyecto</h2>
    <p class="sub">Diseñamos y construimos productos digitales en Latinoamérica. Ahora ponemos ese oficio al servicio de negocios que quieren crecer sin sumar trabajo manual.</p>
    {team}
  </div>
</section>
'''+proceso
page('nosotros','Nosotros','Diana Camila y Jorge Naranjo: dos personas de producto que diseñan y construyen agentes de IA y automatizaciones para pymes.','Nosotros','Hecho por gente de <span class="hl">producto</span>','Venimos de diseñar y construir productos digitales. Usamos ese oficio para que cada agente tenga sentido para tu negocio, no solo para la tecnología.',body,'0.84')
print('ok')
