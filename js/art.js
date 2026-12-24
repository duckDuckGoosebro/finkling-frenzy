// Pixel sprites (from critters.js) and HD scenery (drawn as shapes at full screen sharpness).
const INK='#1c2438', TAU=Math.PI*2;
const rnd=n=>{const x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)};
function P(c,fill,fn,lw=0,ink=INK){c.beginPath();fn(c);if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=ink;c.stroke()}}
const ell=(x,y,a,b,r=0)=>c=>{c.moveTo(x+a*Math.cos(r),y+a*Math.sin(r));c.ellipse(x,y,a,b,r,0,TAU)};
const box=(x,y,w,h,r=4)=>c=>c.roundRect(x,y,w,h,r);
const poly=(...p)=>c=>{c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath()};
function shade(hex,k){return'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(hex.substr(i,2),16)*k))).toString(16).padStart(2,'0')).join('')}
function lg(c,x0,y0,x1,y1,...k){const g=c.createLinearGradient(x0,y0,x1,y1);k.forEach((q,i)=>g.addColorStop(i/(k.length-1),q));return g}
function rg(c,x,y,r,...k){const g=c.createRadialGradient(x,y,0,x,y,r);k.forEach((q,i)=>g.addColorStop(i/(k.length-1),q));return g}
const canvas=(w,h)=>{const q=document.createElement('canvas');q.width=Math.max(1,w|0);q.height=Math.max(1,h|0);return q};
const FONT='Impact,"Arial Black","Trebuchet MS",sans-serif';
function txt(c,s,x,y,size,fill='#fff',align='center',lw=size*.2){c.font=`${size}px ${FONT}`;c.textAlign=align;c.textBaseline='middle';c.lineJoin='round';if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.strokeText(s,x,y);c.fillStyle='rgba(28,36,56,.9)';c.fillText(s,x+size*.05,y+size*.09)}c.fillStyle=fill;c.fillText(s,x,y)}

/* ---------- sprites ---------- */
const BIG={};
// Doubles a sprite and rounds its stair-steps (Scale2x), for the giants.
function big(n){if(BIG[n])return BIG[n];const[x,y,w,h]=AT[n],a=canvas(w,h),g=a.getContext('2d');g.drawImage(ATL,x,y,w,h,0,0,w,h);const s=new Uint32Array(g.getImageData(0,0,w,h).data.buffer),o=new Uint32Array(w*h*4),at=(i,j)=>i<0||j<0||i>=w||j>=h?0:s[j*w+i];
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const e=at(i,j),b=at(i,j-1),d=at(i-1,j),f=at(i+1,j),v=at(i,j+1),q=(j*4*w)+i*2;o[q]=d==b&&d!=v&&b!=f?d:e;o[q+1]=b==f&&b!=d&&f!=v?f:e;o[q+2*w]=d==v&&d!=b&&v!=f?d:e;o[q+2*w+1]=v==f&&d!=v&&b!=f?f:e}
 const r=canvas(w*2,h*2);r.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(o.buffer),w*2,h*2),0,0);return BIG[n]=r}
function spr(c,n,x,y,w,o={}){const a=AT[n];if(!a)return;const h=w*a[3]/a[2];c.save();c.translate(x,y);if(o.rot)c.rotate(o.rot);c.scale((o.dir||-1)>0?-1:1,o.sy||1);c.imageSmoothingEnabled=false;const oy=o.foot?-h:-h/2;
 if(w/a[2]>4.4)c.drawImage(big(n),-w/2,oy,w,h);else c.drawImage(ATL,a[0],a[1],a[2],a[3],-w/2,oy,w,h);c.restore()}
// Every fish gets a strip of 12 bent copies of its sprite, made the first time it is needed. Whole pixels only, so it stays crisp.
let MOVE={};const MF=12;
function bend(k,u,v,p,mad,w,h){const s=Math.sin(p),c=Math.cos(p),S=Math.sin;let x=u,y=v;
 if(k=='e')y+=S(p-u*6.6)*(mad?.24:.15)*(.3+u*.7);
 else if(k=='r'){if(u>.18&&u<.78)y=.5+(v-.5)/(.77+.23*c);y+=S(p-u*6)*.08*Math.max(0,u-.5)*2}
 else if(k=='j'){x=.5+(u-.5)/(1+.13*s*(1-v))+S(p-v*7)*.16*Math.max(0,v-.4);y+=s*.04*(1-v)}
 else if(k=='o'){const q=Math.max(0,v-.5)*2;x+=S(p-v*5)*.13*q*(u-.5)*2;y+=s*.035*(1-q)+S(p+u*9)*.05*q}
 else if(k=='c'){const o=Math.abs(u-.5);if(o>.27&&v<.62)y+=s*(u<.5?1:-1)*.1;else if(v>.55)y+=S(p*2+u*15)*.05;if(mad)x+=S(p)*.04*v}
 else if(k=='m'){y+=s*(mad?.3:.16)*Math.max(0,u-.4);if(u<.34)x+=S(p+v*4)*.05}
 else{if(k=='p'){const q=1.0+.07*s;x=.5+(u-.5)/q;y=.5+(v-.5)/q}
  if(x>.6)x=.6+(x-.6)/(.79+.21*c); // tail beat
  y+=S(p-u*3.2)*(k=='k'?.1:.075)*u*u;if(v<.3)x+=S(p+1)*(.3-v)*.1;
  if(mad)y+=s*.24*((2*u-1)**2-.35)} // flopping out of water
 return[x*w,y*h]}
function moves(s,mad,hi){const key=s.sp+(mad?1:0)+(hi?2:0);if(MOVE[key])return MOVE[key];
 const[ax,ay,w0,h0]=AT[s.sp],z=hi?2:1,w=w0*z,h=h0*z,a=canvas(w,h),g=a.getContext('2d');hi?g.drawImage(big(s.sp),0,0):g.drawImage(ATL,ax,ay,w,h,0,0,w,h);
 const src=new Uint32Array(g.getImageData(0,0,w,h).data.buffer),p=Math.ceil(Math.max(w,h)*.17),fw=w+2*p,fh=h+2*p,q=canvas(fw*MF,fh),im=q.getContext('2d').createImageData(fw*MF,fh),o=new Uint32Array(im.data.buffer);
 for(let f=0;f<MF;f++)for(let y=0;y<fh;y++)for(let x=0;x<fw;x++){const[X,Y]=bend(s.k,(x-p+.5)/w,(y-p+.5)/h,f/MF*TAU,mad,w,h),i=Math.floor(X),j=Math.floor(Y);if(i>=0&&j>=0&&i<w&&j<h)o[y*fw*MF+f*fw+x]=src[j*w+i]}
 q.getContext('2d').putImageData(im,0,0);return MOVE[key]={q,fw,fh,w}}
const hiRes=(s,L)=>L/AT[s.sp][2]>4.4;
function drawFish(c,s,x,y,t,o={}){const L=o.len||s.len;
 if(s.glow){c.fillStyle=rg(c,x,y,L*.95,'rgba(190,240,255,.42)','rgba(120,200,255,.16)','rgba(120,200,255,0)');c.beginPath();c.arc(x,y,L*.95,0,TAU);c.fill()}
 const m=moves(s,o.mad,hiRes(s,L)),k=L/m.w,rate=Math.max(.8,Math.min(2.4,2.8-L/130))*(o.mad?1.6:1),f=(((t*rate)%1+1)%1*MF)|0,d=o.dir||-1;
 c.save();c.translate(x,y+(o.mad?0:Math.sin(t*3)*3));c.rotate((o.rot||0)+(o.mad?0:Math.sin(t*2.1)*.06));c.scale(-(Math.abs(d)<.12?.12:d),1);c.imageSmoothingEnabled=false;c.drawImage(m.q,f*m.fw,0,m.fw,m.fh,-m.fw*k/2,-m.fh*k/2,m.fw*k,m.fh*k);c.restore()}
