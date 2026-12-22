# Arma las imágenes de las tres demos a partir de las fuentes (vistas previas o PNG completos de Figma).
# Uso, desde la raíz del repo:  python3 tools/prep-demo-images.py <carpeta-fuente>
# La carpeta fuente lleva subcarpetas dh/, cn/ y pc/ con los nombres de abajo (.png, .jpg o .webp).
# Requiere: pip install pillow
import os, sys
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SETS = {
    'dh': ('demos/don-hogar/assets/img', {'olla': (900, 900), 'sabanas': (900, 900), 'toallas': (900, 900), 'jarra': (900, 900),
            'cubiertos': (900, 900), 'almohada': (900, 900), 'mostrador': (1536, None)}),
    'cn': ('demos/casa-norte/assets/img', {'edificio': (1024, 1280), 'usaquen': (1280, 960), 'cedritos': (1280, 960), 'chapinero': (1280, 960)}),
    'pc': ('demos/piel-clara/assets/img', {'productos': (1280, 960), 'recepcion': (1280, 960), 'tratamiento': (1280, 960)}),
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
