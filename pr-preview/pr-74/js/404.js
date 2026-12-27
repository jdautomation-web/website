/* GitHub Pages usa un solo 404 para todo el sitio (en español). Si la dirección es de /en/, muestra el de inglés. */
if (/^\/en(\/|$)/.test(location.pathname)) location.replace('/en/404.html');
