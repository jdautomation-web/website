# Arma las imágenes de las tres demos a partir de las fuentes (vistas previas o PNG completos de Figma).
# Uso, desde la raíz del repo:  python3 tools/prep-demo-images.py <carpeta-fuente>
# La carpeta fuente lleva subcarpetas dh/, cn/ y pc/ con los nombres de abajo (.png, .jpg o .webp).
# Requiere: pip install pillow
import os, sys
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SETS = {
    'dh': ('demos/don-hogar/assets/img', {'olla': (800, 800), 'sabanas': (800, 800), 'toallas': (800, 800), 'jarra': (800, 800),
            'cubiertos': (800, 800), 'almohada': (800, 800), 'mostrador': (1600, None)}),
    'cn': ('demos/casa-norte/assets/img', {'edificio': (800, 1000), 'usaquen': (1024, 768), 'cedritos': (1024, 768), 'chapinero': (1024, 768)}),
    'pc': ('demos/piel-clara/assets/img', {'productos': (1024, 768), 'recepcion': (1024, 768), 'tratamiento': (1024, 768)}),
}
src = sys.argv[1]
for key, (out, names) in SETS.items():
    os.makedirs(os.path.join(ROOT, out), exist_ok=True)
    for name, (w, h) in names.items():
        path = next((os.path.join(src, key, f'{name}.{e}') for e in ('png', 'jpg', 'jpeg', 'webp') if os.path.exists(os.path.join(src, key, f'{name}.{e}'))), None)
        if not path: print('falta', key, name); continue
        im = Image.open(path).convert('RGB')
        im = im.resize((w, h if h else round(im.height * w / im.width)), Image.LANCZOS)
        im.save(os.path.join(ROOT, out, f'{name}.webp'), 'WEBP', quality=84, method=6)
        print('ok', out, name)
