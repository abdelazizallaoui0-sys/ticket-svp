import numpy as np,soundfile as sf,json
from scipy.signal import butter,sosfilt
SR=44100;R=np.random.default_rng(3)
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
lp=lambda x,a:sosfilt(butter(2,a,'low',fs=SR,output='sos'),x)
T=lambda d:np.arange(int(d*SR))/SR
def add(m,x,t,g=1.):
    i=int(t*SR);n=min(len(x),len(m)-i)
    if n>0:m[i:i+n]+=x[:n]*g
def pluck(f,d=.35,b=6.):t=T(d);return (np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.2*np.sin(6*np.pi*f*t)*np.exp(-t*16))*np.exp(-t*b)*np.minimum(1,t/.004)
def bass(f,d=.3):t=T(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.006)
def noise(d):return R.standard_normal(int(d*SR))
def whoosh(d=.35,a=300,b=2500):t=T(d);return bp(noise(d),a,b)*np.sin(np.pi*t/d)**2
def sweep(f0,f1,d,b=5.):t=T(d);f=f0*(f1/f0)**(t/d);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*b)
def step():return lp(noise(.06),900)*np.exp(-T(.06)*70)
def bell(f,d=1.2):t=T(d);return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*k) for r,a,k in[(1,1,3),(2.76,.5,5),(5.4,.25,8)])
def snore(d,inn):t=T(d);x=bp(noise(d),90,700)*(.55+.45*np.sign(np.sin(2*np.pi*(27 if inn else 20)*t)));return lp(x,900)*np.sin(np.pi*t/d)**1.2*(1 if inn else .6)
TR=0
hz=lambda n:440*2**((n+TR-69)/12)
def fin(m,f):
    m=np.tanh(m*1.1);m*=.89/np.abs(m).max();m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR));sf.write(f,np.stack([m,m],1),SR)

def ep1(out):
    D=19.6;m=np.zeros(int(D*SR));V=np.zeros_like(m);mu=np.zeros_like(m)
    for k,v in json.load(open('env.json')).items():add(V,sf.read(f'wav/{k}.wav')[0],v['t'],{'g4':.75,'b1':1.0,'b2':1.05}.get(k,.95))
    r=lp(noise(D),140);r/=np.abs(r).max();m+=r*.10
    for i in range(int(D/.98)):
        for o in(0,.13):add(m,lp(noise(.07),260)*np.exp(-T(.07)*45),i*.98+o,.30)
    bt=.2727
    def walk(t0,t1):
        i=0;B=[36,43,39,43,36,43,41,42];Ml=[60,None,63,None,67,66,None,63,60,None,58,None,60,None,None,None]
        while t0+i*bt<t1:
            if i%1==0:add(mu,bass(hz(B[i%8]+(0))),t0+i*bt,.34)
            n=Ml[i%16]
            if n:add(mu,pluck(hz(n+12),.3,9),t0+i*bt,.15)
            add(mu,bp(noise(.03),5000,12000)*np.exp(-T(.03)*130),t0+i*bt+bt/2,.10);i+=1
    walk(0,6.7);walk(15.1,18.4)
    for i in range(8):add(m,step(),.07+i*.2856,.7)
    for t,i in[(2.45,1),(3.4,0),(5.0,1)]:add(m,snore(.85,i),t,.28 if t!=3.4 else .12)
    add(m,whoosh(.95,200,1800),5.7,.55);add(m,snore(.8,0),5.75,.4)
    add(m,sweep(180,1400,.28,4),6.72,.35);add(m,whoosh(.3,800,6000),6.68,.4)
    for q in(48,54,60):add(m,pluck(hz(q),1.2,3),6.75,.2)
    add(m,snore(.4,1),9.12,.2);add(m,sweep(900,2400,.07,10),9.55,.6);add(m,lp(noise(.03),4000)*np.exp(-T(.03)*120),9.55,.5)
    for i in range(3):add(m,bell(1900,.08),9.75+i*.0,.0)
    add(m,sweep(140,95,.9,1.5),9.95,.25)
    add(m,whoosh(.35),11.72,.5)
    for i,n in enumerate((60,64,67,72,76)):add(m,pluck(hz(n+12),1.6,2.4),12.02+i*.05,.16);add(m,bell(hz(n+24),1.0),12.02+i*.05,.04)
    for n in(36,48):add(m,bass(hz(n),1.0),12.02,.3)
    add(m,sweep(1500,500,.2,3),14.74,.28);add(m,bass(75,.2),14.93,.8);add(m,sweep(300,620,.25,7),14.95,.25)
    for t,i in[(15.65,1),(16.6,0),(17.55,1)]:add(m,snore(.85,i),t,.17)
    for i in range(5):add(m,step(),17.42+i*.22,.35)
    add(m,bell(310,1.6),18.45,.75);add(m,bell(205,1.4),18.45,.35);add(m,lp(noise(.05),1500)*np.exp(-T(.05)*80),18.45,.7)
    for i in range(4):add(m,bell(1900+i*260,.3),18.65+i*.1,.05)
    e=np.convolve(np.abs(V),np.ones(4000)/4000,'same');duck=1-.55*np.clip(e/.08,0,1)
    fin((m*.85+mu)*duck+V,out)

