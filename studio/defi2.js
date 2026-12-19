const NC=7,NR=6,REP=CFG.rep||[5,2],W2=TAU*9/20; // 9 tours en 20 s : la vidéo boucle parfaitement
const PH=(()=>{let s=CFG.seed2||911;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<9;i++)R();return[...Array(NC*NR)].map(()=>R()*TAU)})();
const C2=(i,j)=>[178+i*111,866+j*104];
const ANG=(i,j,t)=>PH[j*NC+i]+(i===REP[0]&&j===REP[1]?-1:1)*W2*t;
function rameMini(c,x,y,r,a){for(const k of[-1,1]){const m=a+k*.43;c.beginPath();c.arc(x,y,r,m-.27,m+.27);c.lineCap='round';c.lineWidth=27;c.strokeStyle=OUT;c.stroke();c.lineWidth=17;c.strokeStyle='#ffc93c';c.stroke();
  for(const q of[-.17,.17])E(c,x+Math.cos(m+q)*r,y+Math.sin(m+q)*r,4.6,4.6,'#27386f',0)}c.beginPath();c.arc(x,y,r,a-.08,a+.08);c.lineWidth=8;c.strokeStyle=OUT;c.stroke()}
function defi2(c,t){const g=c.createLinearGradient(0,0,0,1920);const th=TH[CFG.theme];g.addColorStop(0,th?th[0]:'#0f6b70');g.addColorStop(.36,th?th[1]:'#0b4f5a');g.addColorStop(.361,'#1b2452');g.addColorStop(1,'#10142f');c.fillStyle=g;c.fillRect(0,0,1080,1920);
  c.strokeStyle='rgba(255,255,255,.07)';c.lineWidth=4;for(let y=0;y<690;y+=86)for(let x=(y/86%2)*80-80;x<1080;x+=160)c.strokeRect(x,y,160,86);
  const T0=1,T1=16,fin=t>=T1,[ax,ay]=C2(...REP),hint=seg(t,11.5,12)*(1-seg(t,14,14.4));
  const scan=[Math.sin(t*1.7),.75+.25*Math.sin(t*2.6)];
  gaspard(c,500,742,.68,{look:fin?[0,0]:[lerp(scan[0],clamp((ax-540)/300,-1,1),hint),lerp(scan[1],.8,hint)],smile:1,blink:blinkAt(t,2.1,6.4,10.2,17.4),capDy:Math.sin(t*5)*2,arm:'down'});
  c.fillStyle='#27386f';c.fillRect(0,690,1080,56);L(c,[[-20,690],[1100,690]],16,'#ffc93c',6);
  RR(c,36,764,876,688,40,'#182048',7,'#34427f');
  c.font='800 44px Baloo';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#8fa0e8';
  for(let i=0;i<NC;i++)c.fillText('ABCDEFG'[i],C2(i,0)[0],794);for(let j=0;j<NR;j++)c.fillText(j+1,84,C2(0,j)[1]+4);
  for(let j=0;j<NR;j++)for(let i=0;i<NC;i++){const[x,y]=C2(i,j);c.beginPath();c.arc(x,y,36,0,TAU);c.lineWidth=13;c.strokeStyle='#3b4a8f';c.stroke();c.lineWidth=5;c.strokeStyle='#182048';c.stroke();rameMini(c,x,y,36,ANG(i,j,t))}
  const tt=fin?['TROUVÉ ?','Écris la case en commentaire']:['UN SEUL MÉTRO','roule à l’envers : trouve-le !'];
  c.lineJoin='round';c.font='800 116px Baloo';c.lineWidth=26;c.strokeStyle='#08202a';c.strokeText(tt[0],540,186);c.fillStyle='#ffd23f';c.fillText(tt[0],540,180);c.font='800 66px Baloo';c.lineWidth=18;c.strokeText(tt[1],540,294);c.fillStyle='#fff';c.fillText(tt[1],540,290);
  if(bandeau(c,t,1504,2.4)){}else if(!fin){const p=1-seg(t,T0,T1),n=Math.ceil(p*15);RR(c,120,1486,600,34,17,'#0a0e26',0);if(p>.03)RR(c,126,1492,588*p,22,11,n>5?'#ffc93c':'#ff5a36',0);const f=1-((p*15)%1||1),s=n<=5?1+.25*Math.exp(-f*7):1;c.save();c.translate(812,1504);c.scale(s,s);c.font='800 96px Baloo';c.lineWidth=20;c.strokeStyle='#08202a';c.strokeText(n,0,5);c.fillStyle=n>5?'#fff':'#ff7d5c';c.fillText(n,0,0);c.restore()}
  else{const k=back(seg(t,T1+.1,T1+.4));c.save();c.translate(474,1518);c.scale(k,k);RR(c,-330,-58,660,116,34,'#ff5a36',11);c.font='800 58px Baloo';c.fillStyle='#fff';c.fillText('Exemple : « A1 »',0,6);c.restore()}}

function avatar(c){c.fillStyle='#ffc93c';c.fillRect(0,0,1080,1080);c.save();c.translate(540,560);c.fillStyle='#ffb01f';for(let i=0;i<12;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,900,i*TAU/12,(i+.5)*TAU/12);c.fill()}c.restore();
 gaspard(c,515,1000,1.72,{look:[.35,-.1],smile:1.2,arm:[[92,-170],[120,-120],[92,-84]]});
 RR(c,-40,784,1160,400,0,'#27386f',14);L(c,[[-40,784],[1120,784]],20,'#ff8a1f',7);
 c.font='800 138px Baloo';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=26;c.strokeStyle='#10183a';c.strokeText('TICKET SVP',540,886);c.fillStyle='#fff';c.fillText('TICKET SVP',540,878)}
function av(){const k=document.createElement('canvas');k.width=k.height=1080;avatar(k.getContext('2d'));return k.toDataURL('image/png')}
