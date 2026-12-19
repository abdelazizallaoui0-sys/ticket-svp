import sys,base64,subprocess,os
from playwright.sync_api import sync_playwright
def page(p):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file:///home/claude/ep1/index.html');g.evaluate('document.fonts.load("800 60px Baloo","ÉÎa")');return b,g
if __name__=='__main__':
    m,v=sys.argv[1:3]
    with sync_playwright() as p:
        b,g=page(p);f=lambda t:base64.b64decode(g.evaluate(f'fr("{v}",{t})')[23:])
        if m=='still':
            os.makedirs('st',exist_ok=True)
            for t in sys.argv[3:]:open(f'st/{v}_{float(t):05.2f}.jpg','wb').write(f(float(t)))
            if v=='defi':print(g.evaluate('[DEF.end,FIN(),DEF.M.length]'))
        else:
            a,z,o=float(sys.argv[3]),float(sys.argv[4]),sys.argv[5];n0,n1=round(a*30),round(z*30)
            x=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-r','30','tmp_'+o],stdin=subprocess.PIPE)
            for n in range(n0,n1):x.stdin.write(f(n/30+1e-4))
            x.stdin.close();assert x.wait()==0;os.rename('tmp_'+o,o);print(o,n1-n0)
        b.close()