def defi(out,M):
    D=25.5;end=M['end']+.15;m=np.zeros(int(D*SR))
    add(m,sweep(250,700,.2,5),.35,.3);[add(m,pluck(hz(n),.8,4),.5+i*.07,.2) for i,n in enumerate((72,76,79,84))]
    add(m,bass(80,.18),2.72,.9);add(m,lp(noise(.05),1200)*np.exp(-T(.05)*70),2.72,.6)
    for t,d in M['m']:add(m,whoosh(d*.95,350,2600),t,.26);add(m,lp(noise(.04),900)*np.exp(-T(.04)*90),t+d,.35)
    t=3.0;i=0;A=[57,60,64,60,56,59,64,59,55,59,62,59,53,57,60,57]
    while t<end-.1:
        p=(t-3)/(end-3);s=.25-.075*p;n=A[(i//1)%16]
        add(m,pluck(hz(n+12),.22,13),t,.13+.06*p)
        if i%4==0:add(m,bass(hz(A[(i//4*4)%16]-24),.3),t,.42)
        if i%2:add(m,bp(noise(.03),5000,12000)*np.exp(-T(.03)*130),t,.08+.06*p)
        t+=s;i+=1
    add(m,bass(60,.5),end-.1,.9)
    for i in range(12):add(m,pluck(hz(72+[0,2,4,5,7,9,11,12,14,16,17,19][i]),.2,14),end+i*.04,.16)
    for i in range(6):add(m,bell(1500 if i%2 else 1900,.08),end+.9+i*.5,.07)
    for i,n in enumerate((67,72)):add(m,pluck(hz(n+12),.5,6),end+1.3+i*.09,.2)
    fin(m,out)

def defi2(out):
    D=20.;m=np.zeros(int(D*SR));bt=60/132/2;A=[60,67,72,67,63,67,75,67,58,65,70,65,62,65,74,65]
    r=lp(noise(D),160);m+=r/np.abs(r).max()*.07
    i=0
    while i*bt<D-.05:
        t=i*bt;n=A[i%16]
        if t<16:
            add(m,pluck(hz(n),.22,12),t,.14+.04*(t>11))
            if i%4==0:add(m,bass(hz(A[(i//8*8)%16]-24),.32),t,.42)
            if i%2:add(m,bp(noise(.03),5000,12000)*np.exp(-T(.03)*130),t,.10)
        elif i%4==0:add(m,bass(hz(36),.3),t,.3);add(m,pluck(hz([72,75,79,75][i//4%4]),.5,6),t,.14)
        i+=1
    for k in range(15):add(m,bell(1500 if k<10 else 1900,.09),1+k,.07 if k<10 else .16)
    add(m,bass(60,.5),16,.8);[add(m,pluck(hz(n),.9,4),16.05+j*.07,.2) for j,n in enumerate((72,79,84))]
    m=np.tanh(m*1.1);m*=.89/np.abs(m).max();m[:400]*=np.linspace(0,1,400);m[-1500:]*=np.linspace(1,0,1500);sf.write(out,np.stack([m,m],1),SR)