const item=(c,n,x,y,w=54,r=0)=>spr(c,'i:'+n,x,y,w,{rot:r});
function drawJunk(c,k,x,y,r=0,z=1){const t=T;
 if(k=='chest'){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z);P(c,lg(c,0,-4,0,24,'#b87434','#6a3c18'),box(-30,-4,60,28,4),2.5);P(c,lg(c,0,-26,0,-2,'#e09a50','#9a5c28'),c=>{c.moveTo(-32,-2);c.bezierCurveTo(-32,-32,32,-32,32,-2);c.closePath()},2.5);for(const q of[-20,20])P(c,lg(c,0,-24,0,24,'#ffe890','#c08a20'),box(q-4,-23+Math.abs(q)*.1,8,46,1),1.6);P(c,lg(c,0,-8,0,8,'#fff2a8','#d8a020'),box(-8,-9,16,17,3),2);P(c,INK,ell(0,-1,2.4,3.4));c.restore();return}
 if(k=='gas'){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z);P(c,lg(c,-22,0,22,0,'#ff8a70','#e0302a','#8a1218'),c=>{c.moveTo(-22,28);c.lineTo(-22,-12);c.lineTo(-10,-24);c.lineTo(22,-24);c.lineTo(22,28);c.closePath()},2.6);P(c,null,box(-4,-34,20,11,4),5);P(c,null,box(-4,-34,20,11,4),2.4,'#e0483c');P(c,lg(c,-26,0,-12,0,'#fff0a0','#d89a20'),poly(-27,-20,-19,-28,-11,-20,-19,-12),2);P(c,null,c=>{c.moveTo(-14,-6);c.lineTo(14,20);c.moveTo(14,-6);c.lineTo(-14,20)},3,'rgba(90,8,14,.55)');txt(c,'GAS',0,7,17,'#fff','center',4);c.restore();return}
 if(k=='dyn'){const f=Math.sin(t*16)>0;c.fillStyle=rg(c,x,y,60*z,f?'rgba(255,90,40,.7)':'rgba(255,210,80,.35)','rgba(255,60,20,0)');c.beginPath();c.arc(x,y,60*z,0,TAU);c.fill();item(c,'🧨',x,y,56*z,r);return}
 if(k=='rocket'){c.fillStyle=rg(c,x,y,58*z,'rgba(210,150,255,.75)','rgba(150,90,255,0)');c.beginPath();c.arc(x,y,58*z,0,TAU);c.fill();item(c,'⭐',x,y,48*z,r);return}
 item(c,k=='smoke'?'ink':k,x,y,54*z,r)}
const drawFood=(c,k,x,y,r=0,z=1)=>item(c,k,x,y,30*z,r);
function drawLure(c,x,y,t,drill,tilt){c.save();c.translate(x,y);c.rotate(tilt||0);
 if(drill){for(let i=0;i<7;i++){const a=(t*60+i*9)%60;c.fillStyle=`rgba(255,${230-a*2.6|0},${90-a|0},${.55*(1-a/60)})`;c.beginPath();c.arc(Math.sin(i*9+t*30)*6,-26-a,9*(1-a/90),0,TAU);c.fill()}
  P(c,lg(c,-18,0,18,0,'#8a3010','#ff9a40','#ffd890','#e87820','#7a2a0c'),box(-17,-36,34,30,7),2.2);P(c,lg(c,-14,0,14,0,'#30343c','#9aa4b0','#30343c'),box(-13,-8,26,9,3),2);
  const cone=poly(-13,1,13,1,0,44),m=drill>1?['#2a90c0','#e8ffff','#58d0f0']:['#5a6470','#ffffff','#8a96a4'];P(c,lg(c,-13,0,13,0,m[0],m[1],m[2],m[0]),cone,2.2);c.save();c.beginPath();cone(c);c.clip();c.strokeStyle='rgba(20,30,50,.6)';c.lineWidth=3;for(let i=-1;i<6;i++){const q=i*10+(t*170)%10;c.beginPath();c.moveTo(-14,q);c.lineTo(14,q+8);c.stroke()}c.restore()}
 else{c.strokeStyle=INK;c.lineWidth=7;c.lineCap='round';const h=c=>{c.beginPath();c.moveTo(0,4);c.lineTo(0,24);c.arc(-9,24,9,0,2.7)};h(c);c.stroke();c.strokeStyle=lg(c,-18,0,4,0,'#8a98a8','#ffffff','#a8b4c0');c.lineWidth=3.6;h(c);c.stroke();
  P(c,lg(c,-3,0,3,0,'#ffe9a0','#c88a20'),box(-3,-44,6,14,2),2);P(c,rg(c,-5,-20,30,'#d8fff0','#28c0a0','#0a5a54'),ell(0,-13,13,19),2.4);P(c,lg(c,-13,0,13,0,'#ffe27a','#ff9a30','#c85a10'),c=>{c.ellipse(0,-13,13,19,0,-.25,Math.PI+.25);c.closePath()});P(c,'rgba(255,255,255,.6)',ell(-5,-22,2.6,5,.3))}
 c.restore()}

