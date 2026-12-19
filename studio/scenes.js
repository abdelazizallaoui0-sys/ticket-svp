const V=ENV; // {g1:{t,d,env:[]},...}
const voice=(id,t)=>{const v=V[id];const i=Math.floor((t-v.t)*30);return i>=0&&i<v.env.length?v.env[i]:0};
const gv=t=>Math.max(voice('g1',t),voice('g2',t),voice('g3',t),voice('g4',t)), bv=t=>Math.max(voice('b1',t),voice('b2',t));
const cam=(c,cx,cy,z,f,r=0)=>{c.save();c.translate(540,960);c.rotate(r);c.scale(z,z);c.translate(-cx,-cy);f();c.restore()};
const blinkAt=(t,...a)=>{for(const x of a){const k=(t-x)/.16;if(k>0&&k<1)return Math.sin(k*Math.PI)}return 0};
const GY=1330,BX=1215,GX=700;
function decor(c,t,x0,x1){const j=Math.sin(t*23)*1.6;c.translate(0,j);wagon(c,t,x0,x1);banquette(c,860+70,620);poignees(c,t,x0,x1)}
const ronfle=t=>.5+.5*Math.sin((t-2.6)*Math.PI*2/1.9);
function caps(c,t){const S=[['g1','CONTRÔLE\nDES TICKETS !'],['g2','MONSIEUR ?',0,.8],['g2',"VOTRE TICKET,\nS'IL VOUS PLAÎT.",.8,9],['g3','VOTRE TICKET,\nTOUT DE SUITE !'],['b1','GASPARD...'],['b2','JE SUIS\nTON CHEF.'],['g4','Bonne nuit, chef.']];
  for(const [id,txt,a=0,b=9] of S){const v=V[id],s=v.t+a-.04,e=v.t+Math.min(b,v.d+.35);if(t>=s&&t<e)sousTitre(c,txt,id==='b2'?1500:1470,(t-s)/.16,id==='g4'?100:116,id[0]==='b'?'#ffd9a0':'#fff',id==='g3'?1:null)}}
