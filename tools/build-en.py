# Genera la versión en inglés (/en/) a partir de las páginas en español ya construidas.
# Lo llama tools/build-pages.py al final; también corre solo:  python3 tools/build-en.py
#
#   tools/i18n/en.json    — traducciones {español: inglés}. <1>…</1> y <2/> marcan etiquetas internas (enlaces, negritas, íconos)
#   tools/i18n/routes.py  — direcciones en inglés
#   js/i18n.en.js         — textos que escribe el JavaScript
#
# Si cambia un texto en español y no tiene traducción, se detiene y muestra la lista de lo que falta:
# así nunca se publica una página a medias. Los precios («USD 99») no cuentan: se copian del español.
import json, os, re, subprocess, sys, posixpath as pp
from bs4 import BeautifulSoup, Comment
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0,os.path.join(ROOT,'tools'))
from i18n.texts import walk, letters
from i18n.routes import EN, en_slug
SITE='https://jdagents.online/'
R=lambda *a: os.path.join(ROOT,*a)
rd=lambda *a: open(R(*a),encoding='utf-8').read()

USD=re.compile(r'USD (\d[\d.]*\d|\d)')
norm=lambda s: USD.sub('USD #',s)
RAW=json.load(open(R('tools','i18n','en.json'),encoding='utf-8'))
DIC={norm(k):norm(v) for k,v in RAW.items()}
missing={}; used=set(); where=''
def tr(t):
    k=norm(t)
    if k not in DIC: missing.setdefault(t,where); return t
    used.add(k); nums=iter(USD.findall(t))
    return re.sub('USD #',lambda m:'USD '+next(nums).replace('.',','),DIC[k])

IMG={'assets/og/jd-agents.jpg':'assets/og/jd-agents-en.jpg'}
IMG.update({f'assets/cards/demo-{d}.webp':f'assets/cards/demo-{d}-en.webp' for d in ('piel-clara','don-hogar','casa-norte')})

def en_path(p):
    """Ruta desde la raíz: página -> su par en /en/; recurso -> el mismo (o su imagen en inglés)."""
    base=re.sub(r'/?index\.html$','',p).rstrip('/')
    if base=='.': base=''
    if base in EN: return ('en/'+EN[base]).rstrip('/')+'/'
    return IMG.get(p,p)
def en_url(u):
    if not u.startswith(SITE): return u
    path,h=(u[len(SITE):].split('#')+[''])[:2]
    if u in (SITE+'#org',): return u
    return SITE+en_path(path)+('#'+h if h else '')

def link(v,src_dir,out_dir):
    if re.match(r'(https?:|mailto:|tel:|data:|#)',v):
        return v.replace('Hola%2C%20quiero%20cotizar%20el%20plan%20Escala%20de%20JD%20Agents','Hi%2C%20I%27d%20like%20a%20quote%20for%20the%20JD%20Agents%20Scale%20plan')
    m=re.match(r'([^?#]*)(.*)',v); path,rest=m[1],m[2]
    if path.startswith('/'): return '/'+en_path(path[1:])+rest
    full=pp.normpath(pp.join(src_dir,path)) if path else src_dir
    if path.endswith('/') or path in ('.','..',''): full=('' if full=='.' else full)
    if re.match(r'en(/|$)',full):  # selector: se resuelve aparte
        return v
    t=en_path(full); rel=pp.relpath(t or '.',out_dir or '.')
    return (rel+'/' if t.endswith('/') or not t else rel)+rest

def ld(o,key=None):
    if isinstance(o,dict): return {k:(v if k in ('@context','@type') else ld(v,k)) for k,v in o.items()}
    if isinstance(o,list): return [ld(x,key) for x in o]
    if isinstance(o,str):
        if key=='inLanguage': return 'en'
        if key=='@id' and o==SITE+'#web': return SITE+'en/#web'
        if o.startswith('http'): return o if key in ('logo','@id') or o in ('https://schema.org',) or (key=='url' and o==SITE) else en_url(o)
        if key in ('email','telephone','priceCurrency','unitCode','datePublished','dateModified','priceValidUntil') or not letters.search(o) or o=='JD Agents': return o
        return tr(o)
    return o
def faq(soup):
    out=[]
    for d in soup.select('details.qa'):
        out.append({"@type":"Question","name":d.summary.span.get_text(),"acceptedAnswer":{"@type":"Answer","text":d.p.get_text()}})
    return out

