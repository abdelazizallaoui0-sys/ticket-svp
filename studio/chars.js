// Personnages et décor originaux, dessinés en canvas.
const OUT='#2a1a1f', TAU=Math.PI*2;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const lerp=(a,b,k)=>a+(b-a)*k;
const eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const eo=k=>1-Math.pow(1-k,3);
const back=k=>{const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
function P(c,fill,lw=9,stroke=OUT){if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=stroke;c.lineJoin='round';c.lineCap='round';c.stroke()}}
function E(c,x,y,rx,ry,fill,lw=9,rot=0,stroke=OUT){c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,TAU);P(c,fill,lw,stroke)}
function RR(c,x,y,w,h,r,fill,lw=9,stroke=OUT){c.beginPath();c.roundRect(x,y,w,h,r);P(c,fill,lw,stroke)}
function L(c,pts,w,col,outline=0){c.beginPath();c.moveTo(...pts[0]);if(pts.length==3)c.quadraticCurveTo(...pts[1],...pts[2]);else for(const p of pts.slice(1))c.lineTo(...p);
  c.lineCap='round';c.lineJoin='round';if(outline){c.lineWidth=w+outline*2;c.strokeStyle=OUT;c.stroke()}c.lineWidth=w;c.strokeStyle=col;c.stroke()}

function ticketShape(c,w,h,r){c.beginPath();c.moveTo(-w/2+14,-h/2);c.lineTo(w/2-14,-h/2);c.quadraticCurveTo(w/2,-h/2,w/2,-h/2+14);c.lineTo(w/2,-r);c.arc(w/2,0,r,-Math.PI/2,Math.PI/2,true);c.lineTo(w/2,h/2-14);c.quadraticCurveTo(w/2,h/2,w/2-14,h/2);c.lineTo(-w/2+14,h/2);c.quadraticCurveTo(-w/2,h/2,-w/2,h/2-14);c.lineTo(-w/2,r);c.arc(-w/2,0,r,Math.PI/2,-Math.PI/2,true);c.lineTo(-w/2,-h/2+14);c.quadraticCurveTo(-w/2,-h/2,-w/2+14,-h/2);c.closePath()}
function ticket(c,x,y,s,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);ticketShape(c,170,96,14);P(c,'#ffd23f',8);
  c.save();ticketShape(c,170,96,14);c.clip();c.fillStyle='#ffe78a';c.fillRect(-85,-48,170,22);c.restore();
  c.setLineDash([7,9]);c.beginPath();c.moveTo(38,-40);c.lineTo(38,40);c.lineWidth=5;c.strokeStyle='#b77a08';c.stroke();c.setLineDash([]);
  c.fillStyle='#8a5200';c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?11:26;c.lineTo(-24+Math.cos(a)*r,2+Math.sin(a)*r)}c.closePath();c.fill();c.restore()}

// casquette de trois-quarts (visière à droite) ; origine = centre du bord
function cap(c,x,y,s,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.beginPath();c.moveTo(60,-12);c.quadraticCurveTo(190,-14,232,26);c.quadraticCurveTo(150,46,50,26);c.closePath();P(c,'#141d3d',9);
  c.beginPath();c.moveTo(-150,14);c.bezierCurveTo(-170,-120,-80,-158,4,-156);c.bezierCurveTo(96,-154,158,-110,150,14);c.quadraticCurveTo(0,52,-150,14);c.closePath();P(c,'#27386f',9);
  c.save();c.clip();c.fillStyle='rgba(255,255,255,.10)';c.beginPath();c.ellipse(-50,-100,110,46,-.35,0,TAU);c.fill();
  c.beginPath();c.moveTo(-160,-24);c.quadraticCurveTo(0,20,160,-24);c.lineWidth=20;c.strokeStyle='#ffc93c';c.stroke();c.restore();
  c.save();c.translate(52,-70);c.rotate(.06);c.scale(.46,.46);ticketShape(c,150,96,14);P(c,'#ffc93c',12);c.restore();
  E(c,4,-158,14,10,'#ffc93c',7);c.restore()}

function spikeBlob(c,cx,cy,rx,ry,n,len,a0,a1,fill,lw,jit=0){c.beginPath();for(let i=0;i<=n;i++){const a=lerp(a0,a1,i/n),b=lerp(a0,a1,Math.min(1,(i+.5)/n));
  const w=1+(i%2?.10:-.04)+jit*Math.sin(i*9.1);c.lineTo(cx+Math.cos(a)*rx,cy+Math.sin(a)*ry);if(i<n)c.lineTo(cx+Math.cos(b)*(rx+len*w),cy+Math.sin(b)*(ry+len*w))}c.closePath();P(c,fill,lw)}

