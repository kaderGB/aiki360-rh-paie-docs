import json,re,pathlib
ic=json.load(open('icons-fluent.json'))
D=pathlib.Path('/home/claude/fluenticons/node_modules/@fluentui/svg-icons/icons')
for k,n in [('sun','weather_sunny_16_filled'),('moon','weather_moon_16_filled')]:
  ic[k]=(D/(n+'.svg')).read_text().strip().replace('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">','<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" fill="currentColor">')
s=open('shell.html').read()
s=s.replace('<span class="su">SUN</span><span class="mo">MOON</span>','<span class="su"></span><span class="mo"></span>')
s=s.replace("ths.querySelector('.su').innerHTML=I('lightbulb');ths.querySelector('.mo').innerHTML=I('star-filled')||I('star');","ths.querySelector('.su').innerHTML=I('sun');ths.querySelector('.mo').innerHTML=I('moon');")
s=s.replace("  $$('.nv').forEach(a=>a.toggleAttribute('aria-current',a.dataset.id===p.id)||a.removeAttribute('aria-current'));\n  $$('.nv').forEach(a=>{if(a.dataset.id===p.id)a.setAttribute('aria-current','page')});","  $$('.nv').forEach(a=>{if(a.dataset.id===p.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});")
for m in set(re.findall(r'\{\{([a-z-]+)\}\}',s)): s=s.replace('{{'+m+'}}',ic[m])
s=s.replace('__ICONS__',json.dumps(ic,ensure_ascii=False)).replace('__CONTENT__',open('content.js').read())
s=s.replace('</body>','<!-- Icônes : Fluent UI System Icons de Microsoft (licence MIT). -->\n</body>')
open('index.html','w').write(s);print(len(s)//1024,'Ko')