def convert(src,out):
    global where
    where=src; sdir,odir=pp.dirname(src),pp.dirname(out)
    s=BeautifulSoup(rd(src),'html.parser')
    for c in s.find_all(string=lambda x:isinstance(x,Comment)): c.extract()
    s.html['lang']='en'
    s.title.string=tr(s.title.string.strip())
    for m in s.head.find_all('meta'):
        k=m.get('name') or m.get('property') or ''
        if k in ('description','og:title','og:description','og:image:alt'): m['content']=tr(re.sub(r'\s+',' ',m['content']).strip())
        elif k=='og:locale': m['content']='en_US'
        elif k in ('og:url','og:image'): m['content']=en_url(m['content'])
    can=s.find('link',rel='canonical')
    if can: can['href']=en_url(can['href'])
    # selector de idioma: se voltea
    back=pp.relpath(sdir or '.',odir)+'/' if not src.endswith('404.html') else '/'
    box=s.select_one('.lang')
    if box:
        box['aria-label']='Language'; box.clear()
        a=s.new_tag('a',href=back,hreflang='es',lang='es'); a['aria-label']='ES, Español'; a.string='ES'
        b=s.new_tag('span'); b['aria-current']='true'; b.string='EN'; box.append(a); box.append(b)
    r=s.select_one('.jd-lang')
    if r: r['href']=back; r['hreflang']=r['lang']='es'; r['aria-label']='ES, Español'; r.string='ES'
    walk(s.body,lambda t: t if t in ('ES','EN','EN, English','ES, Español','Language') else tr(t))
    for el in s.find_all(True):
        if el.name=='link' and el.get('rel')==['alternate'] or el.name=='link' and el.get('rel')==['canonical']: continue
        if el.find_parent(class_='lang') or 'jd-lang' in (el.get('class') or []): continue
        for a in ('href','src'):
            if el.get(a): el[a]=link(el[a],sdir,odir)
        if el.get('srcset'): el['srcset']=', '.join(' '.join([link(p.split()[0],sdir,odir)]+p.split()[1:]) for p in el['srcset'].split(','))
        if el.name=='script' and (el.get('src') or '').split('?')[0].endswith(('js/plans.data.js','piel-clara/js/data.js')):
            el['src']=el['src'].replace('.js?','.en.js?')
    for t in s.find_all('script',type='application/ld+json'):
        d=json.loads(t.string)
        for n in d.get('@graph',[d]):
            if n.get('@type')=='FAQPage': n['mainEntity']=None
        d=ld(d)
        for n in d.get('@graph',[d]):
            if n.get('@type')=='FAQPage': n['mainEntity']=faq(s)
        t.string=json.dumps(d,ensure_ascii=False)
    # el diccionario va antes que los demás scripts del cuerpo
    first=s.body.find('script',src=True)
    first.insert_before(s.new_tag('script',src=link(pp.relpath('js/i18n.en.js',sdir or '.')+'?v=20270172',sdir,odir) if not src.endswith('404.html') else '/js/i18n.en.js?v=20270172'),'\n')
    if src=='404.html':
        x=s.head.find('script',src=re.compile('404.js')); x and x.extract()
    html=re.sub(r'\n\s*\n+','\n',str(s))
    os.makedirs(os.path.dirname(R(out)),exist_ok=True); return out,html

def data(js,glob,out,fix=lambda s:s):
    """Archivo de datos .js -> su copia en inglés, con las mismas claves."""
    global where
    where=js
    names=json.loads(subprocess.run(['node','-e','global.window={};require(process.argv[1]);console.log(JSON.stringify(window))',R(js)],capture_output=True,text=True,check=True).stdout)
    def go(o,k=None):
        if isinstance(o,dict): return {a:go(b,a) for a,b in o.items()}
        if isinstance(o,list): return [go(x,k) for x in o]
        if isinstance(o,str) and letters.search(o) and k not in ('id','status','until'): return fix(o) if k=='avatar' else tr(o)
        return o
    return out,'/* Generado por tools/build-en.py desde '+js+'. No lo edites a mano. */\n'+''.join(f'window.{n} = {json.dumps(go(v),ensure_ascii=False,indent=2)};\n' for n,v in names.items())

files=[convert((s+'/' if s else '')+'index.html','en/'+(e+'/' if e else '')+'index.html') for s,e in EN.items()]
files.append(convert('404.html','en/404.html'))
files.append(data('js/plans.data.js',None,'js/plans.data.en.js'))
files.append(data('demos/piel-clara/js/data.js',None,'demos/piel-clara/js/data.en.js',lambda a:'../../../demos/piel-clara/'+a))
if missing:
    json.dump(missing,open('/tmp/faltan.json','w'),ensure_ascii=False,indent=1)
    print(f'Faltan {len(missing)} traducciones en tools/i18n/en.json. No se escribió la versión en inglés:')
    for t,w in missing.items(): print(f'  [{w}] {t}')
    sys.exit(1)
for p,h in files: open(R(p),'w',encoding='utf-8').write(h)
extra=[k for k in RAW if norm(k) not in used]
if extra: print(len(extra),'traducciones que ya no se usan:',*extra[:20],sep='\n  ')
print('inglés ok:',len(files),'archivos')
