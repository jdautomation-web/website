# Herramienta de apoyo: arma las imágenes de la demo Don Hogar (requiere: pip install pillow numpy "rembg[cpu]").
# Prepara las imágenes de Don Hogar desde una carpeta de fuentes (miniaturas o PNG completos).
# Uso: python3 prep_dh.py <carpeta-fuente> <carpeta-salida>
import sys, os, glob
import numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
def find(name):
    for ext in ('png','jpg','jpeg','webp'):
        p=os.path.join(src,f'{name}.{ext}')
        if os.path.exists(p): return p
    raise SystemExit('falta '+name)
def bg_color(im):
    a=np.asarray(im.convert('RGB')).astype(np.float32)
    edge=np.concatenate([a[:6].reshape(-1,3),a[-6:].reshape(-1,3),a[:,:6].reshape(-1,3),a[:,-6:].reshape(-1,3)])
    return np.median(edge,axis=0)
# hero: recorte del bodegón con un modelo de segmentación (u2net); se trabaja a 1024 px de ancho
from rembg import remove, new_session
im=Image.open(find('hero')).convert('RGB')
im=im.resize((1024, round(im.height*1024/im.width)), Image.LANCZOS)
rgba=remove(im, session=new_session('u2net'))
bb=rgba.getbbox(); rgba=rgba.crop((max(0,bb[0]-8),max(0,bb[1]-8),min(rgba.width,bb[2]+8),min(rgba.height,bb[3]+8)))
if rgba.width<1400: rgba=rgba.resize((1400, round(rgba.height*1400/rgba.width)), Image.LANCZOS)
rgba.save(os.path.join(out,'hero.webp'),'WEBP',quality=86,method=6)
# productos: cuadrados 800 px, fondo crema tal cual
for n in ('olla','sabanas','toallas','jarra','cubiertos','almohada'):
    p=Image.open(find(n)).convert('RGB').resize((800,800),Image.LANCZOS)
    p.save(os.path.join(out,f'{n}.webp'),'WEBP',quality=82,method=6)
m=Image.open(find('mostrador')).convert('RGB'); m=m.resize((1600,round(m.height*1600/m.width)),Image.LANCZOS)
m.save(os.path.join(out,'mostrador.webp'),'WEBP',quality=80,method=6)
print('ok', rgba.size)
