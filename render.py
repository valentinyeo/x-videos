import sys,base64,pathlib
from playwright.sync_api import sync_playwright
n,mode=sys.argv[1:3];d=pathlib.Path(__file__).parent
G='https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=block'
html=f'<!doctype html><link rel=stylesheet href="{G}"><body><script>{(d/"kit.js").read_text()}\n{(d/(n+".js")).read_text()}</script>'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.set_content(html,wait_until='networkidle')
    assert all(pg.evaluate("async()=>{await Promise.all(F.map(f=>document.fonts.load(f)));return F.map(f=>[...document.fonts].some(x=>x.status=='loaded'&&f.startsWith(x.weight)))}")),'font missing'
    J="t=>{render(t);return cv.toDataURL('image/jpeg',.96).slice(23)}"
    if mode=='stills':
        for t in sys.argv[3:]: (d/f'{n}-{t}.jpg').write_bytes(base64.b64decode(pg.evaluate(J,float(t))))
    else:
        (d/f'f-{n}').mkdir(exist_ok=True)
        for i in range(int(sys.argv[3]),int(sys.argv[4])): (d/f'f-{n}'/f'{i:04d}.jpg').write_bytes(base64.b64decode(pg.evaluate(J,i/30)))
    o=pg.evaluate('[...new Set(over)]');assert not errs,errs
    if o: print(n,'TEXT TOO WIDE',o)
    b.close()