/* ---------- Bubba, a pixel sprite like everybody else. Drawn once per pose, feet at 0,0 ---------- */
const HERO={},HU=4;
function hero(pose,f,look,soot){const key=[pose,f,soot?1:0,...Object.keys(WEAR).map(k=>look[k])].join();if(HERO[key])return HERO[key];
 const q=canvas(80,84),g=q.getContext('2d'),r=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(40+x,78+y,w,h)},ln=(c,x0,y0,x1,y1,w=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)r(c,Math.round(x0+(x1-x0)*i/n)-(w>>1),Math.round(y0+(y1-y0)*i/n)-(w>>1),w,w)};
 const is=k=>WEAR[k].items[look[k]][1],[A,B,C]=is('camo').split(','),lady=is('body')=='f',style=is('style'),beard=is('beard'),top=is('top'),feet=is('feet'),eyes=is('eyes'),neck=is('neck'),hair=is('hair'),hd=shade(hair,.7),hl=shade(hair,1.35),hat=is('hat'),bare=hat=='none'||hat=='band',sk=soot?'#7a685c':is('skin'),sd=shade(sk,.8),sl=shade(sk,1.1),up=pose=='cheer'||pose=='slash',b=f&1,y=-b;
 const hand={idle:[[-11,-12],[11,-12]],reel:[[-4,-13],[8,-15]],cast:f?[[-3,-26],[9,-27]]:[[2,-24],[-9,-28]],slash:f?[[-12,-17],[12,-30]]:[[-12,-15],[14,-19]],cheer:[[-13,-31],[13,-31]]}[pose];
 // hair behind the body
 if(style=='mullet'){r(hd,-10,-30+y,20,17);r(hair,-9,-30+y,18,15);for(let i=0;i<5;i++)r(i%2?hd:hair,-10+i*4,-14+y+(i%2),4,3+(f>1&&i%2))}
 if(style=='long'){r(hd,-11,-33+y,22,21);r(hair,-10,-33+y,20,19);for(let i=0;i<6;i++)r(i%2?hd:hair,-11+i*4,-13+y,i==5?2:4,2+(i+b)%2)}
 if(style=='bob'){r(hd,-11,-33+y,22,13);r(hair,-10,-33+y,20,12)}
 if(style=='pony'){r('#e83830',8,-33+y,2,3);r(hair,10,-34+y,4,5);r(hair,11,-30+y,4,11);r(hd,14,-29+y,1,9);r(hair,11+b,-19+y,3,4)}
 if(style=='afro')for(let i=-13;i<=12;i++){const w=Math.round(Math.sqrt(169-i*i)*1.05);r(hd,-w,-31+i+y,w*2,1);r(hair,-w+1,-31+i+y,Math.max(1,w*2-3),1);if(i%3==0)r(hl,-w+4+(i&3),-31+i+y,3,1)}
 // legs, bare feet
 for(const k of[-7,1]){r(A,k,-10,6,8);r(B,k+1,-8,2,2);r(C,k+3,-6,2,2);r(shade(A,.75),k,-3,6,1);const x=k-(k<0?1:0);if(feet=='bare'){r(sk,x,-2,7,2);r(sd,k,-1,6,1)}if(feet=='boots'){r('#f0c430',k,-7,6,5);r('#fff0a0',k+1,-7,1,4);r('#d09818',x,-3,7,3);r('#8a5c10',x,-1,7,1)}if(feet=='kicks'){r('#e8483c',x,-4,7,2);r('#fff',x+2,-4,2,1);r('#fff',x,-2,7,2);r('#b8c0cc',x,-1,7,1)}}
 // back arm
 const sleeve=top=='vest'||top=='life'?0:top=='flannel'?.8:.45,sc1=top=='bib'?'#f0ead8':A,sc2=top=='bib'?'#c8c0ac':B,arm=(c,s,x0,y0,q)=>{ln(c,x0,y0,q[0],q[1]+y,3);if(sleeve)ln(s,x0,y0,Math.round(x0+(q[0]-x0)*sleeve),Math.round(y0+(q[1]+y-y0)*sleeve),4)};
 arm(sd,sc2,lady?-6:-7,-19+y,hand[0]);r(sk,hand[0][0]-1,hand[0][1]-1+y,3,3);
 // body
 const torso=c=>{if(lady){r(c,-7,-20+y,14,5);r(c,-6,-15+y,12,4);r(c,-7,-12+y,14,3)}else r(c,-8,-20+y,16,11)},x0=lady?-7:-8,tw=lady?14:16;
 if(top=='vest'){if(lady){torso(A);r(C,-3,-19+y,2,6);r(sk,-2,-20+y,4,1)}else{torso(sk);r(sl,-4,-14+y,5,1);r(sd,-5,-11+y,10,1);r(sd,0,-13+y,1,1)}r('#30344c',x0,-20+y,5,lady?5:7);r('#464c6c',x0,-20+y,2,lady?5:7);r('#20243a',x0+tw-5,-20+y,5,lady?5:7);if(!lady)r('#30344c',-8,-14+y,2,4);if(!lady)r('#20243a',6,-14+y,2,4);r(A,x0+3,-18+y,2,2);r(A,x0+tw-5,-18+y,2,2)}
 if(top=='tee'){torso(A);r(C,x0+1,-19+y,2,7);r(B,x0+tw-2,-19+y,2,8);r(sk,-2,-20+y,4,1);r('#fff',-3,-16+y,5,2);r('#fff',2,-17+y,2,1);r('#fff',2,-14+y,2,1);r('#20283c',-2,-16+y,1,1)}
 if(top=='bib'){torso('#f0ead8');r('#c8c0ac',x0+tw-2,-20+y,2,9);r(A,-5,-17+y,10,8);r(A,x0,-12+y,tw,3);r(B,-5,-20+y,2,3);r(B,3,-20+y,2,3);r('#ffd840',-5,-17+y,2,1);r('#ffd840',3,-17+y,2,1);r(B,-2,-15+y,4,3);r(C,-2,-15+y,4,1)}
 if(top=='flannel'){torso(A);for(let i=0;i<4;i++)r(B,x0+1+i*4,-20+y,1,10);for(const q of[-18,-14])r(B,x0+(lady&&q==-14?1:0),q+y,tw-(lady&&q==-14?2:0),1);r(C,0,-20+y,1,10);r(sk,-2,-20+y,4,1)}
 if(top=='island'){torso(A);for(const[i,j]of[[-6,-18],[-2,-15],[3,-18],[4,-13],[-5,-12]]){r('#fff',i,j+y,3,1);r('#fff',i+1,j-1+y,1,3);r('#ffd840',i+1,j+y,1,1)}r(sk,-2,-20+y,4,2);r(sk,-1,-18+y,2,1)}
 if(top=='life'){torso('#f07820');r('#ffa850',x0+1,-19+y,2,7);r('#b84c10',-1,-20+y,2,10);r('#fff',x0+(lady?1:0),-15+y,tw-(lady?2:0),2);r('#20283c',-2,-15+y,4,2);r(sk,-2,-20+y,4,1)}
 if(top!='bib'){r(B,x0,-11+y,tw,2);r(C,x0+2,-11+y,3,1);r('#f8d040',-2,-12+y,4,3);r('#b88010',-1,-11+y,2,1)}
 if(neck=='chain')for(const[i,j]of[[-4,-19],[-3,-18],[-2,-17],[0,-16],[2,-17],[3,-18]])r('#ffe060',i,j+y,2,1);if(neck=='scarf'){r('#e83830',-7,-21+y,14,3);r('#a81c20',-7,-19+y,14,1);r('#e83830',4,-19+y,3,7+b)}
 // head
 r(sk,-8,-33+y,16,13);r(sk,-9,-28+y,18,4);r(sl,-6,-32+y,7,3);r(sd,-7,-21+y,14,1);r(sd,-9,-25+y,1,1);r(sd,8,-25+y,1,1);
 if(style=='bald'||style=='hawk'){r(sk,-7,-35+y,14,3);r(sl,-5,-35+y,5,1)}
 if(style=='hawk'){r(hd,-8,-33+y,1,4);r(hd,7,-33+y,1,4);r(hair,-2,-37+y,4,6);if(bare){r(hair,-2,-43+y,4,7);r(hl,-2,-43+y,1,9);r(hd,1,-41+y,1,8)}}
 else if(style!='bald'){r(hair,-8,-36+y,16,5);r(hl,-5,-36+y,6,1);r(hl,-6,-35+y,2,1);for(const i of[-6,-2,3])r(hair,i,-31+y,2,1);
  const n={long:17,bob:11,afro:8,short:4,mullet:7}[style]||5;r(hair,-9,-34+y,style=='short'?2:3,n);r(hair,style=='short'?7:6,-34+y,style=='short'?2:3,n);if(n>8){r(hd,-9,-34+n+y-1,3,1);r(hd,6,-34+n+y-1,3,1)}
  if(style=='bun'&&bare){r(hair,-4,-42+y,8,6);r(hl,-3,-42+y,3,1);r(hd,-4,-37+y,8,1)}
  if(style=='braids')for(const x of[-11,8]){for(let i=0;i<6;i++)r(i%2?hd:hair,x+(i%2),-28+i*3+y,3,3);r('#ffd840',x,-10+y,3,1);r(hair,x,-9+y,3,2)}}
 if(beard=='stub')for(let i=0;i<7;i++)r(sd,-6+i*2,-22+y-(i%2),1,1);
 // face
 if(eyes=='avi'||eyes=='pink'){const e=eyes=='pink'?'#f860a8':'#20283c',s=eyes=='pink'?'#ffc8e0':'#78a8e8';r(e,-7,-29+y,14,2);r(e,-7,-28+y,6,4);r(e,1,-28+y,6,4);r(s,-6,-28+y,2,1);r(s,2,-28+y,2,1)}
 else if(eyes=='weld'){r('#e08828',-8,-30+y,16,6);r('#68d8f0',-6,-29+y,5,4);r('#68d8f0',1,-29+y,5,4);r('#e8ffff',-5,-29+y,2,1);r('#e8ffff',2,-29+y,2,1)}
 else if(eyes=='star')for(const k of[-7,1]){r('#ffc820',k+2,-30+y,2,6);r('#ffc820',k,-28+y,6,2);r('#ffc820',k+1,-26+y,4,1);r('#fff6b0',k+2,-28+y,1,1);r('#ffc820',-1,-28+y,2,1)}
 else{for(const k of[-5,3]){r('#fff',k,-28+y,3,3);r('#20283c',k+1,-28+y,2,3);r(shade(hair,.6),k,-30+y,3,1);if(lady){r('#20283c',k-(k<0?1:0),-29+y,4,1)}}
  if(eyes=='round'||eyes=='square')for(const k of[-6,2]){const e=eyes=='round'?'#c89020':'#20283c',q=eyes=='round'?1:0;r(e,k+q,-30+y,5-q*2,1);r(e,k+q,-25+y,5-q*2,1);r(e,k-1+q*0,-29+y,1,4);r(e,k+5,-29+y,1,4);r(e,-1,-28+y,2,1)}
  if(eyes=='patch'){r('#20283c',2,-29+y,5,5);r('#20283c',-8,-31+y,11,1);r('#20283c',6,-30+y,2,1)}}
 r(sd,-1,-25+y,2,2);if(up||pose=='cast'){r('#8a2030',-3,-23+y,6,2);r('#fff',-2,-23+y,4,1)}else if(lady){r('#d04858',-2,-23+y,4,1);r('#a83048',-2,-22+y,4,1)}else{r(shade(sk,.62),-3,-22+y,6,1);r(shade(sk,.62),3,-23+y,1,1)}
 if(beard=='stache'||beard=='full'||beard=='long'){r(hair,-4,-24+y,8,1);r(hair,-5,-23+y,2,1);r(hair,3,-23+y,2,1);r(hl,-3,-24+y,2,1)}
 if(beard=='goat'){r(hair,-2,-21+y,4,3);r(hd,-1,-18+y,2,1)}
 if(beard=='full'||beard=='long'){r(hair,-9,-26+y,2,5);r(hair,7,-26+y,2,5);r(hair,-8,-21+y,16,3);r(hd,-6,-18+y,12,1);r(hair,-7,-23+y,3,2);r(hair,4,-23+y,3,2)}
 if(beard=='long'){r(hair,-6,-18+y,12,4);r(hair,-4,-14+y,8,3);r(hd,-2,-11+y,4,1);r(hd,-3,-17+y,1,5);r(hd,2,-17+y,1,5)}
 if(neck=='mask'){r('#30344c',-8,-25+y,16,5);r('#464c6c',-7,-25+y,7,1)}
 if(neck=='hoops')for(const x of[-10,8]){r('#ffd840',x,-24+y,2,1);r('#ffd840',x-(x<0?1:0),-23+y,1,2);r('#ffd840',x+(x<0?1:2),-23+y,1,2);r('#ffd840',x,-21+y,2,1)}
 if(neck=='bow'){r('#e83830',-5,-20+y,4,4);r('#e83830',1,-20+y,4,4);r('#a81c20',-1,-19+y,2,2)}
 // hat
 if(hat=='band'){r(A,-9,-33+y,18,3);r(B,-6,-32+y,3,1);r('#d0d8e0',-4,-33+y,8,3);r('#8a98a8',-1,-32+y,2,1);r(A,9,-32+y,5,2);r(B,12,-31+y+b,4,2)}
 if(hat=='cap'){const h=A;r(h,-9,-38+y,18,6);r(h,-7,-40+y,14,2);r(shade(h,1.3),-6,-39+y,5,1);{r('#fff',-4,-37+y,8,4);r(h,-1,-36+y,2,2);r(shade(h,.7),-10,-32+y,20,2)}}
 if(hat=='cone'){r('#e8701c',-11,-34+y,22,3);for(let i=0;i<13;i++)r(i>3&&i<7?'#fff':'#ff8a28',-7+(i>>1),-35-i+y,14-(i>>1)*2,1)}
 if(hat=='straw'){r('#f0d070',-8,-39+y,16,5);r('#fff0a8',-6,-39+y,6,1);r('#d83a34',-8,-35+y,16,2);r('#e0b850',-14,-33+y,28,3);r('#b08828',-14,-31+y,28,1)}
 if(hat=='rag'){r(A,-9,-37+y,18,5);r(B,-9,-33+y,18,1);r(C,-5,-36+y,2,2);r(C,2,-35+y,2,2);r(A,9,-34+y,4,2);r(B,11,-32+y+b,3,4)}
 if(hat=='cowboy'){r('#9a6434',-7,-41+y,14,8);r('#c08850',-5,-41+y,4,2);r('#5a3414',-7,-35+y,14,2);r('#9a6434',-14,-34+y,28,3);r('#9a6434',-15,-36+y,3,3);r('#9a6434',12,-36+y,3,3);r('#6a4018',-13,-32+y,26,1)}
 if(hat=='crown'){r('#f8c830',-8,-37+y,16,5);for(const i of[-8,-3,2,6])r('#f8c830',i,-41+y,2,4);r('#fff0a0',-7,-37+y,6,1);r('#e83830',-5,-35+y,2,2);r('#3a90f0',-1,-35+y,2,2);r('#30b860',3,-35+y,2,2)}
 if(hat=='beanie'){r(A,-8,-40+y,16,6);r(A,-6,-42+y,12,2);r(C,-5,-41+y,4,1);r(B,-9,-35+y,18,3);for(let i=0;i<9;i+=2)r(A,-8+i*2,-35+y,1,3);r('#fff',-2,-45+y,4,3)}
 if(hat=='bucket'){r('#d8c48c',-7,-41+y,14,7);r('#f0e0b0',-5,-41+y,5,1);r('#8a7440',-8,-36+y,16,1);r('#c8b070',-11,-35+y,22,3);r('#8a7440',-11,-33+y,22,1);r('#e83830',-5,-38+y,2,2);r('#3a90f0',0,-38+y,2,2);r('#40b850',4,-38+y,2,2)}
 if(hat=='captain'){r('#fff',-10,-41+y,20,5);r('#d0d8e4',-9,-37+y,18,1);r('#20305c',-8,-36+y,16,3);r('#ffd040',-2,-39+y,4,4);r('#10182c',-9,-33+y,18,2)}
 if(hat=='flower'){r('#3a8a3c',-9,-34+y,18,2);for(let i=0;i<5;i++){const c=['#ff70a8','#ffd840','#fff','#a070ff','#ff7050'][i],x=-9+i*4;r(c,x,-35+y,3,1);r(c,x+1,-36+y,1,3);r(c=='#ffd840'?'#e88020':'#ffd840',x+1,-35+y,1,1)}}
 for(const[h,n]of[['nip','pond0'],['newt','cove12']])if(hat==h){const[ax,ay,w,v]=AT[n];g.drawImage(ATL,ax,ay,w,v,40-(w>>1),78-33-v+3+y,w,v)}
 // front arm and what it holds
 const[hx,hy]=hand[1];if(pose=='reel')ln('#9a5c28',hx-3,hy+4+y,26,-38+y);if(pose=='cast')f?ln('#9a5c28',hx-2,hy+4+y,28,-42+y):ln('#9a5c28',hx+3,hy+3+y,-28,-46+y);
 if(pose=='reel'||pose=='cast')r('#c8d4e0',hx-1,hy+2+y,3,3);
 arm(sk,sc1,lady?6:7,-18+y,[hx,hy]);if(!sleeve)r(sd,6,-17+y,2,2);r(sk,hx-1,hy-1+y,4,4);
 if(up){const o=(x,y0)=>{r('#6a3c1c',x-1,y0+1,3,4);r('#f0c040',x-2,y0,5,1);r('#d8e4f0',x-1,y0-12,3,12);r('#ffffff',x-1,y0-12,1,12);r('#d8e4f0',x,y0-13,1,1)};o(hx+1,hy-5+y);if(pose=='cheer')o(hand[0][0],hand[0][1]-5+y)}
 // one dark pixel all round
 const d=g.getImageData(0,0,80,84),a=new Uint32Array(d.data.buffer),o=a.slice();for(let i=80;i<a.length-80;i++)if(!(a[i]>>>24)&&((a[i-1]>>>24)||(a[i+1]>>>24)||(a[i-80]>>>24)||(a[i+80]>>>24)))o[i]=0xff2c2018;d.data.set(new Uint8ClampedArray(o.buffer));g.putImageData(d,0,0);return HERO[key]=q}
