SEED=2387
import json,soundfile as sf,numpy as np
T={'g1':.35,'g2':3.25,'g3':7.0,'b1':10.65,'b2':12.35,'g4':15.95};ENV={}
for k,t in T.items():
    a,sr=sf.read(f'wav/{k}.wav');h=sr//30;e=np.array([np.sqrt((a[i:i+h]**2).mean()) for i in range(0,len(a),h)]);e=np.clip(e/np.percentile(e,92),0,1)
    e=np.convolve(np.pad(e,1,'edge'),[.2,.6,.2],'valid');ENV[k]=dict(t=t,d=len(a)/sr,env=[round(float(x),3) for x in e])
    print(k,t,round(t+len(a)/sr,2))
json.dump(ENV,open('env.json','w'))
html='<!doctype html><meta charset=utf-8><style>@font-face{font-family:Baloo;src:url(baloo.woff2)}body{margin:0}</style><canvas id=c width=1080 height=1920></canvas><script>const ENV='+json.dumps(ENV)+';const DEFSEED=+(location.hash.slice(1)||'+str(SEED)+'),TICKET0=6;</script><script src=chars.js></script><script src=scenes.js></script><script src=defi2.js></script><script>const C=c.getContext("2d");function fr(v,t){C.setTransform(1,0,0,1,0,0);C.globalAlpha=1;C.clearRect(0,0,1080,1920);({ep1,defi,defi2})[v](C,t);return c.toDataURL("image/jpeg",.92)}</script>'
open('index.html','w').write(html)