function ep1(c,t){
  if(t<2.3){const x=lerp(40,560,t/2.3);cam(c,x+60,1010,1.5,()=>{decor(c,t,-900,1500);barre(c,-120);barre(c,480);gaspard(c,x,GY,1,{walk:t*11,mouth:gv(t),smile:1,look:[.6,0],arm:'up',blink:blinkAt(t,1.6)})});
    const k=back(seg(t,.0,.25))*(1-eo(seg(t,2.05,2.3)));c.save();c.translate(540,250);c.scale(k,k);RR(c,-400,-74,800,148,40,'#ffd23f',12);c.font='800 70px Baloo';c.textAlign='center';c.textBaseline='middle';c.fillStyle=OUT;c.fillText('HÉRISSON CONTRÔLEUR',0,8);c.restore();c.save();c.translate(62,0);bandeau(c,t,420,2.3);c.restore()}
  else if(t<6.75){const k=seg(t,2.3,3.0),x=lerp(380,GX,eo(k)),z=lerp(1,1.07,eio(seg(t,3,6.6)));
    const wind=seg(t,5.75,5.95)*(1-seg(t,6.45,6.7)),big=t>5.0;const br=big?lerp(0,1.9,eio(seg(t,5.0,5.7)))*(1-eio(seg(t,5.75,6.5))):ronfle(t);
    cam(c,995,990,z,()=>{decor(c,t,200,1800);
      bruno(c,BX,GY,.9,{breath:br,bubble:big?.3+br*.45:.35+.5*(1-ronfle(t)),mouth:wind*.9,tilt:-.1+Math.sin(t*1.6)*.015});barre(c,505);
      if(wind>0)for(let i=0;i<9;i++){const p=((t*3.1+i*.37)%1),yy=660+i*52;c.globalAlpha=wind*(1-p);L(c,[[1080-p*620,yy+60*p],[1080-p*620-110,yy+60*p+14]],11,'#fff')}c.globalAlpha=1;
      gaspard(c,x-wind*26,GY,1,{walk:k<1?t*11:null,mouth:gv(t),look:[.7,-.8],blink:Math.max(blinkAt(t,3.1,4.9),wind*.95),capRot:-wind*.75,capDx:-wind*70,capDy:-wind*50,squash:wind*.5,worry:wind,arm:t>4.1&&t<5.6?'point':'down'})})}
  else if(t<9.1){const k=seg(t,6.75,6.95),sh=(gv(t)*10);c.fillStyle='#ff5a36';c.fillRect(0,0,1080,1920);c.save();c.translate(560,1000);c.rotate(t*.35);c.fillStyle='#ff7d3c';for(let i=0;i<12;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,1500,i*TAU/12,(i+.5)*TAU/12);c.fill()}c.restore();
    const z=lerp(1.7,1.95,eo(seg(t,6.75,8.6)));c.save();c.translate(520+Math.sin(t*71)*sh,1560+Math.cos(t*63)*sh);c.scale(z,z);gaspard(c,0,0,1,{mouth:gv(t)*1.1,anger:1,spikes:back(k),look:[.8,-.5],arm:'point',squash:-.3*(1-k),capDy:-14*gv(t)});c.restore()}
  else if(t<11.75){const op=eio(seg(t,9.95,10.45)),pop=t>9.55;cam(c,BX-20,650,lerp(1.55,1.75,eio(seg(t,9.1,11.6))),()=>{decor(c,t,500,1900);bruno(c,BX,GY,.9,{breath:pop?.2:ronfle(t),bubble:pop?0:.55+.35*seg(t,9.1,9.55),eyeR:0,eyeL:op*.82,look:[-.7,.75],brow:op,mouth:bv(t)*.8,tilt:-.1+op*.07});
      const q=seg(t,9.55,9.8);if(q>0&&q<1)for(let i=0;i<10;i++){const a=i*TAU/10,r=40+q*110;L(c,[[BX+100+Math.cos(a)*r,650+Math.sin(a)*r],[BX+100+Math.cos(a)*(r+26*(1-q)),650+Math.sin(a)*(r+26*(1-q))]],9,'#8fdcff')}})}
  else if(t<14.0){const k=seg(t,11.75,12.1);c.fillStyle='#27386f';c.fillRect(0,0,1080,1920);c.save();c.translate(540,820);c.rotate(-t*.25);c.fillStyle='#34498c';for(let i=0;i<14;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,1500,i*TAU/14,(i+.5)*TAU/14);c.fill()}c.restore();
    c.save();c.translate(540,lerp(2300,820,back(k)));c.rotate(-.05+Math.sin(t*2)*.02);const s=1.28+.05*seg(t,12.1,14);c.save();L(c,[[120,900],[90,560],[60,300]],230,'#8a5636',13);E(c,56,262,150,112,'#8a5636',13);c.restore();c.scale(s,s);carte(c,seg(t,12.15,13.0));for(let i=0;i<4;i++)E(c,-40+i*46,196,27,36,'#a9714a',9);c.restore();
    for(let i=0;i<7;i++){const p=(t*1.3+i*.29)%1,a=i*2.4,x=540+Math.cos(a)*(430+i*8),y=820+Math.sin(a)*(430+i*22),r=34*Math.sin(p*Math.PI);c.beginPath();for(let j=0;j<8;j++){const b=j*TAU/8,q=j%2?r*.28:r;c.lineTo(x+Math.cos(b)*q,y+Math.sin(b)*q)}c.closePath();c.fillStyle='#ffe27a';c.fill()}}
  else{const T=t-14,fall=seg(t,14.75,14.93),bn=fall<1?0:Math.exp(-(t-14.93)*9)*Math.abs(Math.cos((t-14.93)*22)),go=seg(t,17.35,18.45),gx=lerp(GX,515+58,go),hit=t>18.45?Math.exp(-(t-18.45)*5):0,sl=seg(t,15.2,15.6);
    cam(c,lerp(995,800,eio(seg(t,17.3,18.4))),990,1.04+hit*.02,()=>{decor(c,t,150,1800);const rr=t>15.6?.5-.5*Math.cos((t-15.6)*Math.PI*2/1.9):0;
      bruno(c,BX,GY,.9,{breath:rr,eyeL:.82*(1-sl),look:[-.9,.6],card:1-eo(seg(t,15.1,15.5)),tilt:-.06-.04*sl,bubble:t>15.9?.3+.5*(1-rr):0,smile:1});
      c.save();c.translate(505+hit*Math.sin(t*60)*9,0);barre(c,0);c.restore();
      const left=t>17.3;c.save();if(left){c.translate(gx,0);c.scale(-1,1);c.translate(-gx,0)}
      gaspard(c,gx+hit*-26,GY,1,{small:1,look:[.75,-.7],worry:1,capDy:fall*fall*96-bn*26,capRot:fall*.04,squash:bn*.6+hit*.6,sweat:t<15.4?seg(t,14.15,14.75):0,mouth:gv(t)*.6,arm:t>15.8&&t<17.2?'salute':'down',walk:left&&go<1?t*9:null});c.restore();
      if(hit>.05)for(let i=0;i<5;i++){const a=t*5+i*TAU/5;ticketStar(c,540+Math.cos(a)*120,800+Math.sin(a)*34,24)}});
    if(t>18.45)sousTitre(c,'DONG !',1470,(t-18.45)/.14,150,'#ffd23f')}
  caps(c,t)}
