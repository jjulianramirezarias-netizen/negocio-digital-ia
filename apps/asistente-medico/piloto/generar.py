"""Genera el piloto (piloto/index.html) a partir del prototipo. Correr: python3 generar.py"""
import re,pathlib
aqui=pathlib.Path(__file__).parent
h=(aqui/'../prototipo/index.html').read_text()
shim=(aqui/'shim.js').read_text()
# sin aviso de "abre en Chrome": en iPhone todos los navegadores sirven igual
h=re.sub(r"if\(!\(navigator\.userAgentData.*?document\.body\.prepend\(n\)\}","",h,flags=re.S)
movil="""<style>
[hidden]{display:none!important}
@media (max-width:700px){.intro{display:none}.wrap{display:block;padding:0;min-height:100dvh}
.phone{width:100%;height:100dvh;min-height:0;border:0;border-radius:0;box-shadow:none;padding-top:env(safe-area-inset-top)}
#portal{border-radius:0}.dock{padding-bottom:max(18px,env(safe-area-inset-bottom))}}
</style>"""
head="""<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Clara">
<meta name="theme-color" content="#0d6b66"><link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon.svg"><link rel="icon" href="icon.svg">
<style>body{margin:0}</style>"""
i=h.index('<script>\nwindow.addEventListener')
out=head+h[:i]+movil+'<script>'+shim+'</script>\n'+h[i:]+'</html>'
out=out.replace('<title>','</head><body><title>',1) if False else out
(aqui/'index.html').write_text(out)
print('ok',len(out)//1024,'KB')