function drawBubba(c,x,y,z,t,pose,look,o={}){const f=pose=='slash'||pose=='cheer'?(t*7|0)%2:pose=='cast'?(G&&G.t>.28?1:0):(t*2.2|0)%2;const k=HU*z;c.save();c.translate(x,y);c.imageSmoothingEnabled=false;c.drawImage(hero(pose,f,look,o.soot),-40*k,-78*k,80*k,84*k);c.restore()}

/* ---------- HD plants and buildings. 0,0 = middle of the base ---------- */
function blob(c,x,y,r,col,sd){ // leafy ball lit from the upper right
 c.fillStyle=rg(c,x+r*.3,y-r*.35,r*1.35,shade(col,1.55),col,shade(col,.45));c.beginPath();for(let i=0;i<=22;i++){const a=i/22*TAU,q=r*(1+.09*Math.sin(i*2.9+sd)+.05*Math.sin(i*5.3+sd*3));c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q*.92)}c.fill();
 for(let i=0;i<r*1.5;i++){const a=rnd(i+sd)*TAU,q=Math.sqrt(rnd(i*3+sd))*r*.93,px=x+Math.cos(a)*q,py=y+Math.sin(a)*q*.9,l=(Math.cos(a)*q*.5-Math.sin(a)*q)/r;c.fillStyle=l>.15?`rgba(235,255,170,${.12+.24*l})`:`rgba(0,24,34,${.09-.12*l})`;c.beginPath();c.ellipse(px,py,r*.095,r*.05,rnd(i+9)*3,0,TAU);c.fill()}}
