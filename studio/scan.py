from film import page
from playwright.sync_api import sync_playwright
import re,json,subprocess
with sync_playwright() as p:
    b,g=page(p);best=[]
    for s in range(11,2600,11):
        g.goto('about:blank');g.goto(f'file:///home/claude/ep1/index.html#{s}')
        w=g.evaluate('DEF.pos.map(q=>q[TICKET0]+1)');mv=sum(a!=b for a,b in zip(w,w[1:]))/(len(w)-1)
        if w[-1] in(6,10,11) and len(set(w))>=10:best.append((mv,s,w))
    best.sort(reverse=True);mv,s,w=best[0];print(mv,s,w);b.close()
t=open('build.py').read();open('build.py','w').write(re.sub(r'^SEED=\d+',f'SEED={s}',t))
