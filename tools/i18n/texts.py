# Extrae y reemplaza textos de una página, bloque por bloque. Las etiquetas internas se cambian por
# marcas cortas (<1>…</1>, <2/>) para que la traducción no dependa del HTML.
import re
from bs4 import BeautifulSoup, NavigableString, Comment, Doctype
INLINE={'a','b','i','em','strong','small','span','br','s','time','svg','img','code','u','sup'}
SKIP={'script','style','svg','noscript'}
ATTRS=('alt','title','aria-label','placeholder','data-label','data-text')
letters=re.compile(r'[A-Za-zÁÉÍÓÚÑáéíóúñü]')
def direct_text(el): return any(isinstance(c,NavigableString) and not isinstance(c,Comment) and letters.search(c) for c in el.children)
def is_unit(el):
    if not direct_text(el): return False
    return all(d.name in INLINE or d.find_parent('svg') is not None for d in el.find_all(True))
def pack(el):
    tags=[]
    def go(n):
        out=''
        for c in n.children:
            if isinstance(c,Comment): continue
            if isinstance(c,NavigableString): out+=str(c); continue
            tags.append(c); k=len(tags)
            if c.name in ('svg','img','br') or not letters.search(c.get_text()): out+=f'<{k}/>'
            else: out+=f'<{k}>{go(c)}</{k}>'
        return out
    return re.sub(r'\s+',' ',go(el)).strip(), tags
def unpack(el,txt,tags):
    lead=re.match(r'\s*',el.decode_contents()).group(0); 
    toks=re.split(r'(</?\d+/?>)',txt)
    used={}
    for t in tags: pass
    keep={k:t for k,t in enumerate(tags,1)}
    leaf={k for k in keep if re.search(rf'<{k}/>',txt)}
    for k,t in keep.items():
        t.extract()
    for k,t in keep.items():
        if k not in leaf: t.clear()
    el.clear(); stack=[el]
    for t in toks:
        m=re.fullmatch(r'<(/?)(\d+)(/?)>',t)
        if not m:
            if t: stack[-1].append(NavigableString(t))
        elif m[1]: stack.pop()
        else:
            n=keep[int(m[2])]; stack[-1].append(n)
            if not m[3]: stack.append(n)
def units(root):
    for el in list(root.find_all(True)):
        if el.name in SKIP or el.find_parent(list(SKIP)): continue
        if el.decomposed: continue
        yield el
def walk(root,fn):
    """fn(texto)->traducción o None. Recorre bloques y atributos."""
    def rec(el):
        if el.name=='svg':  # mapas y dibujos: solo su descripción (los nombres de barrios no se traducen)
            v=el.get('aria-label')
            if v: el['aria-label']=fn(v) or v
            for t in el.find_all('text'):
                if t.string and t.string.strip()=='CERROS': t.string=fn('CERROS')
            return
        if el.name in SKIP: return
        for a in ATTRS:
            v=el.get(a)
            if v and letters.search(v):
                r=fn(re.sub(r'\s+',' ',v).strip())
                if r: el[a]=r
        if is_unit(el):
            for d in el.find_all(True):
                for a in ATTRS:
                    v=d.get(a)
                    if v and letters.search(v):
                        r=fn(re.sub(r'\s+',' ',v).strip())
                        if r: d[a]=r
            t,tags=pack(el); r=fn(t)
            if r is not None and r!=t: unpack(el,r,tags)
            return
        for c in list(el.children):
            if isinstance(c,(Comment,Doctype)): continue
            if isinstance(c,NavigableString):
                if letters.search(c):
                    s=str(c); t=re.sub(r'\s+',' ',s).strip(); r=fn(t)
                    if r: c.replace_with(NavigableString(re.match(r'\s*',s)[0]+r+re.search(r'\s*$',s)[0]))
            else: rec(c)
    rec(root)
