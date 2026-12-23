/* Fondo vivo de JD Agents: cintas de vidrio, hilos y partículas en WebGL.
   Lo dibuja la tarjeta gráfica, a resolución reducida y máximo 40 cuadros por segundo.
   Cada lienzo se detiene fuera de pantalla, con la pestaña oculta o con "reducir movimiento".
   Sin tarjeta gráfica (el procesador tendría que dibujarlo y trabaría la página) o sin WebGL, el lienzo recibe .gl-off y el CSS muestra la imagen fija. */
(function () {
var rm = window.matchMedia('(prefers-reduced-motion: reduce)');
var pxCtx = null;
function colorPixel(css) {
  if (!pxCtx) { var c = document.createElement('canvas'); c.width = c.height = 1; pxCtx = c.getContext('2d', { willReadFrequently: true }); }
  pxCtx.clearRect(0, 0, 1, 1); pxCtx.fillStyle = '#000'; pxCtx.fillStyle = css; pxCtx.fillRect(0, 0, 1, 1);
  var d = pxCtx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2]];
}
function makeGL(cv) {


var gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
if (!gl) { cv.classList.add('gl-off'); return null; }
var info = gl.getExtension('WEBGL_debug_renderer_info'), engine = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(engine)) { cv.classList.add('gl-off'); return null; }
var fixed = cv.getAttribute('data-theme');
function isDark() { return (fixed || document.documentElement.getAttribute('data-theme')) === 'dark' ? 1 : 0; }
var dark = isDark();
var cyF = parseFloat(cv.getAttribute('data-cy') || '0.66');
var amp = parseFloat(cv.getAttribute('data-amp') || '1');
var shape = cv.getAttribute('data-shape') === 'lens' ? 1 : 0;
var seed = cv.getAttribute('data-seed');
var bgVar = cv.getAttribute('data-bg');
// Los colores salen de las variables de css/home.css (--c-*), así que cambiar la paleta allí cambia también este fondo.
var PAL = { CM: 'c-mint', CS: 'c-sage', CI: 'c-mist', CG: 'c-glint', CW: 'c-warm', CX: 'c-white', F1: 'c-fx-1', F2: 'c-fx-2', F3: 'c-fx-3' };
function cssColor(name) {
  // El navegador puede devolver rgb(...) o color(srgb ...) (variables hechas con color-mix):
  // se pinta un píxel con ese color y se lee, así cualquier formato queda en RGB.
  var probe = document.createElement('span'); probe.style.color = 'var(--' + name + ')'; probe.hidden = true; document.body.appendChild(probe);
  var css = getComputedStyle(probe).color; probe.remove();
  var px = colorPixel(css);
  return [px[0] / 255, px[1] / 255, px[2] / 255];
}
function paintBg() {
  Object.keys(PAL).forEach(function (u) { var c = cssColor(PAL[u]); gl.uniform3f(U[u], c[0], c[1], c[2]); });
  if (!bgVar) { gl.uniform1f(U.OP, 0); return; }
  var b = cssColor(bgVar); gl.uniform3f(U.BG, b[0], b[1], b[2]); gl.uniform1f(U.OP, 1);
}
var vs = 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
var fs = [
'#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
'uniform vec2 R;uniform float T;uniform vec2 M;uniform float I;uniform float D;uniform float CY;uniform float A;uniform float V;uniform float P;uniform vec3 BG;uniform float OP;uniform vec3 CM;uniform vec3 CS;uniform vec3 CI;uniform vec3 CG;uniform vec3 CW;uniform vec3 CX;uniform vec3 F1;uniform vec3 F2;uniform vec3 F3;varying vec2 v;',
'float h(float n){return fract(sin(n)*43758.5453);}',
'float by(float x,float i,float cy){float r1=h(i*7.1+.3),r2=h(i*3.7+1.),r3=h(i*5.3+2.);',
'float ev=mix(1.,pow(max(sin(3.14159*x/R.x),0.),1.4),P);float a1=mix(40.,80.,r1)*mix(1.35,1.,D)*A*ev;float y=cy+(i-3.)*16.*A*ev+a1*sin(x*mix(.0022,.0042,r2)+T*mix(.12,.26,r3)+r1*6.28)+mix(14.,34.,r2)*A*ev*sin(x*mix(.005,.009,r1)-T*mix(.15,.35,r1)+r3*6.28);',
'float u=x/R.x-.5;y-=u*u*min(R.y,900.)*.42*mix(.7,1.3,r3)*(1.-P);float dx=x-M.x;y+=exp(-dx*dx/90000.)*(M.y-y)*.32*I;return y;}',
'void main(){vec2 p=vec2(v.x*R.x,(1.-v.y)*R.y);float cy=R.y*CY;',
'if(abs(p.y-cy)>R.y*.55+140.){gl_FragColor=OP>.5?vec4(BG,1.):vec4(0.);return;}',
'vec3 c=vec3(0.);float al=0.;',
'if(D<.5){for(int s=0;s<3;s++){float fs=float(s);vec2 q=vec2(R.x*(.2+fs*.3)+sin(T*.2+fs)*60.,cy+120.*A);float dd=length(p-q);float sa=.2*exp(-dd*dd/(2.*130.*130.));vec3 sc=OP>.5?(fs<1.5?mix(CM,CG,.5):mix(CG,CI,.5)):(fs<.5?F1:(fs<1.5?F2:F3));sa*=OP>.5?.6:1.;c=sc*sa+c*(1.-sa);al=sa+al*(1.-sa);}}',
'for(int k=0;k<7;k++){float i=float(k);float y=by(p.x,i,cy);float r4=h(i*9.2+3.);',
'float hw=mix(26.,62.,r4)*mix(1.45,1.,D)*A*(.25+.75*abs(cos(p.x*mix(.002,.005,r4)+T*mix(.1,.25,r4)+r4*6.28)))*(1.+V*.3)*mix(1.,.15+.85*pow(max(sin(3.14159*p.x/R.x),0.),1.2),P);',
'float d=p.y-y;float ins=smoothstep(hw+1.2,hw-1.2,abs(d));float tn=clamp(d/hw*.5+.5,0.,1.);',
'vec3 fc;float fa;if(D>.5){fc=mix(mix(CM,CI,.4),CS,tn);fa=mix(.13,.05,tn);}else{fc=mix(CX,CS,tn);fa=mix(.5,.4,tn)*(1.-.6*P);float st=.5+.5*cos(tn*37.7);fc=mix(fc,CX,.4*smoothstep(.85,1.,st));}',
'float fA=fa*ins;c=fc*fA+c*(1.-fA);al=fA+al*(1.-fA);',
'float et=exp(-(d+hw)*(d+hw)/2.),eb=exp(-(d-hw)*(d-hw)/2.);',
'float ea=D>.5?.42*et:.95*et;vec3 ec=D>.5?CG:CX;c=ec*ea+c*(1.-ea);al=ea+al*(1.-ea);',
'float ba=(D>.5?.25:.38)*eb;vec3 bc=D>.5?CM:CS;c=bc*ba+c*(1.-ba);al=ba+al*(1.-ba);}',
'vec3 ad=vec3(0.);',
'for(int k=0;k<10;k++){float j=float(k);float rb=mod(j,7.);float of=mix(-26.,26.,h(j*4.3+5.))*A*mix(1.,pow(max(sin(3.14159*p.x/R.x),0.),1.4),P);float ta=mix(.25,.7,h(j*2.1+7.));',
'float y=by(p.x,rb,cy)+of+sin(p.x*.01+T*.6+of)*6.;float d=p.y-y;float gd=(D>.5&&mod(j,3.)<1.5)?1.:0.;',
'vec3 tc=D>.5?mix(mix(CG,CM,.3),mix(CW,CX,.25),gd):CS;',
'float ln=exp(-d*d/1.5)*ta*.9+exp(-d*d/22.)*ta*.2;',
'float s=p.x*.02-T*mix(.4,1.,h(j))*(1.+V*2.);float ce=floor(s);float fr=fract(s);float on=step(.55,h(ce*3.1+j*7.));float dx=(fr-h(ce*1.7+j*13.))*50.;float sd=dx*dx+d*d;float sp=on*(exp(-sd/2.6)+exp(-sd/45.)*.28);',
'if(D>.5){ad+=tc*ln+mix(CG,mix(CW,CX,.5),gd)*sp;}else{float la=ln*.6;c=tc*la+c*(1.-la);al=la+al*(1.-la);float wa=clamp(sp,0.,1.)*.9;c=CX*wa+c*(1.-wa);al=wa+al*(1.-wa);}}',
'float md=length(p-M);ad+=CM*.16*I*exp(-md*md/45000.);',
'c+=ad;al=clamp(max(al,max(c.r,max(c.g,c.b))),0.,1.);c=min(c,vec3(al));gl_FragColor=OP>.5?vec4(BG*(1.-al)+c,1.):vec4(c,al);}'
].join('\n');
function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; } return s; }
var pr = gl.createProgram(), s1 = sh(gl.VERTEX_SHADER, vs), s2 = sh(gl.FRAGMENT_SHADER, fs);
if (!s1 || !s2) { cv.classList.add('gl-off'); return null; }
gl.attachShader(pr, s1); gl.attachShader(pr, s2); gl.linkProgram(pr);
if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.classList.add('gl-off'); return null; }
gl.useProgram(pr);
var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
var loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
var U = {}; ['R', 'T', 'M', 'I', 'D', 'CY', 'A', 'V', 'P', 'BG', 'OP', 'CM', 'CS', 'CI', 'CG', 'CW', 'CX', 'F1', 'F2', 'F3'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
gl.uniform1f(U.D, dark); gl.uniform1f(U.CY, cyF); gl.uniform1f(U.A, amp); gl.uniform1f(U.P, shape); paintBg();
var slow = 0, low = 1, frozen = false;
var W = 0, H = 0, SC = 1, fixedSC = cv.getAttribute('data-scale');
function size() { var b = cv.getBoundingClientRect(); W = b.width; H = b.height;
  if (fixedSC) SC = parseFloat(fixedSC); else { var dpr = Math.min(window.devicePixelRatio || 1, 2); SC = Math.max(0.75, Math.min(dpr, Math.sqrt(1800000 / Math.max(1, W * H)))); } SC *= low; cv.width = Math.max(1, Math.round(W * SC)); cv.height = Math.max(1, Math.round(H * SC)); gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.R, W, H); }