const trunk=(c,w,h,a='#8a5c34')=>{P(c,lg(c,-w,0,w,0,shade(a,.45),shade(a,1.2),shade(a,.6)),c=>{c.moveTo(-w*1.5,0);c.quadraticCurveTo(-w*.8,-h*.2,-w*.7,-h);c.lineTo(w*.7,-h);c.quadraticCurveTo(w*.8,-h*.2,w*1.5,0);c.closePath()});c.strokeStyle='rgba(20,10,10,.25)';c.lineWidth=1.2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-w*.5+i*w*.33,-2);c.lineTo(-w*.4+i*w*.27,-h);c.stroke()}};
function tree(c,k,x,y,z,s=0,tint='#3f9a4c'){c.save();c.translate(x,y);c.scale(z,z);
 if(k=='tree'){ // the round-topped kind that fences off every route
  trunk(c,9,34);for(const[a,b,r]of[[-24,-44,25],[24,-44,25],[0,-50,30],[-15,-74,23],[15,-76,23],[0,-100,21]])blob(c,a,b,r,tint,s+a+b)}
 if(k=='pine'){trunk(c,7,30,'#6a4a34');for(let i=0;i<6;i++){const w=46-i*7,b=-18-i*23;c.fillStyle=lg(c,-w,0,w,0,shade(tint,.38),shade(tint,.72),shade(tint,1.2));c.beginPath();c.moveTo(0,b-44);for(let j=0;j<=9;j++){const q=j/9*2-1;c.lineTo(q*w,b+7*Math.sin(j*3.1+s)+6*(1-q*q)+(j%2?-5:3))}c.closePath();c.fill();c.strokeStyle='rgba(220,255,190,.2)';c.lineWidth=1.3;for(let j=0;j<8;j++){const q=rnd(j+i*9+s)*1.3-.35;c.beginPath();c.moveTo(q*w*.5,b-16);c.lineTo(q*w*.85,b-1);c.stroke()}}}
 if(k=='palm'){c.lineCap='round';for(let i=0;i<15;i++){const q=i/15,px=q*q*34,w=15-q*6;P(c,lg(c,px-w/2,0,px+w/2,0,'#6a4426','#d0a068','#7a5230'),box(px-w/2,-q*150-12,w,13,3))}
  for(let i=0;i<9;i++){c.save();c.translate(34,-154);const a=-3.3+i*.47;c.rotate(a);c.scale(1,a<-1.57?-1:1);const L=78+rnd(i+s)*16;P(c,lg(c,0,0,L,0,'#2a7a3c','#5cc050','#a8e060'),c=>{c.moveTo(0,-2);c.quadraticCurveTo(L*.5,-24,L,14);for(let j=6;j>0;j--){const q=j/7;c.lineTo(L*q+3,16*q*q-16*q*(1-q)*2+9);c.lineTo(L*q-4,14*q*q-22*q*(1-q)*2+2)}c.closePath()});c.strokeStyle='rgba(255,255,190,.45)';c.lineWidth=1.5;c.beginPath();c.moveTo(0,-1);c.quadraticCurveTo(L*.5,-20,L-3,13);c.stroke();c.restore()}for(const q of[26,38,33])P(c,rg(c,q+2,-150,9,'#c88a50','#5a3014'),ell(q,-146+(q%5),7,7.5))}
 if(k=='swamp'){trunk(c,12,150,'#6a5c48');for(const q of[-1,1]){c.strokeStyle='#4a4034';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(0,-112);c.quadraticCurveTo(q*28,-130,q*54,-150);c.stroke()}for(const[a,b,r]of[[-56,-156,28],[54,-160,30],[-20,-172,32],[22,-178,32],[0,-196,26]])blob(c,a,b,r,shade(tint,.8),s+a);c.lineWidth=2;for(let i=0;i<22;i++){const a=-78+i*7.4,l=30+rnd(i+s)*54;c.strokeStyle=`rgba(${150+rnd(i)*40|0},180,130,.55)`;c.beginPath();c.moveTo(a,-140-rnd(i+4)*16);c.quadraticCurveTo(a+3,-130+l*.5,a+rnd(i)*6-3,-138+l);c.stroke()}}
 if(k=='dead'){c.strokeStyle='#1a0c12';c.lineCap='round';const br=(x,y,a,l,w)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();if(w>2){br(X,Y,a-.35-rnd(l+s)*.4,l*.72,w*.64);br(X,Y,a+.3+rnd(l*2+s)*.4,l*.74,w*.64)}};br(0,2,-1.57,46,12)}
 if(k=='rock'){P(c,lg(c,-60,-60,60,0,'#5a6470','#a8b4bc','#e8f0ec','#7a8890'),c=>{c.moveTo(-78,2);for(const[a,b]of[[-70,-30],[-44,-52],[-20,-84],[8,-92],[30,-62],[58,-46],[80,2]])c.lineTo(a+rnd(a+s)*9,b);c.closePath()});for(let i=0;i<46;i++){const a=rnd(i+s)*120-60,b=-rnd(i*3+s)*(74-Math.abs(a)*.9);c.fillStyle=i%2?'rgba(255,255,255,.14)':'rgba(10,30,50,.16)';c.beginPath();c.moveTo(a,b);c.lineTo(a+9+rnd(i)*9,b+5);c.lineTo(a+2,b+11);c.fill()}for(let i=0;i<7;i++)blob(c,-44+i*14,-4-rnd(i+s)*18,7,'#4aa05a',i)}
 c.restore()}
// kind: house, mart, center, gym, lab, hut, day
function house(c,k,x,y,z,lvl=1,t=0){const Q={house:['#d8583c','#f4e8d0',96],mart:['#e08a2c','#f6ead0',92],center:['#28a098','#fff2dc',104],gym:['#8a4a9a','#f0ead8',108],lab:['#8a98a8','#f4f6f8',112],hut:['#7a9a40','#d8b888',72],day:['#48a870','#fbeecb',96]}[k],[rf,wl,w]=Q,h=44,d=k=='gym'||k=='center'?46:40;c.save();c.translate(x,y);c.scale(z,z);
 P(c,'rgba(10,30,30,.28)',ell(8,2,w*.62,12));
 // wall
 P(c,lg(c,0,-h,0,0,shade(wl,.8),wl,shade(wl,.9)),box(-w/2,-h,w,h,2),1.6,shade(wl,.45));c.strokeStyle='rgba(60,50,60,.13)';c.lineWidth=1;for(let i=1;i<6;i++){c.beginPath();c.moveTo(-w/2,-h+i*7.4);c.lineTo(w/2,-h+i*7.4);c.stroke()}P(c,lg(c,0,-6,0,0,'#8a8c98','#5c5e6c'),box(-w/2-2,-6,w+4,6,1));
 // roof with rows of tiles
 const rp=poly(-w/2-9,-h+4,-w/2+7,-h-d,w/2-7,-h-d,w/2+9,-h+4);P(c,'rgba(20,20,50,.3)',poly(-w/2,-h+4,w/2,-h+4,w/2,-h+11,-w/2,-h+11));P(c,lg(c,0,-h-d,0,-h+4,shade(rf,1.35),rf,shade(rf,.68)),rp);c.save();c.beginPath();rp(c);c.clip();for(let r=0;r<8;r++){const yy=-h-d+r*(d+4)/8+5;c.strokeStyle='rgba(30,10,30,.32)';c.lineWidth=1.3;c.beginPath();c.moveTo(-w,yy);c.lineTo(w,yy);c.stroke();c.strokeStyle='rgba(255,255,255,.2)';c.beginPath();c.moveTo(-w,yy+1.4);c.lineTo(w,yy+1.4);c.stroke();for(let i=-w;i<w;i+=9){c.strokeStyle='rgba(30,10,30,.2)';c.beginPath();c.moveTo(i+(r%2)*4.5,yy);c.lineTo(i+(r%2)*4.5,yy+(d+4)/8);c.stroke()}}c.restore();P(c,null,rp,1.8,shade(rf,.4));P(c,lg(c,0,-h-d-3,0,-h-d+3,shade(rf,1.6),shade(rf,.9)),box(-w/2+5,-h-d-3,w-10,6,3),1.2,shade(rf,.4));P(c,lg(c,0,-h+1,0,-h+7,'#ffffff','#c8ccd8'),box(-w/2-10,-h+2,w+20,5,2),1,'#6a6c80');
 // door, windows
 const win=(wx,ww=17)=>{P(c,'#fff',box(wx-ww/2-2,-33,ww+4,18,2),1,'#7a7c90');P(c,lg(c,wx-8,-31,wx+8,-17,'#5aa0d8','#c8f0ff','#78bce8'),box(wx-ww/2,-31,ww,14,1));c.fillStyle='#fff';c.fillRect(wx-.8,-31,1.6,14);c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(wx-ww/2,-20);c.lineTo(wx-ww/2+8,-31);c.lineTo(wx-ww/2+11,-31);c.lineTo(wx-ww/2,-17);c.fill()};
 if(k=='mart'||k=='center'||k=='lab'){P(c,lg(c,-14,0,14,0,'#7ab8e0','#e0f8ff','#7ab8e0'),box(-14,-29,28,29,2),1.6,'#4a5068');c.fillStyle='#4a5068';c.fillRect(-.8,-29,1.6,29);win(-w/2+15);win(w/2-15)}else{P(c,lg(c,-9,0,9,0,'#7a4a26','#b87840','#6a3e1e'),box(-9,-27,18,27,2),1.5,'#40220e');P(c,'#ffd860',ell(5,-13,1.7,1.7));if(w>80){win(-w/2+17);win(w/2-17)}else win(-w/2+13,12)}
 // what kind of place it is
 const sg=(s,col)=>{P(c,lg(c,0,-h-28,0,-h-10,shade(col,1.3),col),box(-27,-h-29,54,19,4),1.8,'#fff');txt(c,s,0,-h-19,15,'#fff','center',0)};
 if(k=='mart')sg('BAIT','#a8501c');if(k=='lab')sg('SODA','#4a6a88');if(k=='gym')sg('DOJO','#5c2c70');if(k=='day')sg('FISH','#2c8850');if(k=='hut')txt(c,'LOOT',0,-h-14,15,'#fffbe0');
 if(k=='center')sg('DINER','#0c6a68')
 if(k=='house'){P(c,lg(c,20,0,34,0,'#8a4030','#c87058'),box(20,-h-d-14,14,22,1),1.4,'#5a2418')}
 if(lvl>1)for(let i=0;i<lvl;i++)item(c,'🏅',(i-(lvl-1)/2)*20,-h-d-14,18);
 c.restore()}