function gaspard(c,x,y,s,o={}){o={look:[.3,0],mouth:0,blink:0,anger:0,spikes:0,capDy:0,capRot:0,capDx:0,walk:null,arm:'down',squash:0,smile:0,sweat:0,worry:0,...o};
  const w=o.walk,bob=w==null?0:-Math.abs(Math.sin(w))*16;
  c.save();c.translate(x,y);c.scale(s,s);
  c.save();c.globalAlpha=.25;E(c,0,2,150,20,'#000',0);c.restore();
  // pieds
  for(const k of [-1,1]){const ph=w==null?0:Math.sin(w+(k>0?Math.PI:0)),up=w==null?0:Math.max(0,Math.cos(w+(k>0?Math.PI:0)))*26;E(c,10+k*52+ph*38,-16-up,50,24,k<0?'#5d3a2b':'#7a4d38',9)}
  c.translate(0,bob);c.scale(1+o.squash*.10,1-o.squash*.10);c.rotate(w==null?0:Math.sin(w)*.035);
  // piquants
  const sp=32+o.spikes*62;
  spikeBlob(c,-22,-212,158,176,19,sp,Math.PI*.50,Math.PI*1.86,'#4a2f2a',9);
  spikeBlob(c,-14,-208,128,146,15,sp*.8,Math.PI*.56,Math.PI*1.80,'#6d4638',0);
  // bras arrière
  // corps
  E(c,12,-130,120,112,'#ffe0b5',9);
  c.save();c.beginPath();c.ellipse(12,-130,116,108,0,0,TAU);c.clip();
  c.beginPath();c.moveTo(-130,-260);c.lineTo(18,-260);c.quadraticCurveTo(40,-120,20,0);c.lineTo(-130,0);c.closePath();P(c,'#ff8a1f',8);
  c.beginPath();c.moveTo(150,-260);c.lineTo(96,-260);c.quadraticCurveTo(82,-120,104,0);c.lineTo(160,0);c.closePath();P(c,'#ff8a1f',8);
  c.fillStyle='#fff3a6';c.fillRect(-130,-112,157,22);c.fillRect(90,-112,60,22);c.restore();
  E(c,12,-130,120,112,null,9);
  // sacoche
  L(c,[[86,-214],[10,-120],[-62,-74]],13,'#8a4b25',4);
  RR(c,-118,-98,92,72,14,'#a9612f',8);RR(c,-118,-98,92,34,12,'#c47a40',8);E(c,-72,-62,7,7,'#ffd23f',4);
  // tête
  E(c,26,-262,126,108,'#ffe0b5',9);
  c.beginPath();c.moveTo(96,-300);c.quadraticCurveTo(168,-286,186,-250);c.quadraticCurveTo(176,-214,96,-196);c.closePath();c.fillStyle='#ffe0b5';c.fill();
  c.beginPath();c.moveTo(128,-298);c.quadraticCurveTo(172,-284,186,-252);c.quadraticCurveTo(172,-216,112,-190);P(c,null,9);
  E(c,188,-254,23,20,'#33202a',7);E(c,182,-261,7,5,'#fff',0);
  c.save();c.globalAlpha=.55;E(c,34,-214,24,15,'#ff9d8a',0);c.restore();
  // yeux
  for(const ex of [36,104]){const ey=-282;const ry=36*(1-o.blink*.94);E(c,ex,ey,28,Math.max(3,ry),'#fff',7);
    if(o.blink<.7){c.save();c.beginPath();c.ellipse(ex,ey,27,ry,0,0,TAU);c.clip();const r=o.small?8:14;E(c,ex+o.look[0]*13,ey+o.look[1]*16,r,r*1.15,'#2a1a1f',0);E(c,ex+o.look[0]*13+5,ey+o.look[1]*16-6,4.5,4.5,'#fff',0);c.restore()}
    const k=ex<70?1:-1,ay=o.anger*18-o.worry*14;L(c,[[ex-28,-330+k*(-ay)*1+6],[ex+28,-330+k*ay+6]],13,'#4a2f2a')}
  // bouche
  if(o.mouth>.06){c.beginPath();c.ellipse(112,-208+o.mouth*8,27+o.mouth*6,6+o.mouth*25,.08,0,TAU);P(c,'#7c1f2e',7);c.save();c.clip();E(c,114,-188+o.mouth*18,20,12,'#ff7f7f',0);c.restore()}
  else{c.beginPath();c.moveTo(86,-212);c.quadraticCurveTo(112,-212+(o.smile-.35-o.worry*.6)*26,140,-214);P(c,null,8)}
  // casquette
  cap(c,12+o.capDx,-352+o.capDy,1.0,-.05+o.capRot);
  if(o.sweat){c.save();c.translate(-62,-300+o.sweat*60);c.globalAlpha=1-o.sweat*.6;c.beginPath();c.moveTo(0,-26);c.quadraticCurveTo(22,6,0,16);c.quadraticCurveTo(-22,6,0,-26);P(c,'#8fdcff',6);c.restore()}
  // bras avant
  const A={down:[[92,-170],[120,-120],[92,-84]],point:[[96,-166],[160,-150],[218,-196]],up:[[96,-166],[176,-190],[190,-300]],hip:[[92,-170],[160,-130],[100,-92]],salute:[[96,-166],[196,-190],[164,-326]]}[o.arm]||o.arm;
  L(c,A,30,'#ff8a1f',8);E(c,A[2][0],A[2][1],23,22,'#ffe0b5',8);
  if(o.arm==='point')L(c,[[A[2][0]+10,A[2][1]-6],[A[2][0]+40,A[2][1]-22]],14,'#ffe0b5',6);
  c.restore()}