function ticketStar(c,x,y,r){c.beginPath();for(let j=0;j<10;j++){const b=j*TAU/10,q=j%2?r*.45:r;c.lineTo(x+Math.cos(b)*q,y+Math.sin(b)*q)}c.closePath();P(c,'#ffd23f',6)}

// ---------- Défi ----------
function capF(c,x,y,s,col='#27386f'){c.save();c.translate(x,y);c.scale(s,s);c.save();c.globalAlpha=.35;E(c,0,34,170,34,'#000',0);c.restore();
  c.beginPath();c.moveTo(-142,14);c.bezierCurveTo(-158,-112,-84,-160,0,-160);c.bezierCurveTo(84,-160,158,-112,142,14);c.quadraticCurveTo(0,56,-142,14);c.closePath();P(c,col,10);
  c.save();c.clip();c.fillStyle='rgba(255,255,255,.13)';c.beginPath();c.ellipse(-56,-104,74,40,-.5,0,TAU);c.fill();c.restore();
  c.beginPath();c.moveTo(-146,-6);c.quadraticCurveTo(0,40,146,-6);c.lineTo(146,16);c.quadraticCurveTo(0,62,-146,16);c.closePath();P(c,'#ffc93c',9);
  c.beginPath();c.moveTo(-128,22);c.quadraticCurveTo(0,58,128,22);c.quadraticCurveTo(116,84,0,92);c.quadraticCurveTo(-116,84,-128,22);c.closePath();P(c,'#141d3d',10);
  c.save();c.translate(0,-62);c.scale(.5,.5);ticketShape(c,150,96,14);P(c,'#ffc93c',13);c.restore();E(c,0,-160,15,10,'#ffc93c',8);c.restore()}
const SLOT=[...Array(12)].map((_,i)=>[160+(i%4)*212,905+Math.floor(i/4)*232]);
const RING=[0,1,2,3,7,11,10,9,8,4];
const DEF=(()=>{let s=DEFSEED;const R=()=>(s=(s*16807)%2147483647)/2147483647;const M=[];let t=3.1;let n=0;
  while(t<20.6){const p=seg(t,3.1,17),d=lerp(.78,.40,p),type=n<2?0:Math.floor(R()*4);const map=[...Array(12).keys()],arc=Array(12).fill(0);
    if(type===0||type===3){const idx=[...map];for(let q=11;q>0;q--){const r=Math.floor(R()*(q+1));[idx[q],idx[r]]=[idx[r],idx[q]]}const np=n<2?1:2+Math.floor(R()*2+p);let w=n===0?TICKET0:null;if(w!=null){idx.splice(idx.indexOf(w),1);idx.unshift(w)}
      for(let k=0;k<np;k++){const a=idx[2*k],b=idx[2*k+1];map[a]=b;map[b]=a;arc[a]=1;arc[b]=-1}}
    else if(type===1){const dir=R()<.5?1:-1;RING.forEach((q,i)=>map[q]=RING[(i+dir+10)%10])}
    else{for(let r=0;r<3;r++){const dir=(r%2?1:-1)*(R()<.5?1:-1);for(let i=0;i<4;i++){const to=(i+dir+4)%4;map[r*4+i]=r*4+to;if(Math.abs(to-i)>1)arc[r*4+i]=1.6}}}
    M.push({t,d,map,arc});t+=d+lerp(.10,.03,p);n++}
  const pos=[[...Array(12).keys()]];for(const m of M)pos.push(pos[pos.length-1].map(q=>m.map[q]));return{M,pos,end:t}})();
function capPos(i,t){let k=0;while(k<DEF.M.length&&t>=DEF.M[k].t+DEF.M[k].d)k++;const a=DEF.pos[k][i],A=SLOT[a];if(k>=DEF.M.length||t<DEF.M[k].t)return[A[0],A[1],0];const m=DEF.M[k],B=SLOT[m.map[a]],u=(t-m.t)/m.d,e=u<.5?2*u*u:1-2*(1-u)*(1-u),h=Math.sin(Math.PI*e),dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,o=m.arc[a]*h*Math.min(105,l*.36),sg=dx>1||(Math.abs(dx)<=1&&dy>0)?1:-1,ux=dx/l*sg,uy=dy/l*sg;
  // écart perpendiculaire et opposé : deux casquettes échangées ne se confondent jamais
  return[A[0]+dx*e+uy*o,A[1]+dy*e-ux*o,h]}
