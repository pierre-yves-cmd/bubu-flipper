"""Generate the three static camera layers from the archived Three.js scene."""
from pathlib import Path
from base64 import b64decode
from playwright.sync_api import sync_playwright

html = Path('v4/index.html').read_text().replace('requestAnimationFrame(frame)','')
scene = Path('v4/table.js').read_text().replace('renderer.render(scene,camera)', '''
  for(const item of [...bats,wind,gate,plunger,...marbles.flatMap(m=>[m.ball,m.shadow])])item.visible=false
  renderer.render(scene,camera)
''')
html = html.replace('<script src="../vendor/three.min.js"></script>', '<script>'+Path('vendor/three.min.js').read_text()+'</script>').replace('<script src="table.js"></script>', '<script>'+scene+'</script>')
html = html.replace('if(active)lamp','if(false)lamp')
html = html[:html.index(' for(let i=0;i<3;i++){oval(149')] + html[html.index(' for(let [x,y,X,Y,r,k] of walls)'):]
html = html[:html.rindex(' for(let i=0;i<3;i++){\n  let x=161')] + html[html.index(' oval(64,275'):]
html = html[:html.index(' for(let i=0;i<7;i++)line(376')] + html[html.index(' points.textContent='):]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--enable-unsafe-swiftshader'])
    page=browser.new_page()
    page.on('pageerror',lambda e: print(e))
    page.set_content(html)
    for i,angle in enumerate([25,30,35]):
        data=page.evaluate("""i=>{
          quality.selectedIndex=2; quality.onchange();angle.selectedIndex=i
          step();draw();renderTable()
          return view.toDataURL('image/webp',.96).split(',')[1]
        }""",i)
        Path(f'assets/night-{angle}.webp').write_bytes(b64decode(data))