function bruno(c,x,y,s,o={}){o={breath:0,eyeL:0,eyeR:0,look:[0,0],mouth:0,tilt:0,brow:0,card:0,bubble:0,smile:0,...o};
  const F='#8a5636',F2='#a9714a',F3='#e2b98d';c.save();c.translate(x,y);c.scale(s,s);
  c.save();c.globalAlpha=.25;E(c,0,0,400,34,'#000',0);c.restore();
  const b=o.breath;
  E(c,0,-400-b*8,328+b*16,372+b*14,F,11);
  E(c,0,-340-b*8,226+b*16,258+b*14,F2,0);
  for(const k of [-1,1]){E(c,k*196,-84,118,96,F,11,k*.15);E(c,k*204,-76,60,50,F3,0);for(const d of [-1,0,1])E(c,k*204+d*44,-142+Math.abs(d)*12,16,17,F3,0)}
  // écharpe
  c.save();c.translate(0,-b*14);
  c.beginPath();c.moveTo(60,-650);c.lineTo(150,-420);c.lineTo(226,-452);c.lineTo(170,-660);c.closePath();P(c,'#2f9e6b',10);
  for(let i=0;i<4;i++)L(c,[[158+i*20,-424-i*8],[166+i*20,-398-i*8]],8,'#2f9e6b',3);
  // tête
  c.save();c.translate(0,-800-b*10);c.rotate(o.tilt);
  for(const k of [-1,1]){E(c,k*178,-150,76,76,F,11);E(c,k*178,-146,42,42,F3,0)}
  E(c,0,0,252,212,F,11);
  E(c,0,78,134,96,F3,9);
  E(c,0,30,52,34,'#2a1a1f',0);E(c,-14,20,15,8,'#8b7a80',0);
  L(c,[[0,62],[0,92]],9,OUT);
  if(o.mouth>.06){c.beginPath();c.ellipse(0,112,34+o.mouth*14,6+o.mouth*30,0,0,TAU);P(c,'#7c1f2e',8)}
  else{c.beginPath();c.moveTo(-50,92);c.quadraticCurveTo(-24,118+o.smile*8,0,92);c.quadraticCurveTo(24,118+o.smile*8,50,92);P(c,null,9)}
  for(const [k,op] of [[-1,o.eyeL],[1,o.eyeR]]){const ex=k*112,ey=-36;
    if(op<.04){c.beginPath();c.moveTo(ex-40,ey);c.quadraticCurveTo(ex,ey+30,ex+40,ey);P(c,null,11)}
    else{c.save();c.beginPath();c.ellipse(ex,ey,42,46,0,0,TAU);c.fillStyle='#fff';c.fill();c.clip();E(c,ex+o.look[0]*18,ey+o.look[1]*20,20,22,'#2a1a1f',0);E(c,ex+o.look[0]*18+7,ey+o.look[1]*20-8,7,7,'#fff',0);
      c.fillStyle=F;c.fillRect(ex-60,ey-62,120,(1-op)*96+10);c.restore();E(c,ex,ey,42,46,null,9);const ly=ey-52+(1-op)*96;if(op<.97){const hw=42*Math.sqrt(Math.max(0,1-Math.pow((ly-ey)/46,2)));L(c,[[ex-hw,ly],[ex+hw,ly]],9,OUT)}}
    L(c,[[ex-40,-112-(k<0?o.brow*16:0)+o.brow*0],[ex+40,-112-(k>0?0:o.brow*26)]],16,'#5b3521')}
  if(o.bubble>0){c.save();c.globalAlpha=.85;E(c,70+o.bubble*40,30-o.bubble*6,o.bubble*62,o.bubble*62,'rgba(190,235,255,.75)',6,0,'#5aa7c9');E(c,52+o.bubble*40,10-o.bubble*22,o.bubble*12,o.bubble*12,'#fff',0);c.restore()}
  c.restore();
  c.beginPath();c.ellipse(0,-640,236,62,0,0,TAU);c.save();c.beginPath();c.moveTo(-236,-652);c.quadraticCurveTo(0,-540,236,-652);c.lineTo(222,-586);c.quadraticCurveTo(0,-470,-222,-586);c.closePath();P(c,'#38b87c',10);c.restore();
  for(let i=-2;i<=2;i++)L(c,[[i*80-8,-590+18-Math.abs(i)*16],[i*80+6,-540+14-Math.abs(i)*18]],14,'#eafff4');
  c.restore();
  // bras
  for(const k of [-1,1]){if(k<0&&o.card>0)continue;L(c,[[k*286,-520],[k*330,-330],[k*92,-300-b*10]],92,F,11);E(c,k*86,-300-b*10,56,48,F,11);L(c,[[k*210,-311-b*7],[k*110,-301-b*10]],70,F)}
  if(o.card>0){const px=lerp(-86,-250,o.card),py=lerp(-300,-560,o.card);L(c,[[-286,-520],[-400,-400],[px,py]],92,F,11);E(c,px,py,58,52,F,11);c.save();c.translate(px,py-70);c.rotate(-.12);c.scale(.5*o.card,.5*o.card);carte(c,0);c.restore()}
  c.restore()}

