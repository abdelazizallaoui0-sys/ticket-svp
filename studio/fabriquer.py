"""Fabrique une vidéo Ticket SVP. Exemples :
  python3 fabriquer.py defi  ../videos/x.mp4 --graine 500 --theme foret --prev "Dernier défi : c'était F3"
  python3 fabriquer.py defi2 ../videos/y.mp4 --graine 77  --theme brique --prev "Dernier défi : c'était la 6"
  python3 fabriquer.py ep1   ../videos/z.mp4
Affiche la REPONSE et crée une planche d'images à regarder. --apercu : images seulement, sans vidéo."""
import argparse,base64,json,os,random,subprocess,tempfile,sys
from multiprocessing import Process
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__));DUR={'ep1':19.6,'defi':25.5,'defi2':20.}
CH='/usr/bin/google-chrome'
def page(p,cfg):
    h=('<!doctype html><meta charset=utf-8><style>@font-face{font-family:Baloo;src:url(baloo.woff2)}</style><canvas id=c width=1080 height=1920></canvas><script>const CFG='+json.dumps(cfg)+',ENV='+open(D+'/env.json').read()+',DEFSEED=CFG.seed||2387,TICKET0=6;</script>'
     +''.join(f'<script src={x}></script>' for x in('chars.js','scenes.js','defi2.js'))+'<script>const C=c.getContext("2d");function fr(v,t){C.setTransform(1,0,0,1,0,0);C.globalAlpha=1;C.clearRect(0,0,1080,1920);({ep1,defi,defi2})[v](C,t);return c.toDataURL("image/jpeg",.92)}</script>')
    f=f'{D}/_page_{os.getpid()}.html';open(f,'w').write(h)
    b=p.chromium.launch(**({'executable_path':CH} if os.path.exists(CH) else {}),args=['--allow-file-access-from-files']);g=b.new_page();err=[];g.on('pageerror',lambda e:err.append(str(e)));g.goto('file://'+f);g.evaluate('document.fonts.load("800 60px Baloo","ÉÎa")');os.remove(f)
    if err:sys.exit('ERREUR '+err[0])
    return b,g
def img(g,v,t):return base64.b64decode(g.evaluate(f'fr("{v}",{t})')[23:])
def film(v,cfg,a,z,o):
    with sync_playwright() as p:
        b,g=page(p,cfg);x=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p',o],stdin=subprocess.PIPE)
        for n in range(a,z):x.stdin.write(img(g,v,n/30+1e-4))
        x.stdin.close();assert x.wait()==0;b.close()
def bonne_graine(p,s):
    """défi du ticket : graine où le ticket bouge beaucoup et ne finit ni au départ ni dans un coin"""
    b,g=page(p,{});src=open(D+'/scenes.js').read();js=src[src.index('const DEF=')+10:src.index('function capPos')].rstrip().rstrip(';')
    r=g.evaluate('''([js,s])=>{const f=new Function('DEFSEED','TICKET0','SLOT','RING','return '+js);for(let q=s;q<s+20000;q++){const w=f(q,TICKET0,SLOT,RING).pos.map(x=>x[TICKET0]+1);let m=0;for(let i=1;i<w.length;i++)m+=w[i]!=w[i-1];if(m/(w.length-1)>.8&&new Set(w).size>=10&&![1,4,7,9,12].includes(w.at(-1)))return q}}''',[js,s]);b.close();return r
if __name__=='__main__':
    P=argparse.ArgumentParser();P.add_argument('video',choices=DUR);P.add_argument('sortie');P.add_argument('--graine',type=int);P.add_argument('--theme',default='');P.add_argument('--prev',default='');P.add_argument('--apercu',action='store_true');A=P.parse_args()
    import audio
    cfg={'prev':A.prev,'theme':A.theme};v=A.video;M=None;rep=None
    with sync_playwright() as p:
        if v=='defi' and A.graine:cfg['seed']=bonne_graine(p,A.graine)
        if v=='defi2' and A.graine:
            r=random.Random(A.graine);cfg['seed2']=r.randrange(1,10**6);cfg['rep']=[r.randrange(1,6),r.randrange(1,5)]
        b,g=page(p,cfg)
        if v=='defi':rep=g.evaluate('FIN()');M=g.evaluate('({end:DEF.end,m:DEF.M.map(x=>[x.t,x.d])})');assert g.evaluate('(()=>{const a=capPos(TICKET0,24),b=SLOT[FIN()-1];return a[0]==b[0]&&a[1]==b[1]})()')
        if v=='defi2':
            r=g.evaluate('(()=>{const o=[];for(let j=0;j<NR;j++)for(let i=0;i<NC;i++)if(ANG(i,j,1.1)<ANG(i,j,1))o.push("ABCDEFG"[i]+(j+1));return o})()');assert len(r)==1;rep=r[0]
        print('REPONSE',rep,cfg)
        n=DUR[v];T=[1.2,n*.2,n*.45,n*.7,n-1.5];t=tempfile.mkdtemp()
        for i,x in enumerate(T):open(f'{t}/{i}.jpg','wb').write(img(g,v,x))
        b.close()
    pl=os.path.splitext(A.sortie)[0]+'_planche.jpg';subprocess.run(['montage']+[f'{t}/{i}.jpg' for i in range(5)]+['-resize','360x','-tile','5x','-geometry','+4+4',pl],check=True);print('PLANCHE',pl)
    if A.apercu:sys.exit()
    audio.TR=((A.graine or 0)%5)-2 if A.graine else 0
    w=t+'/s.wav';{'ep1':lambda:audio.ep1(w),'defi':lambda:audio.defi(w,M),'defi2':lambda:audio.defi2(w)}[v]()
    N=round(DUR[v]*30);q=[Process(target=film,args=(v,cfg,a,z,f'{t}/{k}.mp4')) for k,(a,z) in enumerate([(0,N//2),(N//2,N)])];[x.start() for x in q];[x.join() for x in q];assert all(x.exitcode==0 for x in q)
    open(t+'/l','w').write(f"file '{t}/0.mp4'\nfile '{t}/1.mp4'\n")
    subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',t+'/l','-i',w,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-af','loudnorm=I=-14:TP=-1.5','-ar','48000','-shortest','-movflags','+faststart',A.sortie],check=True)
    print('OK',A.sortie,os.path.getsize(A.sortie)//1000,'ko',subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',A.sortie],capture_output=True,text=True).stdout.strip(),'s')