function fence(c,x0,x1,y){for(let x=x0;x<x1;x+=26){P(c,lg(c,x,0,x+7,0,'#fff','#c4ccd8'),poly(x,y,x,y-26,x+3.5,y-31,x+7,y-26,x+7,y),1,'#7a8498');if(x+26<x1)for(const q of[-22,-12])P(c,lg(c,0,y+q,0,y+q+5,'#fff','#c4ccd8'),box(x+7,y+q,19,5,1),1,'#7a8498')}}
// The far shore, painted once per place. Bottom edge is the far water line.
function shore(c,a,W,h){const L=W/2-Math.min(W*.37,310),R=W/2+Math.min(W*.37,310),k=a.scene,ng=k=='night',tr={farm:'tree',pines:'pine',swamp:'swamp',beach:'palm',night:'pine',dump:'dead',spring:'rock',volcano:'dead'}[k],tint={farm:'#3f9a4c',pines:'#2f7a58',swamp:'#6a9040',beach:'#4fa850',night:'#2a4a72',dump:'#5a5a30',spring:'#4a9a70',volcano:'#2a1018'}[k];
 // bank with grass or sand
 const gr={farm:'#58b04a',pines:'#4a9458',swamp:'#6a8a3c',beach:'#f4dca0',night:'#2c4468',dump:'#7a7248',spring:'#6ab088',volcano:'#3a1a1c'}[k],top=x=>h-15-9*Math.sin(x*.009+a.depth)-5*Math.sin(x*.031);
 const ed=c=>{c.moveTo(0,h);for(let x=0;x<=W+12;x+=12)c.lineTo(x,top(x));c.lineTo(W+12,h);c.closePath()};
 const back=[];for(let i=0;i<W/46+1;i++)back.push([i*46+rnd(i+a.depth)*30-10,.42+rnd(i+5)*.2,i]);
 if(k!='spring'&&k!='beach')for(const[x,z,i]of back)tree(c,tr,x,top(x)+6,z,i,shade(tint,.72));
 if(k=='beach'||k=='spring')for(const[x,z,i]of back)if(i%3==0)tree(c,tr,x,top(x)+6,z*1.1,i,tint);
 P(c,lg(c,0,h-30,0,h,shade(gr,1.2),gr,shade(gr,.6)),ed);
 if(k=='farm'||k=='pines'||k=='swamp'||k=='night'||k=='spring')for(let i=0;i<W*1.4;i++){const x=rnd(i)*W,y=top(x)+rnd(i+7)*13;c.strokeStyle=`rgba(${rnd(i+3)>.5?'220,255,150':'10,60,40'},.35)`;c.lineWidth=1;c.beginPath();c.moveTo(x,y+2);c.lineTo(x+rnd(i+1)*3-1.5,y-4-rnd(i+2)*4);c.stroke()}
 if(k=='farm'){house(c,'house',L+10,h-14,.98);tree(c,'tree',L-76,h-10,1,3,tint);tree(c,'tree',R+92,h-12,1.05,8,tint);house(c,'lab',R-6,h-16,.84);fence(c,L+72,L+156,h-9);for(let i=0;i<26;i++){const x=L+rnd(i)*(R-L),y=h-5-rnd(i+4)*9;P(c,['#ff6a7a','#ffe060','#fff'][i%3],ell(x,y,2.4,2.4));P(c,'#fff8c0',ell(x,y,.9,.9))}}
 if(k=='pines'){for(const[x,z]of[[L-92,1.05],[L-30,.9],[R+36,1],[R+104,1.15]])tree(c,'pine',x,h-9,z,x,tint);house(c,'hut',L+44,h-13,1.05);house(c,'house',R-34,h-14,.85)}
 if(k=='swamp'){for(const[x,z]of[[L-60,1.02],[R+70,1.1]])tree(c,'swamp',x,h-4,z,x,tint);for(let i=0;i<4;i++)P(c,'#6a4a2c',box(L+26+i*22,h-32,5,34,1));house(c,'hut',L+58,h-28,.95);for(let i=0;i<70;i++){const x=rnd(i)*W,q=22+rnd(i+3)*24;c.strokeStyle=i%2?'#7aa048':'#4a7030';c.lineWidth=2;c.beginPath();c.moveTo(x,h);c.quadraticCurveTo(x+2,h-q*.6,x+rnd(i)*10-5,h-q);c.stroke();if(i%4==0)P(c,'#7a4a24',box(x-2,h-q-9,4.5,13,2))}}
 if(k=='beach'){tree(c,'palm',L-60,h-10,1,2,tint);tree(c,'palm',L+6,h-8,.8,5,tint);house(c,'mart',L+76,h-14,.72);
  // pier
  P(c,lg(c,0,h-50,0,h-38,'#e0b078','#9a6a3c'),box(R-104,h-50,W-R+130,12,1));for(let x=R-98;x<W+20;x+=11){c.strokeStyle='rgba(70,40,20,.5)';c.lineWidth=1;c.beginPath();c.moveTo(x,h-50);c.lineTo(x,h-38);c.stroke()}for(let x=R-94;x<W+20;x+=44)P(c,lg(c,x,0,x+9,0,'#5a3a1e','#b08050','#5a3a1e'),box(x,h-40,9,42,1));for(let x=R-96;x<W+20;x+=30)P(c,'#fff',box(x,h-70,3,20,1));P(c,'#fff',box(R-96,h-70,W-R+120,3,1));
  lighthouse(c,R+34,h-50,.9)}
 if(k=='night'){for(const[x,z]of[[L-84,1],[L-34,.8],[R+110,1]])tree(c,'pine',x,h-9,z,x,tint);house(c,'center',L+56,h-14,.8);c.fillStyle='rgba(14,20,60,.55)';c.fillRect(L,h-90,120,76);for(const q of[-32,0,32])P(c,rg(c,L+56+q*.8,h-32,17,'#fff0a0','rgba(255,220,120,.7)','rgba(255,200,80,0)'),ell(L+56+q*.8,h-32,17,17));lighthouse(c,R+20,h-13,1.05,1)}
 if(k=='dump'){const S=(x,w,q)=>{P(c,lg(c,x,0,x+w,0,'#3c3a40','#8a8880','#34323a'),poly(x,h-8,x+w*.12,h-q,x+w*.88,h-q,x+w,h-8));for(let i=0;i<3;i++)P(c,i%2?'#e8e0d0':'#c83028',box(x+w*.12,h-q+i*9,w*.76,9,0))};S(L-84,26,150);S(L-46,22,122);
  P(c,lg(c,0,h-96,0,h-8,'#7a7870','#4c4a4c'),box(L-22,h-92,128,82,2),2,'#2a2830');for(let i=0;i<10;i++){c.fillStyle='rgba(20,20,20,.2)';c.fillRect(L-20+i*13,h-90,2,78)}for(let i=0;i<4;i++)P(c,rnd(i+2)>.4?'#ffe070':'#3a4048',box(L-12+i*29,h-44,18,13,1),1.4,'#2a2830');P(c,'#1c1a22',ell(L+42,h-70,15,15),2,'#d8d0c0');txt(c,'!',L+42,h-69,24,'#ffd030','center',0);
  for(let i=0;i<34;i++){const x=R-66+rnd(i)*150,q=rnd(i+6);P(c,lg(c,x,h-60,x+20,h,['#a89a78','#c8543a','#5a7a8a','#8a8a60'][i%4],'#3a342c'),box(x,h-14-q*44*(1-Math.abs(x-R-8)/110),14+q*16,11+q*9,2),1,'rgba(20,16,16,.6)')}}
 if(k=='spring'){tree(c,'rock',L-10,h,1.5,3);tree(c,'rock',R+24,h,1.3,9);P(c,rg(c,R+20,h-20,44,'#02182a','#0a3a50','#2a6a78'),c=>{c.moveTo(R-16,h);c.bezierCurveTo(R-14,h-62,R+52,h-62,R+54,h);c.closePath()});for(let i=0;i<9;i++)P(c,lg(c,0,h-92,0,h-2,'rgba(255,255,255,.95)','rgba(170,235,255,.65)','#fff'),box(L-26+i*5,h-92+rnd(i)*8,4,90,2));P(c,rg(c,L-4,h-4,46,'rgba(255,255,255,.9)','rgba(255,255,255,0)'),ell(L-4,h-4,46,14))}
 if(k=='volcano'){for(const[x,z]of[[L-70,1.1],[L+10,.85],[R+60,1.15],[R-20,.8]])tree(c,'dead',x,h-10,z,x);for(let i=0;i<16;i++){const x=rnd(i)*W,q=8+rnd(i+3)*20;P(c,lg(c,x-q,h-q,x+q,h,'#5a2a28','#1c0c10'),poly(x-q,h-3,x-q*.4,h-q*1.3,x+q*.5,h-q,x+q,h-3))}c.strokeStyle='#ff8a30';c.shadowColor='#ff5a10';c.shadowBlur=14;c.lineWidth=2.6;for(let i=0;i<7;i++){let x=rnd(i+1)*W,y=h-13;c.beginPath();c.moveTo(x,y);for(let j=0;j<5;j++)c.lineTo(x+=rnd(i*5+j)*26-10,y+=3);c.stroke()}c.shadowBlur=0}
}
function lighthouse(c,x,y,z,on){c.save();c.translate(x,y);c.scale(z,z);for(let i=0;i<6;i++){const a=20-i*1.7,b=18.3-i*1.7;P(c,lg(c,-a,0,a,0,i%2?'#a8b0c0':'#8a1c24',i%2?'#ffffff':'#f0504a',i%2?'#98a4b8':'#7a141c'),poly(-a,-i*21,a,-i*21,b,-i*21-21,-b,-i*21-21))}P(c,'#3a4258',box(-15,-131,30,5,1));P(c,lg(c,-9,0,9,0,'#c8a030','#fffbd0','#c8a030'),box(-9,-147,18,16,1),1.5,'#3a4258');P(c,lg(c,0,-160,0,-146,'#f0504a','#8a1c24'),poly(-13,-146,0,-161,13,-146));if(on)P(c,rg(c,0,-139,60,'rgba(255,245,180,.9)','rgba(255,240,150,.25)','rgba(255,240,150,0)'),ell(0,-139,60,60));c.restore()}