const FIN=()=>DEF.pos[DEF.pos.length-1][TICKET0]+1;
function defi(c,t){const g=c.createLinearGradient(0,0,0,1920);const th=TH[CFG.theme]||TH.nuit;g.addColorStop(0,th[0]);g.addColorStop(.36,th[1]);g.addColorStop(.361,th[2]);g.addColorStop(1,th[3]);c.fillStyle=g;c.fillRect(0,0,1080,1920);
  c.strokeStyle='rgba(255,255,255,.05)';c.lineWidth=4;for(let y=0;y<690;y+=86)for(let x=(y/86%2)*80-80;x<1080;x+=160)c.strokeRect(x,y,160,86);
  const r=c.createRadialGradient(540,1080,60,540,1080,760);r.addColorStop(0,`rgba(${th[4]},.35)`);r.addColorStop(1,`rgba(${th[4]},0)`);c.fillStyle=r;c.fillRect(0,690,1080,1230);
  const end=DEF.end+.15,[tx,ty]=capPos(TICKET0,t),show=t<3.0;
  const lk=show||t<end?[clamp((tx-540)/330,-1,1),clamp((ty-620)/560,.15,1)]:[clamp((SLOT[FIN()-1][0]-540)/330,-1,1)*(t<end+1?1:0),t<end+1?.8:0];
  gaspard(c,500,742,.68,{look:lk,smile:1,blink:blinkAt(t,1.2,5.3,9.1,13.4,17.2,22.9),mouth:0,capDy:Math.sin(t*5)*2,arm:'down'});
  c.fillStyle='#3a2f6b';c.fillRect(0,690,1080,62);L(c,[[-20,690],[1100,690]],16,'#ffc93c',6);
  const up=t<.3?0:back(seg(t,.35,.7))*(1-eio(seg(t,2.35,2.75)));
  const it=[...Array(12).keys()].map(i=>[i,...capPos(i,t)]).sort((a,b)=>a[2]-b[2]);
  if(up>0.01){const [x,y]=SLOT[TICKET0];c.save();c.globalAlpha=.5;E(c,x,y+18,110,34,'#ffd23f',0);c.restore();ticket(c,x,y+6+Math.sin(t*7)*4,.92,-.08)}
  for(const [i,x,y,h] of it){const pr=lerp(.57,.64,(y-905)/464);const hb=i===TICKET0?up:0;if(hb<=.01)capF(c,x,y,pr)}
  if(up>.01){const [x,y]=SLOT[TICKET0];capF(c,x,y-up*165,.61)}
  if(t>end)for(let i=0;i<12;i++){const k=back(seg(t,end+i*.04,end+.22+i*.04));if(k<=0)continue;const [x,y]=SLOT[i];c.save();c.translate(x,y-50);c.scale(k,k);E(c,0,0,44,44,'#fff',8);c.font='800 58px Baloo';c.textAlign='center';c.textBaseline='middle';c.fillStyle=OUT;c.fillText(i+1,0,5);c.restore()}
  bandeau(c,t,1500,2.8);
  // titres
  const title=t<3?['OÙ EST LE TICKET ?','Retiens bien la casquette']:t<end?['OÙ EST LE TICKET ?','Ne la quitte pas des yeux']:['QUEL NUMÉRO ?','Réponds en commentaire'];
  c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.font='800 106px Baloo';c.lineWidth=26;c.strokeStyle='#0d1130';c.strokeText(title[0],540,196);c.fillStyle='#ffd23f';c.fillText(title[0],540,190);c.font='800 60px Baloo';c.lineWidth=18;c.strokeText(title[1],540,296);c.fillStyle='#fff';c.fillText(title[1],540,292);
  if(t>=3&&t<end){const p=1-seg(t,3,end);RR(c,178,1476,600,34,17,'#0d1130',0);if(p>.03)RR(c,184,1482,588*p,22,11,p>.25?'#ffc93c':'#ff5a36',0)}
  if(t>end+1.3){const k=back(seg(t,end+1.3,end+1.6));c.save();c.translate(478,1500);c.scale(k,k);RR(c,-400,-62,800,124,36,'#ff5a36',11);c.font='800 58px Baloo';c.fillStyle='#fff';c.fillText('Indice : revois ses yeux…',0,6);c.restore()}}