// carte dorée, 720x440, origine au centre
function carte(c,sh){const g=c.createLinearGradient(-360,-220,360,220);g.addColorStop(0,'#ffe27a');g.addColorStop(.5,'#ffc02e');g.addColorStop(1,'#e8920c');
  c.beginPath();c.roundRect(-360,-220,720,440,44);P(c,g,14);c.save();c.clip();
  c.fillStyle='#27386f';c.fillRect(-360,-220,720,96);
  c.globalAlpha=.65;c.beginPath();const sx=-620+sh*1300;c.moveTo(sx,-240);c.lineTo(sx+110,-240);c.lineTo(sx-60,240);c.lineTo(sx-170,240);c.closePath();c.fillStyle='#fff8d8';c.fill();c.globalAlpha=1;c.restore();
  c.beginPath();c.roundRect(-360,-220,720,440,44);P(c,null,14);
  c.font='800 62px Baloo';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffd23f';c.fillText('CARTE OFFICIELLE',0,-168);
  RR(c,-320,-92,210,264,24,'#bfe6ff',9);c.save();c.beginPath();c.roundRect(-316,-88,202,256,20);c.clip();c.translate(-215,64);c.scale(.36,.36);
  for(const k of [-1,1]){E(c,k*178,-150,76,76,'#8a5636',20);E(c,k*178,-146,42,42,'#e2b98d',0)}E(c,0,420,330,260,'#8a5636',20);E(c,0,0,252,212,'#8a5636',20);E(c,0,78,134,96,'#e2b98d',16);E(c,0,30,52,34,OUT,0);for(const k of [-1,1])E(c,k*112,-36,26,30,OUT,0);c.beginPath();c.moveTo(-60,96);c.quadraticCurveTo(0,140,60,96);P(c,null,16);c.restore();
  c.textAlign='left';c.fillStyle='#4a2500';c.font='800 92px Baloo';c.fillText('BRUNO',-74,-34);c.font='800 54px Baloo';c.fillText('CHEF DES',-74,52);c.fillText('CONTRÔLEURS',-74,112)}