/* ---------- rides. 0,0 = middle at the waterline ---------- */
const DECK={dinghy:-20,leaf:-9,raft:-24,airboat:-24,speed:-30,turtle:-34,whale:-44};
function drawBoat(c,id,x,y,z,t,front){c.save();c.translate(x,y);c.scale(z,z);
 const hull=(a,b,top,bot,col,tip=0)=>{const f=c=>{c.moveTo(a,top);c.lineTo(b,top-tip);c.quadraticCurveTo(b-16,bot-4,b-54,bot);c.lineTo(a+34,bot);c.quadraticCurveTo(a+8,bot-4,a,top);c.closePath()};P(c,lg(c,0,top,0,bot,shade(col,1.35),col,shade(col,.45)),f,2.4,shade(col,.3));return f};
 ({dinghy(){if(!front){P(c,lg(c,0,-36,0,-14,'#4a2a14','#7a4a26'),poly(-136,-30,136,-34,120,-12,-118,-12));return}const f=hull(-146,150,-30,26,'#b0743c',8);c.save();c.beginPath();f(c);c.clip();for(let i=1;i<4;i++){c.strokeStyle='rgba(60,28,8,.55)';c.lineWidth=2;c.beginPath();c.moveTo(-150,-30+i*14);c.lineTo(150,-36+i*14.5);c.stroke();c.strokeStyle='rgba(255,225,170,.35)';c.lineWidth=1.2;c.beginPath();c.moveTo(-150,-28+i*14);c.lineTo(150,-34+i*14.5);c.stroke()}for(let i=0;i<60;i++){c.fillStyle='rgba(50,24,8,.22)';c.fillRect(-140+rnd(i)*280,-28+rnd(i+9)*50,10+rnd(i+3)*22,1.2)}c.restore();P(c,lg(c,0,-40,0,-30,'#e8b070','#a06834'),poly(-150,-33,154,-42,154,-35,-150,-26),1.6,'#4a2610');txt(c,'SOGGY BISCUIT',0,-6,17,'#fff4d0','center',4)},
  leaf(){if(!front)return;P(c,lg(c,0,-16,0,18,'#a8f070','#4ab048','#1c6a38'),c=>{c.moveTo(-140,-6);c.bezierCurveTo(-110,-26,96,-30,146,-20);c.bezierCurveTo(140,8,70,20,0,20);c.bezierCurveTo(-70,20,-124,12,-140,-6)},2.4,'#14502c');c.strokeStyle='rgba(230,255,180,.7)';c.lineWidth=2;for(let i=-4;i<5;i++){c.beginPath();c.moveTo(0,-8);c.quadraticCurveTo(i*16,-6,i*31,i%2?-12:8);c.stroke()}for(let i=0;i<7;i++)P(c,rg(c,-90+i*30,-12,5,'#fff','rgba(190,240,255,.5)'),ell(-90+i*30+rnd(i)*9,-10+rnd(i+2)*10,3.4,2.6))},
  raft(){if(!front){for(const q of[-140,140])P(c,lg(c,q-5,0,q+5,0,'#6a4020','#d09a60','#6a4020'),box(q-5,-216,10,196,2));P(c,lg(c,0,-250,0,-206,'#ff8a70','#d83a34','#8a1c24'),poly(-164,-206,-120,-250,120,-250,164,-206),2,'#5a1018');for(let i=0;i<11;i++)P(c,i%2?'#fff':'#e84a40',c=>{c.moveTo(-164+i*29.8,-207);c.lineTo(-134+i*29.8,-207);c.arc(-149+i*29.8,-207,14.9,0,Math.PI);c.closePath()},1,'#8a2028');for(const q of[-96,96])P(c,rg(c,q,-176,26,'#fff6b0','#ffc040','rgba(255,180,40,0)'),ell(q,-176,26,26));return}for(let i=0;i<9;i++)P(c,rg(c,-140+i*35+4,-4,22,'#e8b878','#9a6430','#4a2a10'),ell(-140+i*35,0,18,18),1.8,'#3a1e0a');P(c,lg(c,0,-30,0,-16,'#f0c890','#a87440'),box(-164,-30,328,14,3),2,'#4a2a10')},
  airboat(){if(!front){c.save();c.translate(-104,-92);P(c,'rgba(200,230,255,.18)',ell(0,0,62,62));c.rotate(t*30);for(let i=0;i<3;i++){c.rotate(TAU/3);P(c,lg(c,0,0,58,0,'rgba(255,220,90,.9)','rgba(255,240,170,.35)'),ell(29,0,29,8))}c.restore();P(c,null,ell(-104,-92,64,64),7,'#e8eef4');P(c,null,ell(-104,-92,64,64),2.4,'#6a7888');c.lineWidth=1.6;c.strokeStyle='#b8c4d0';for(let i=1;i<4;i++){c.beginPath();c.arc(-104,-92,i*16,0,TAU);c.stroke()}P(c,lg(c,-120,0,-88,0,'#50586a','#c0ccd8','#50586a'),poly(-112,-90,-96,-90,-84,-20,-124,-20));return}hull(-160,166,-28,20,'#3a9a58',6);P(c,lg(c,0,-20,0,-6,'#fff080','#e0a020'),poly(-150,-18,120,-22,92,-6,-146,-4));txt(c,'SWAMP SKIMMER',-14,-9,13,'#fff','center',4)},
  speed(){if(!front){P(c,lg(c,0,-86,0,-30,'rgba(220,245,255,.95)','rgba(110,180,230,.55)'),poly(44,-36,66,-84,82,-84,96,-38),2,'#48506a');return}const f=hull(-164,176,-36,24,'#e83a34',14);c.save();c.beginPath();f(c);c.clip();P(c,lg(c,0,-6,0,26,'#ffffff','#9aa8bc'),c=>c.rect(-180,-4,380,40));c.fillStyle=INK;c.fillRect(-180,-8,380,6);P(c,'rgba(255,255,255,.4)',poly(-150,-32,150,-42,130,-36,-146,-27));c.restore();txt(c,'HOT SAUCE',0,-20,17,'#ffe27a','center',4)},
  turtle(){if(!front){P(c,lg(c,-150,0,-60,0,'#c8d0d8','#ffffff','#b0bcc8'),box(-146,-122,88,92,5),2,'#3a4660');P(c,lg(c,0,-134,0,-118,'#ff8a5a','#b83c1c'),box(-156,-134,108,15,4),2,'#5a1c10');for(const q of[-136,-106,-82])P(c,lg(c,0,-108,0,-84,'#d8f6ff','#4a90b8'),box(q,-108,q==-136?22:16,24,2),2,'#3a4660');
   for(const s of[-1,1]){c.strokeStyle='#6a4a2c';c.lineWidth=5;c.beginPath();c.moveTo(66,-36);c.lineTo(66+s*66,-168);c.stroke();c.strokeStyle='rgba(230,240,220,.5)';c.lineWidth=1.2;for(let i=0;i<8;i++){c.beginPath();c.moveTo(66+s*64,-164);c.quadraticCurveTo(66+s*(20+i*7),-100,66+s*(4+i*8),-44);c.stroke()}}P(c,lg(c,62,0,70,0,'#5a3c20','#b08050','#5a3c20'),box(62,-190,8,156,2));return}
   hull(-168,180,-42,26,'#2f7ab8',16);P(c,lg(c,0,-48,0,-38,'#fff','#c8d0dc'),poly(-172,-46,184,-62,182,-52,-170,-36),1.6,'#3a4660');txt(c,'SHRIMP BOAT',0,-20,17,'#fff','center',4)},
  whale(){if(!front){P(c,lg(c,0,-190,0,-40,'#ffffff','#b8c4d0'),box(-190,-150,112,108,5),2.4,'#2c3650');P(c,lg(c,0,-190,0,-150,'#f0f4f8','#a8b4c4'),box(-176,-196,80,48,4),2.4,'#2c3650');P(c,lg(c,0,-204,0,-192,'#ffb040','#c86a18'),box(-184,-206,96,13,4),2,'#5a2c08');for(let i=0;i<3;i++)P(c,lg(c,0,-184,0,-162,'#fff2b0','#e8b040'),box(-170+i*25,-184,19,20,2),2,'#2c3650');for(let i=0;i<3;i++)P(c,lg(c,-8,0,8,0,'#7ac0e0','#d8f6ff'),ell(-168+i*33,-104,10,10),3,'#2c3650');
   P(c,lg(c,-72,0,-48,0,'#8a1c14','#f05a3a','#7a1810'),box(-72,-178,24,136,3),2,'#40100a');c.fillStyle='#20283c';c.fillRect(-72,-178,24,16);for(let i=0;i<4;i++){const q=(t*.3+i/4)%1;c.fillStyle=`rgba(90,90,100,${.45*(1-q)})`;c.beginPath();c.arc(-60-q*60,-184-q*70,8+q*22,0,TAU);c.fill()}
   P(c,lg(c,120,0,132,0,'#8a6410','#ffd050','#8a6410'),box(120,-210,11,170,2),1.5,'#40300a');c.strokeStyle='#ffd050';c.lineWidth=6;c.beginPath();c.moveTo(126,-204);c.lineTo(186,-158);c.stroke();c.strokeStyle='#20283c';c.lineWidth=1.6;c.beginPath();c.moveTo(186,-158);c.lineTo(186,-92);c.moveTo(126,-204);c.lineTo(-48,-160);c.stroke();return}
   const f=hull(-214,228,-50,34,'#d8482c',24);c.save();c.beginPath();f(c);c.clip();P(c,lg(c,0,4,0,36,'#5a1c14','#30100c'),c=>c.rect(-230,6,480,40));c.fillStyle='rgba(60,16,8,.3)';for(let i=0;i<30;i++)c.fillRect(-206+i*15,-40,1.6,46);c.restore();P(c,lg(c,0,-58,0,-46,'#fff','#c0c8d4'),poly(-218,-54,232,-78,230,-66,-216,-43),1.8,'#2c3650');txt(c,'BIG MABEL',10,-22,24,'#fff','center',5)}})[id]();
 c.restore()}

