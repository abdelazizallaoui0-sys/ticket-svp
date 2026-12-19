exec(open('son.py').read().split('# --- épisode 1 ---')[0])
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
m=np.tanh(m*1.1);m*=.89/np.abs(m).max();m[:400]*=np.linspace(0,1,400);m[-1500:]*=np.linspace(1,0,1500);sf.write('defi2.wav',np.stack([m,m],1),SR)
