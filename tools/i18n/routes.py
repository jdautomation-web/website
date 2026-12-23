# Direcciones en inglés de cada página en español (sin barra final). Un solo lugar para todo el sitio.
EN={
 '':'','soluciones':'solutions','soluciones/consultorios':'solutions/clinics','soluciones/inmobiliarias':'solutions/real-estate',
 'soluciones/tiendas':'solutions/stores','soluciones/procesos-internos':'solutions/internal-processes',
 'casos':'use-cases','automatizaciones':'automations','demos':'demos','planes':'pricing','nosotros':'about','privacidad':'privacy',
 'guias':'guides','guias/agendar-citas-consultorio-whatsapp':'guides/clinic-appointments-whatsapp',
 'guias/agente-de-ia-o-chatbot':'guides/ai-agent-or-chatbot','guias/que-automatizar-primero-pyme':'guides/what-to-automate-first',
 'demos/piel-clara':'demos/piel-clara','demos/don-hogar':'demos/don-hogar','demos/casa-norte':'demos/casa-norte',
}
def en_slug(s):
    if s not in EN: raise SystemExit(f'Falta la dirección en inglés de «{s}» en tools/i18n/routes.py')
    return EN[s]