/* ---------- things standing on ledges under water ---------- */
const PROP={};
function prop(k,s){if(PROP[k])return PROP[k];const q=canvas(220*s,220*s),c=q.getContext('2d');c.scale(s,s);c.translate(110,200);
 if(k==0){c.rotate(-.2);P(c,lg(c,-60,-150,60,0,'#8a6844','#4a3424','#2a1c14'),c=>{c.moveTo(-84,-6);c.quadraticCurveTo(-70,-70,-30,-74);c.lineTo(70,-66);c.quadraticCurveTo(92,-20,60,4);c.closePath()});for(let i=0;i<6;i++)P(c,lg(c,0,-120,0,0,'#b08a5c','#5a3e28'),c=>{const x=-58+i*22;c.moveTo(x,0);c.quadraticCurveTo(x-20,-60,x-2,-112+i*7);c.lineTo(x+7,-108+i*7);c.quadraticCurveTo(x-8,-60,x+10,0);c.closePath()});P(c,'#6a4c30',box(10,-168,9,110,2));P(c,'rgba(220,220,200,.45)',c=>{c.moveTo(19,-160);c.quadraticCurveTo(62,-130,52,-84);c.lineTo(36,-98);c.lineTo(19,-88);c.closePath()})}
 if(k==1){for(let i=0;i<9;i++){const x=-50+i*12,h=60+rnd(i)*70,col=['#ff7a8a','#ffa858','#d868c8'][i%3];c.strokeStyle=lg(c,0,-h,0,0,shade(col,1.3),shade(col,.5));c.lineCap='round';const br=(x,y,a,l,w)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();if(w>3){br(X,Y,a-.5,l*.7,w*.7);br(X,Y,a+.45,l*.72,w*.7)}};br(x,0,-1.57+(i-4)*.1,h*.36,11)}}
 if(k==2)for(const[x,y,w,h]of[[-40,0,52,78],[34,0,58,56],[2,2,42,38]])P(c,rg(c,x+w*.3,y-h*.9,w*1.8,'#a8b8b8','#5a6c78','#1c2a38'),c=>{c.moveTo(x-w,y);c.bezierCurveTo(x-w,y-h*1.1,x+w,y-h*1.3,x+w,y);c.closePath()});
 if(k==3){const col=(x,h,r)=>{c.save();c.translate(x,0);c.rotate(r);P(c,lg(c,-15,0,15,0,'#5a7078','#d0e0dc','#4a6070'),box(-14,-h,28,h,1));for(let i=0;i<4;i++){c.fillStyle='rgba(20,40,50,.3)';c.fillRect(-10+i*6,-h,2,h)}P(c,lg(c,0,-h-14,0,-h,'#e0f0ea','#7a9098'),box(-20,-h-12,40,14,2));P(c,lg(c,0,-10,0,0,'#c0d0cc','#5a7078'),box(-20,-9,40,11,2));c.restore()};col(-54,140,0);col(4,92,.05);col(58,122,-.04);P(c,lg(c,0,-172,0,-150,'#e0f0ea','#7a9098'),box(-78,-168,56,16,2))}
 if(k==4){c.rotate(.25);c.strokeStyle=lg(c,-60,0,60,0,'#2a3640','#a0b4bc','#38444e');c.lineCap='round';c.lineWidth=13;c.beginPath();c.moveTo(0,-140);c.lineTo(0,-8);c.stroke();c.beginPath();c.arc(0,-62,58,.35,2.8);c.stroke();c.lineWidth=10;c.beginPath();c.moveTo(-36,-118);c.lineTo(36,-118);c.stroke();c.beginPath();c.arc(0,-156,14,0,TAU);c.stroke()}
 if(k==5){for(let i=0;i<13;i++){const x=-60+i*10,h=100+rnd(i)*85,b=rnd(i+4)*36-18;P(c,lg(c,0,-h,0,0,'#a0e070','#3a9058','#0e4038'),c=>{c.moveTo(x-5,0);c.bezierCurveTo(x-22+b,-h*.35,x+20,-h*.65,x+b,-h);c.bezierCurveTo(x+34,-h*.6,x-6+b,-h*.35,x+7,0);c.closePath()})}}
 if(k==6){c.rotate(-.18);P(c,lg(c,-56,0,56,0,'#5a2c18','#d08850','#e8b078','#6a3820'),c=>{c.moveTo(-26,-132);c.bezierCurveTo(-24,-108,-62,-96,-56,-52);c.bezierCurveTo(-52,-18,-28,-4,-22,2);c.lineTo(22,2);c.bezierCurveTo(28,-4,52,-18,56,-52);c.bezierCurveTo(62,-96,24,-108,26,-132);c.closePath()});P(c,lg(c,-34,0,34,0,'#6a3820','#e8b078','#6a3820'),box(-34,-142,68,13,5));for(const q of[-84,-44])P(c,'rgba(60,24,14,.45)',box(-54,q,108,7,2));for(let i=0;i<9;i++)blob(c,-60+i*15,-6-rnd(i)*14,13,'#4a9060',i);c.strokeStyle='rgba(20,20,30,.6)';c.lineWidth=2;c.beginPath();c.moveTo(20,-118);c.lineTo(30,-96);c.lineTo(22,-86);c.lineTo(38,-68);c.stroke()}
 return PROP[k]=q}