// rame : repère monde, sol à y=1260
function wagon(c,t,x0,x1){
  c.fillStyle='#f4e3c4';c.fillRect(x0,-900,x1-x0,2160);
  c.fillStyle='#fff3da';c.fillRect(x0,-900,x1-x0,1120);
  for(let k=Math.floor(x0/620)-1;k*620<x1;k++){const wx=k*620+60;
    RR(c,wx,330,500,430,54,'#1b2452',13);c.save();c.beginPath();c.roundRect(wx+8,338,484,414,46);c.clip();
    const g=c.createLinearGradient(0,330,0,760);g.addColorStop(0,'#141a40');g.addColorStop(1,'#33407f');c.fillStyle=g;c.fillRect(wx,330,500,430);
    for(let i=0;i<9;i++){const sp=980,per=1900,px=((i*211-t*sp+k*620*0)%per+per)%per-200+wx-300;c.fillStyle=i%3?'rgba(255,214,120,.85)':'rgba(140,220,255,.8)';c.beginPath();c.roundRect(px,400+(i*67)%290,150+(i%4)*50,9,5);c.fill()}
    c.fillStyle='rgba(255,255,255,.10)';c.beginPath();c.moveTo(wx+60,330);c.lineTo(wx+190,330);c.lineTo(wx+40,760);c.lineTo(wx-90,760);c.fill();c.restore()}
  c.fillStyle='#2e9aa0';c.fillRect(x0,850,x1-x0,410);c.fillStyle='#258086';c.fillRect(x0,1150,x1-x0,110);c.fillStyle='#ffc93c';c.fillRect(x0,838,x1-x0,20);
  L(c,[[x0,838],[x1,838]],7,OUT);L(c,[[x0,859],[x1,859]],7,OUT);
  // plan de ligne
  RR(c,x0-20,170,x1-x0+40,92,0,'#fff',8);L(c,[[x0,216],[x1,216]],14,'#ff6b4a');for(let i=Math.floor(x0/150);i*150<x1;i++)E(c,i*150,216,14,14,'#fff',7);
  // sol
  c.fillStyle='#5c5470';c.fillRect(x0,1260,x1-x0,1400);c.fillStyle='#4c4560';for(let i=Math.floor(x0/120);i*120<x1;i++){c.beginPath();c.ellipse(i*120+(i%2)*20,1330+((i*53)%9)*60,11,5,0,0,TAU);c.fill()}
  c.fillStyle='rgba(0,0,0,.18)';c.fillRect(x0,1260,x1-x0,26);L(c,[[x0,1260],[x1,1260]],10,OUT)}
function poignees(c,t,x0,x1){L(c,[[x0,120],[x1,120]],20,'#d8dde8',6);for(let i=Math.floor(x0/230);i*230<x1;i++){const a=Math.sin(t*3.1+i*.6)*.09;c.save();c.translate(i*230+90,120);c.rotate(a);L(c,[[0,0],[0,96]],14,'#ff6b4a',5);c.beginPath();c.arc(0,136,36,0,TAU);c.lineWidth=26;c.strokeStyle=OUT;c.stroke();c.lineWidth=13;c.strokeStyle='#fff';c.stroke();c.restore()}}
function barre(c,x){L(c,[[x,-200],[x,1300]],22,'#ffc93c',7)}
function banquette(c,x,w){RR(c,x,760,w,420,60,'#e4573d',11);for(let i=1;i<w/210;i++)L(c,[[x+i*210,790],[x+i*210,1080]],7,'#b83c27');RR(c,x-24,1070,w+48,130,44,'#f06a4d',11);c.fillStyle='#3b3450';c.fillRect(x+30,1200,w-60,74);RR(c,x+30,1196,w-60,80,6,'#3b3450',9)}

function sousTitre(c,txt,y,k,size=112,col='#fff',hl=null){if(!txt)return;c.save();c.translate(540,y);const s=.7+.3*back(clamp(k));c.scale(s,s);c.font=`800 ${size}px Baloo`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
  const lines=txt.split('\n');lines.forEach((l,i)=>{const yy=(i-(lines.length-1)/2)*size*.98;c.lineWidth=30;c.strokeStyle='#1b1226';c.strokeText(l,0,yy+5);c.fillStyle=hl===i?'#ffd23f':col;c.fillText(l,0,yy)});c.restore()}

const TH={nuit:['#1c2a66','#16204d','#2a2350','#171230','120,110,230'],foret:['#14584a','#0f463c','#1d3a34','#0d1f1c','80,200,150'],brique:['#8a3226','#6e271e','#3a2033','#1d1020','240,130,90'],violet:['#51307f','#412768','#2b2257','#151030','180,110,240']};
function bandeau(c,t,y,fin=2.4){if(!CFG.prev||t>=fin)return false;const k=back(seg(t,0,.22))*(1-seg(t,fin-.2,fin));if(k<=0)return true;c.save();c.translate(478,y);c.scale(Math.max(.01,k),Math.max(.01,k));c.font='800 54px Baloo';const w=Math.min(860,c.measureText(CFG.prev).width+80);RR(c,-w/2,-56,w,112,34,'#ffd23f',11);c.textAlign='center';c.textBaseline='middle';c.fillStyle=OUT;c.fillText(CFG.prev,0,6,800);c.restore();return true}