size();
var ro = window.ResizeObserver ? new ResizeObserver(function () { size(); rect = null; }) : null; if (ro) ro.observe(cv);
function dirty() { rect = null; } window.addEventListener('scroll', dirty, { passive: true }); window.addEventListener('resize', dirty);
var host = cv.closest('[data-gl-host]') || cv.parentElement;
var m = { x: -9999, y: 0, tx: -9999, ty: 0, i: 0, v: 0 };
var rect = null; function box() { if (!rect) rect = cv.getBoundingClientRect(); return rect; }
function pm(e) { var b = box(); var nx = e.clientX - b.left, ny = e.clientY - b.top; if (m.tx > -999) m.v = Math.min(1, m.v + Math.hypot(nx - m.tx, ny - m.ty) / 500); m.tx = nx; m.ty = ny; kick(); }
function pl() { m.tx = -9999; }
host.addEventListener('pointermove', pm, { passive: true }); host.addEventListener('pointerleave', pl);
var touch = { on: false, t: 0 };
function tm(e) { var p = e.touches && e.touches[0]; if (!p) return; var b = box(); m.tx = p.clientX - b.left; m.ty = p.clientY - b.top; m.v = Math.min(1, m.v + 0.15); touch.on = true; touch.t = performance.now(); kick(); }
host.addEventListener('touchstart', tm, { passive: true }); host.addEventListener('touchmove', tm, { passive: true });
var lastY = window.scrollY;
function sc() { var dy = Math.abs(window.scrollY - lastY); lastY = window.scrollY; if (running) m.v = Math.min(1, m.v + dy / 600); }
window.addEventListener('scroll', sc, { passive: true });
var idle = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
var t = seed ? parseFloat(seed) : 6 + Math.random() * 20, last = 0, raf = 0, running = false, visible = true, idle = 0;
function draw() {
if (idle && (!touch.on || performance.now() - touch.t > 2500)) { touch.on = false; m.tx = W * (0.5 + 0.38 * Math.sin(t * 0.35)); m.ty = H * cyF + H * 0.12 * Math.sin(t * 0.6 + 1.3); }
if (m.tx > -999) { if (m.x < -999) { m.x = m.tx; m.y = m.ty; } m.x += (m.tx - m.x) * 0.1; m.y += (m.ty - m.y) * 0.1; }
m.i += ((m.tx > -999 ? 1 : 0) - m.i) * 0.05; m.v *= 0.94;
gl.uniform1f(U.T, t % 3000); gl.uniform2f(U.M, m.x, m.y); gl.uniform1f(U.I, m.i); gl.uniform1f(U.V, m.v);
gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
function frame(ts) {
if (!running) return;
raf = requestAnimationFrame(frame);
if (last && ts - last < 1000 / 40) return;
/* Equipo lento: si los cuadros tardan más de 90 ms, baja la resolución una vez; si sigue lento, deja la imagen quieta */
if (last) { slow = ts - last > 90 ? slow + (ts - last > 400 ? 5 : 1) : Math.max(0, slow - 1); if (slow > 12) { slow = 0; if (low < 1) { stop(); frozen = true; return; } low = 0.5; size(); } }
var dt = last ? Math.min(ts - last, 60) : 16; last = ts;
t += dt / 1000; draw();
}
function want() { return !frozen && visible && !document.hidden && !rm.matches; }
function start() { if (running || !want()) return; running = true; last = 0; raf = requestAnimationFrame(frame); }
function stop() { running = false; cancelAnimationFrame(raf); }
function kick() { if (!running) start(); }
draw();
cv.classList.add('gl-on');
var io = window.IntersectionObserver ? new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); else stop(); }, { rootMargin: '100px' }) : null;
if (io) io.observe(cv); else start();
cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); stop(); cv.classList.add('gl-off'); });
var api = { theme: function () { dark = isDark(); gl.uniform1f(U.D, dark); paintBg(); draw(); }, sync: function () { if (want()) start(); else { stop(); draw(); } }, destroy: function () { stop(); if (io) io.disconnect(); if (ro) ro.disconnect(); host.removeEventListener('pointermove', pm); host.removeEventListener('pointerleave', pl); host.removeEventListener('touchstart', tm); host.removeEventListener('touchmove', tm); window.removeEventListener('scroll', sc); window.removeEventListener('scroll', dirty); window.removeEventListener('resize', dirty); } };
return api;

}
function init() {
var list = [];
// Cada lienzo crea su contexto WebGL recién cuando se acerca a la pantalla
var near = window.IntersectionObserver ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; near.unobserve(e.target); var g = makeGL(e.target); if (g) list.push(g); }); }, { rootMargin: '400px 0px' }) : null;
document.querySelectorAll('canvas.gl-ribbons').forEach(function (cv) { if (rm.matches) { return; } if (near) near.observe(cv); else { var g = makeGL(cv); if (g) list.push(g); } });
var sync = function () { list.forEach(function (g) { g.sync(); }); };
if (rm.addEventListener) rm.addEventListener('change', function () { if (!list.length && !rm.matches) { document.querySelectorAll('canvas.gl-ribbons').forEach(function (cv) { var g = makeGL(cv); if (g) list.push(g); }); } sync(); });
document.addEventListener('visibilitychange', sync);
new MutationObserver(function () { list.forEach(function (g) { g.theme(); }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
