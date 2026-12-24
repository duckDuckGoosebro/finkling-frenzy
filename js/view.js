// What you see: HD world underneath, pixel sprites on top.
var LAND={},townKey='',TOWN=null; // painted scenery, kept until the window changes size
const K=()=>cv.height/H;
function land(a){if(LAND[a.id])return LAND[a.id];const q=canvas(W*K(),330*K()),c=q.getContext('2d');c.scale(K(),K());shore(c,a,W,330);return LAND[a.id]=q}
function bubble(x,y,s){ctx.font=`25px ${FONT}`;const w=Math.min(ctx.measureText(s).width+48,W-16);x=clamp(x,w/2+8,W-w/2-8);P(ctx,'rgba(10,20,40,.3)',box(x-w/2+3,y-24,w,56,10));P(ctx,lg(ctx,0,y-28,0,y+28,'#ffc45a','#b8541c'),box(x-w/2,y-28,w,56,10),2.4);P(ctx,'#fff',box(x-w/2+5,y-23,w-10,46,6),1.6,'#f4e0b8');ctx.fillStyle='#c8ccd8';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x+1.6,y+2.6,w-30);ctx.fillStyle='#404858';ctx.fillText(s,x,y+1,w-30)}
const rodAt=()=>{const z=Math.min(1,W/430);return[W/2+(-34+104)*z,DECK[G.g.boat]*z-152*z]};
function boatScene(y0,pose){const z=Math.min(1,W/430),id=G.g.boat,ride=id=='turtle'||id=='whale',rock=Math.sin(T*1.6)*.02+(pose=='slash'?Math.sin(T*8)*.012:0);
 ctx.save();ctx.translate(W/2,y0+Math.sin(T*1.6)*3.5);ctx.rotate(rock);drawBoat(ctx,id,0,0,z,T,false);if(!ride)drawBubba(ctx,-34*z,(DECK[id]+4)*z,z,T,pose,S.look,{soot:G.soot>0});else drawBubba(ctx,-34*z,DECK[id]*z,z,T,pose,S.look,{soot:G.soot>0});
 if(G.pile.length){const px=W<620?70:120;for(const p of G.pile.slice(-220))drawFood(ctx,p.f,px+p.x*z,DECK[id]*z-10+p.y*z,p.r,.85*z)}
 drawBoat(ctx,id,0,0,z,T,true);ctx.restore();
 // water washing over the hull
 const a=G.area;ctx.beginPath();ctx.moveTo(0,y0+80);for(let x=0;x<=W+12;x+=12)ctx.lineTo(x,y0+wave(x));ctx.lineTo(W,y0+80);ctx.closePath();const[r,g,b]=GL.rgb(a.water[0]).map(v=>v*255|0);ctx.fillStyle=lg(ctx,0,y0-4,0,y0+80,`rgba(${r},${g},${b},.72)`,`rgba(${r},${g},${b},.5)`,`rgba(${r},${g},${b},0)`);ctx.fill();
 ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=2.6;ctx.beginPath();for(let x=0;x<=W+8;x+=8)ctx.lineTo(x,y0+wave(x));ctx.stroke()}
const wave=x=>Math.sin(x*.019+T*1.5)*3.2+Math.sin(x*.047-T*2.1)*1.6+Math.sin(x*.11+T*2.9)*.6;
function render(){const k=K();ctx.setTransform(k,0,0,k,0,0);ctx.clearRect(0,0,W+2,H+2);ctx.lineJoin='round';
 const j=shake>0&&G?`translate(${(Math.random()-.5)*shake}px,${(Math.random()-.5)*shake}px) scale(1.03)`:'';if(cv.style.transform!=j)cv.style.transform=GL.c.style.transform=j;
 if(!G){drawTown();return}
 const y0=-G.cam,a=G.area,h=G.hook,depth=Math.max(0,G.cam/PX/a.depth);
 if(!GL.draw({w:W,h:H,y:y0,a,t:T,lx:LX,rx:LX+LW})){ctx.fillStyle=lg(ctx,0,0,0,H,y0>0?a.sky[0]:a.water[0],a.water[1]);ctx.fillRect(0,0,W,H)}
 if(y0>-60){const q=land(a),yb=y0-45;ctx.drawImage(q,0,yb-330,W,330);
  ctx.save();ctx.beginPath();ctx.rect(0,yb,W,40);ctx.clip();ctx.globalAlpha=.34;ctx.translate(0,yb);ctx.scale(1,-.32);ctx.drawImage(q,Math.sin(T*1.3)*2,-330,W,330);ctx.restore();
  if(G.ape){const p=G.ape;if(p.seen)p.x+=2.2;spr(ctx,'glim',p.x+Math.sin(T*.7)*10,y0-88+Math.sin(T*2)*9-(p.seen?p.x-W*.9:0)*.4,62,{dir:p.seen?1:-1})}
  if(y0>-10)boatScene(y0,G.phase=='ready'?'reel':G.phase=='cast'?'cast':G.phase=='dive'||G.phase=='reel'?'reel':G.phase=='done'?'cheer':ptr.down?'slash':'cheer');else if(y0>-60)boatScene(y0,'reel')}
 if(G.phase!='fling'&&G.phase!='done'){if(y0<H)under(y0,a,depth);
  if(G.phase!='ready'){const[rx,ry]=rodAt();ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=1.8;ctx.beginPath();const ty=y0>-60?y0+ry:-20;ctx.moveTo(y0>-60?rx:h.x*.7+rx*.3,ty);ctx.quadraticCurveTo(h.x,ty+(sc(h.y)-ty)*.4,h.x,sc(h.y)-28);ctx.stroke()}
  else{const[rx,ry]=rodAt();ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(rx,y0+ry);ctx.lineTo(h.x,sc(h.y)-28);ctx.stroke()}
  G.caught.forEach((c,i)=>{const ring=1+Math.floor(i/7),an=c.a+Math.sin(T*3+c.o)*.2,rr=16+ring*13,x=h.x+Math.cos(an)*rr,y=sc(h.y)+26+Math.abs(Math.sin(an))*rr*1.2+ring*7;if(c.s)drawFish(ctx,{...c.s,glow:0},x,y,T+c.o,{len:Math.min(c.s.len,c.s.boss?260:78),rot:Math.sin(T*8+c.o)*.25+Math.cos(an)*.5,dir:Math.cos(an)>0?1:-1,mad:1});else drawJunk(ctx,c.junk,x,y,an,.7)});
  drawLure(ctx,h.x+(G.dr?Math.sin(T*70)*2:0),sc(h.y),T,G.dr&&G.phase!='cast'&&(G.g.dia?2:1),clamp(-h.vx/900,-.5,.5))}
 drawBits();if(G.phase=='fling'||G.phase=='done')drawAir();
 hud()}
function under(y0,a,depth){const cy=a.water[1];
 for(const[k,x,y]of G.props){const sy=sc(y);if(sy>-60&&sy<H+260&&y>500){const q=prop(k%7,K()),z=.8+rnd(y)*.5,lt=x<W/2;ctx.save();ctx.globalAlpha=clamp(.85-depth*.35,.4,.85);ctx.translate(lt?LX+34:LX+LW-34,sy);
   // rock ledge it stands on
   P(ctx,lg(ctx,0,-14,0,46,shade(a.bank,1.25),shade(a.bank,.5),cy),c=>{const s=lt?-1:1;c.moveTo(s*90,-10);for(let i=0;i<=10;i++)c.lineTo(s*(90-i*15),-9+rnd(y+i)*8);for(let i=10;i>=0;i--)c.lineTo(s*(90-i*13),24+(10-i)*4+rnd(y-i)*12);c.closePath()});ctx.scale(lt?z:-z,z);ctx.drawImage(q,-110,-200,220,220);ctx.restore()}}
 for(let i=0;i<40;i++){const y=((rnd(i)*H*2-G.cam*(.6+rnd(i+5)*.4)-T*(10+rnd(i)*26))%H+H)%H;if(y<y0+20)continue;const x=rnd(i+50)*W+Math.sin(T+i)*12,r=1+rnd(i)*4*(i%5==0?1.6:.6);if(i%5){ctx.fillStyle=`rgba(255,255,240,${.16+rnd(i+2)*.22})`;ctx.beginPath();ctx.arc(x,y,r*.6,0,TAU);ctx.fill()}else{ctx.fillStyle=rg(ctx,x-r*.4,y-r*.4,r*1.5,'rgba(255,255,255,.75)','rgba(200,240,255,.12)','rgba(255,255,255,.5)');ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}}
 if(a.ac[1])for(let i=0;i<26;i++){const y=((rnd(i+80)*H*2-G.cam*.8+T*(i%2?9:-14))%H+H)%H;if(y<y0+60)continue;const x=rnd(i+30)*W+Math.sin(T*.6+i)*26,q=(.35+.65*Math.abs(Math.sin(T*1.3+i)))*a.ac[1];const[r,g,b]=GL.rgb(a.ac[0]).map(v=>v*255|0);ctx.fillStyle=rg(ctx,x,y,13,`rgba(${r},${g},${b},${q})`,`rgba(${r},${g},${b},0)`);ctx.beginPath();ctx.arc(x,y,13,0,TAU);ctx.fill()}
 const draw=e=>{const y=sc(e.y);if(e.gone||y<-200||y>H+200)return;if(e.s){drawFish(ctx,e.s,e.x,y,T+e.o,{len:e.len,dir:e.dir});if(e.s.tough>G.g.barb){const q=1+Math.sin(T*8)*.12;ctx.save();ctx.translate(e.x,y-e.len*e.s.q-20);ctx.scale(q,q);P(ctx,lg(ctx,0,-15,0,12,'#ff8a70','#d81c20'),poly(0,-15,16,12,-16,12),2.6,'#fff');txt(ctx,'!',0,2,22,'#fff','center',0);ctx.restore()}}
  else if(e.chest){ctx.fillStyle=rg(ctx,e.x,y,62,`rgba(255,235,130,${.55+.2*Math.sin(T*5)})`,'rgba(255,220,90,0)');ctx.beginPath();ctx.arc(e.x,y,62,0,TAU);ctx.fill();drawJunk(ctx,'chest',e.x,y,Math.sin(T*2)*.1)}else drawJunk(ctx,e.junk,e.x,y,e.r*.3)};
 const dk=a.dark?clamp((G.hook.y/PX/a.depth-a.dark)/.15,0,.88):0,glow=e=>e.chest||e.s&&e.s.glow;
 G.ents.forEach(e=>{if(!(dk&&glow(e)))draw(e)});
 if(dk){const x=G.hook.x,y=sc(G.hook.y),g=ctx.createRadialGradient(x,y,80,x,y,380);g.addColorStop(0,'rgba(2,6,14,0)');g.addColorStop(.5,`rgba(2,6,14,${dk*.62})`);g.addColorStop(1,`rgba(2,6,14,${dk})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);G.ents.forEach(e=>{if(glow(e))draw(e)})}
 for(let ft=Math.max(25,Math.floor(G.cam/PX/25)*25);ft<(G.cam+H)/PX;ft+=25){ctx.globalAlpha=.7;txt(ctx,ft+' ft',LX+10,sc(ft*PX),19,'#fff','left',4);ctx.globalAlpha=1}
 const ly=sc(G.lim*PX);if(ly<H){ctx.setLineDash([16,12]);ctx.strokeStyle='#ffe060';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(LX,ly);ctx.lineTo(LX+LW,ly);ctx.stroke();ctx.setLineDash([]);txt(ctx,G.lim>=a.depth?'THE VERY BOTTOM':'END OF YOUR LINE',W/2,ly+26,28,'#ffe060')}}
function drawBits(){for(const b of G.bits){const y=b.y-G.cam;ctx.globalAlpha=1-b.t/b.l;if(b.star){ctx.fillStyle=rg(ctx,b.x,y,b.star*1.7,'rgba(255,255,255,.95)','rgba(255,240,140,.6)','rgba(255,220,80,0)');ctx.beginPath();ctx.arc(b.x,y,b.star*1.7,0,TAU);ctx.fill();P(ctx,'#fff',c=>{for(let i=0;i<16;i++){const q=i/16*TAU+b.r,r=b.star*(i%2?.35:1.35);c.lineTo(b.x+Math.cos(q)*r,y+Math.sin(q)*r)}c.closePath()})}else{ctx.fillStyle=rg(ctx,b.x-b.r*.3,y-b.r*.3,b.r*1.2,'#fff',b.col);ctx.beginPath();ctx.arc(b.x,y,b.r,0,TAU);ctx.fill()}}ctx.globalAlpha=1}
function drawAir(){
 if(G.bird){const b=G.bird;if(b.got)drawFish(ctx,b.got.s,b.x+b.s*30,b.y+36,T,{len:62,mad:1});spr(ctx,'gull',b.x,b.y,130,{dir:b.s,sy:1+Math.sin(T*10)*.13})}
 for(const a of G.air){if(a.dl>0)continue;
  if(a.food)drawFood(ctx,a.food,a.x,a.y,a.r,1.35);else if(a.bad)drawJunk(ctx,a.bad,a.x,a.y,a.r,1.3);
  else if(a.s){drawFish(ctx,a.s,a.x,a.y,T,{rot:Math.sin(a.r)*.7,dir:a.vx>0?1:-1,mad:1});if(a.max>1&&a.hp>0)hp(a.x-(a.s.boss?90:36),a.y-a.s.len*a.s.q-22,a.s.boss?180:72,a.hp/a.max)}
  else drawJunk(ctx,a.junk,a.x,a.y,a.r,1.1)}
 const t=G.trail;if(t.length>1){ctx.lineCap='round';for(const[w,c]of[[26,G.yeeT>0?'rgba(255,190,40,.35)':'rgba(90,190,255,.35)'],[13,G.yeeT>0?'#ffe060':'#bfeaff'],[5,'#fff']]){ctx.strokeStyle=c;for(let i=1;i<t.length;i++){ctx.lineWidth=w*i/t.length;ctx.beginPath();ctx.moveTo(t[i-1].x,t[i-1].y);ctx.lineTo(t[i].x,t[i].y);ctx.stroke()}}const e=t[t.length-1];item(ctx,BALLS[Math.min(3,G.g.blade/3|0)],e.x,e.y,38,T*14)}
 if(G.foam>0){ctx.globalAlpha=Math.min(1,G.foam);for(let i=0;i<30;i++){const x=rnd(i)*W+Math.sin(T+i)*14,y=rnd(i+70)*H-(2.2-G.foam)*50,r=50+rnd(i+20)*80;ctx.fillStyle=rg(ctx,x,y,r,'rgba(216,208,232,.85)','rgba(150,140,175,.5)','rgba(120,110,150,0)');ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}ctx.globalAlpha=1}}
// health bar like the battle screen: green, yellow, red
function hp(x,y,w,v){P(ctx,'#404860',box(x-3,y-3,w+6,14,6),1.4,'#fff');P(ctx,'#20283c',box(x,y,w,8,3));v=clamp(v,0,1);const c=v>.5?['#b0ffb0','#38c848']:v>.2?['#fff0a0','#f0b020']:['#ffb0a0','#e83828'];if(v>0)P(ctx,lg(ctx,0,y,0,y+8,c[0],c[1],c[1]),box(x,y,Math.max(3,w*v),8,3))}
function panel(x,y,w,label,val,v,flip){P(ctx,'rgba(10,20,40,.35)',box(x+2,y+4,w,48,9));P(ctx,lg(ctx,0,y,0,y+48,'#fffff0','#dfe4d0'),box(x,y,w,48,9),2.4,'#4a5870');ctx.textBaseline='middle';ctx.font=`20px ${FONT}`;ctx.fillStyle='#404858';ctx.textAlign='left';ctx.fillText(label,x+10,y+16);ctx.textAlign='right';ctx.fillText(val,x+w-10,y+16);hp(x+12,y+32,w-24,flip?1-v:v)}
function hud(){const p=G.phase,x0=Math.max(12,LX),w=Math.min(LW,W-24),top=14;
 if(p=='dive'||p=='reel'){const n=Math.max(0,Math.round(G.hook.y/PX));txt(ctx,n+' ft',W/2,top+26,54);
  const cans=!G.vs&&S.cans?` +${S.cans}`:'';panel(x0,top+56,w*.485,'BAG',G.slots+'/'+G.g.cap,G.slots/G.g.cap,1);panel(x0+w*.515,top+56,w*.485,'FUEL',Math.ceil(G.fuel)+'L'+cans,G.fuel/G.g.fuel);
  if(p=='dive')txt(ctx,'BUMPS LEFT: '+G.bumps,W/2,top+124,22,G.bumps?'#a0ecff':'#ffb09a');
  if(ptr.touch&&(G.fuel>0||!G.vs&&S.cans>0&&!G.canned)){const b=drillBtn(),on=drillId!=null;ctx.globalAlpha=.92;P(ctx,'rgba(10,20,40,.4)',ell(b.x,b.y+6,b.r,b.r));P(ctx,rg(ctx,b.x-16,b.y-22,b.r*1.5,on?'#fff0a0':'#ff9a88',on?'#f0b020':'#e03028','#8a1018'),ell(b.x,b.y,b.r,b.r),4,'#fff');txt(ctx,'DRILL',b.x,b.y,30);ctx.globalAlpha=1}
  if(!G.vs&&S.casts<3&&G.t<4){const s=p=='dive'?(tiltOn()?'TILT to steer. DODGE them all!':ptr.touch?'DRAG to steer. DODGE them all!':'MOVE THE MOUSE to steer. DODGE them all!'):"NOW GRAB EVERYTHING!",q=tiltOn()?'TAP or HOLD anywhere to drill through':ptr.touch?'TAP or HOLD the DRILL to break through':'Click or hold (or SPACE) to drill through';txt(ctx,s,W/2,H*.58,Math.min(34,W/14));txt(ctx,p=='dive'?q:'DRILL to slow down and grab more',W/2,H*.58+40,Math.min(26,W/17.5),'#ffe060')}}
 if(p=='ready'){if(tiltOn()){const w=200,y=H*.955;P(ctx,'#20283c',box(W/2-w/2,y-9,w,18,9),2,'#fff');P(ctx,rg(ctx,W/2,y-4,16,'#fff8c0','#f0b020'),ell(W/2+clamp(lean/20*S.set.tiltS,-1,1)*(w/2-10),y,13,13),2);txt(ctx,'TILT',W/2,y-26,22)}
  txt(ctx,G.area.name.toUpperCase(),W/2,top+76,Math.min(58,W/9),'#ffe060');txt(ctx,`Line reaches ${G.lim} of ${G.area.depth} ft`,W/2,top+118,24);const q=1+Math.sin(T*5)*.03;ctx.save();ctx.translate(W/2,H*.86);ctx.scale(q,q);txt(ctx,ptr.touch?'TAP TO CAST!':'CLICK TO CAST!',0,0,Math.min(60,W/7.4));ctx.restore()}
 if(p=='fling'){txt(ctx,money(G.money),W/2,top+30,58,'#ffe060');const x=W/2-140;panel(x,top+62,280,G.yeeT>0?'MULLET POWER':'MULLET POWER',G.yeeT>0?'x2 CASH':Math.round(G.yee*100)+'%',G.yee);if(G.combo>1)txt(ctx,G.combo+'x',W/2,top+140,50,'#8af4ff');
  if(!G.vs&&S.casts<3&&G.t<5){txt(ctx,ptr.touch?'SWIPE TO CATCH!':'HOLD CLICK AND SWIPE TO CATCH!',W/2,H*.5,Math.min(42,W/14));txt(ctx,"Don't touch the Boomshells",W/2,H*.5+42,Math.min(26,W/15),'#ffc090')}}
 for(const o of G.pops){ctx.globalAlpha=clamp((1.1-o.t)*3,0,1);const s=Math.min(o.size*1.12,o.size*(W-20)/Math.max(1,o.s.length*o.size*.52)),k=o.t<.12?.5+o.t*5:1.05;ctx.save();ctx.translate(clamp(o.x,Math.min(W/2,o.s.length*s*.26+6),Math.max(W/2,W-o.s.length*s*.26-6)),o.y-o.t*46);ctx.scale(k,k);txt(ctx,o.s,0,0,s,o.col);ctx.restore()}ctx.globalAlpha=1;
 if(G.say&&G.sayT>0){const y0=sc(0);bubble(W/2+(p=='dive'||p=='reel'?0:-20),p=='dive'?H*.86:p=='reel'?H*.2:p=='fling'?H-40:Math.max(190,y0+DECK[G.g.boat]-222),G.say)}}

/* ---------- home town ---------- */
let campHits=[],campSay='',campSayT=0,campMood=0;
const KIND={shack:'mart',dojo:'gym',still:'lab',outhouse:'hut',barn:'day',pit:'center'};
const shoreY=x=>H*.665+Math.sin(x*.012)*9+Math.sin(x*.031+2)*4;
function plan(){const cx=W/2,z=clamp(W/470,.8,1.2),col=Math.min(W*.335,300);return{cx,z,col,at:[['dojo',cx-col,.315],['shack',cx+col,.315],['still',cx-col,.45],['barn',cx+col,.45],['outhouse',cx-col,.585],['pit',cx+col,.585]].map(([id,x,y])=>[id,x,H*y])}}
function paintTown(){const s=K(),q=TOWN=canvas(W*s,H*s),c=q.getContext('2d'),{cx,z,col,at}=plan();c.scale(s,s);
 const edge=(o)=>c=>{c.moveTo(0,-5);c.lineTo(W+5,-5);for(let x=W+10;x>=-10;x-=10)c.lineTo(x,shoreY(x)+o);c.closePath()};
 P(c,'rgba(10,50,70,.22)',edge(20));P(c,'rgba(240,226,170,.45)',edge(12));P(c,lg(c,0,H*.62,0,H*.7,'#f4e2a8','#d8bc7c'),edge(4));
 c.save();c.beginPath();edge(4)(c);c.clip();for(let i=0;i<W*5;i++){c.fillStyle=i%2?'rgba(120,80,30,.16)':'rgba(255,255,230,.3)';const x=rnd(i)*W;c.fillRect(x,shoreY(x)-22+rnd(i+3)*26,1.5,1.5)}c.restore();
 c.save();c.beginPath();edge(-17)(c);c.clip();c.fillStyle=lg(c,0,0,0,H*.66,'#3f9a48','#62bc50','#7ccc58');c.fillRect(0,0,W,H*.7);
 for(let i=0;i<60;i++){const x=rnd(i)*W,y=rnd(i+40)*H*.66,r=40+rnd(i+9)*110;c.fillStyle=rg(c,x,y,r,i%2?'rgba(190,240,110,.2)':'rgba(10,90,60,.17)','rgba(0,0,0,0)');c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
 // paths
 const road=(w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(cx,H*.3);c.lineTo(cx,H*.7);for(const y of[.335,.47,.605]){c.moveTo(cx-col,H*y);c.lineTo(cx+col,H*y)}c.stroke()};
 road(50*z,'rgba(20,70,30,.25)');road(45*z,'#c89c5c');road(41*z,'#e8cc90');road(28*z,'#f0daa4');
 for(let i=0;i<1500;i++){let x,y;if(i%2){x=cx+(rnd(i)-.5)*40*z;y=H*(.3+rnd(i+1)*.4)}else{x=cx+(rnd(i)-.5)*2*col;y=H*[.335,.47,.605][i%3]+(rnd(i+1)-.5)*38*z}P(c,['rgba(140,98,50,.35)','rgba(255,250,220,.6)','rgba(150,130,110,.5)'][i%3],ell(x,y,1+rnd(i+2)*2.2,.8+rnd(i+2)*1.4))}
 const onRoad=(x,y)=>Math.abs(x-cx)<24*z&&y>H*.29||Math.abs(x-cx)<col+20&&[.335,.47,.605].some(q=>Math.abs(y-H*q)<24*z);
 // grass, blade by blade
 const N=Math.min(42000,W*H*.05);for(let i=0;i<N;i++){const y=i/N*H*.66,x=rnd(i+.5)*W;if(onRoad(x,y))continue;const l=4+rnd(i+2)*6,q=rnd(i+3);c.strokeStyle=q>.66?'rgba(206,248,130,.5)':q>.33?'rgba(40,130,60,.45)':'rgba(120,205,90,.5)';c.lineWidth=.9;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+q*2-1,y-l*.6,x+(q-.5)*6,y-l);c.stroke()}
 for(let i=0;i<W/4;i++){const x=rnd(i+.2)*W,y=H*(.2+rnd(i+7)*.44);if(onRoad(x,y))continue;const k=['#ff5a6a','#ffd83a','#ffffff','#b080ff'][i%4];for(let j=0;j<5;j++)P(c,k,ell(x+Math.cos(j*1.257)*2.6,y+Math.sin(j*1.257)*2.4,1.9,1.7));P(c,'#ffb020',ell(x,y,1.4,1.4))}
 c.restore();
 // things standing up, far ones first
 const up=[];for(let r=0;r<4;r++)for(let i=0;i<W/52+2;i++)up.push([H*(.085+r*.042),()=>{const x=i*52+(r%2)*26-10,y=H*(.085+r*.042);if(r==3&&Math.abs(x-cx)<70*z)return;P(c,'rgba(10,50,40,.28)',ell(x+6,y,34,10));tree(c,'tree',x,y,.95,i+r*7,'#36904a')}]);
 for(let i=0;i<260;i++){const x=rnd(i+.3)*W,y=H*(.22+rnd(i+9)*.4);if(Math.abs(x-cx)<col+92*z)continue;up.push([y,()=>{P(c,'rgba(10,50,40,.28)',ell(x+6,y,34,10));tree(c,rnd(i)>.75?'pine':'tree',x,y,.9+rnd(i+2)*.25,i,'#36904a')}])}
 up.push([H*.3,()=>house(c,'house',cx,H*.305,1.02*z)]);
 for(const[id,x,y]of at){const l=S.camp[id]||0;up.push([y,()=>{if(l)house(c,KIND[id],x,y,.98*z,l);else{P(c,'rgba(120,80,40,.5)',ell(x,y-14,54*z,20*z));for(let i=0;i<40;i++)P(c,i%2?'rgba(80,50,24,.4)':'rgba(220,180,120,.5)',ell(x+(rnd(i)-.5)*92*z,y-14+(rnd(i+5)-.5)*30*z,2,1.4));P(c,lg(c,x-4,0,x+4,0,'#8a5a30','#c89058'),box(x-4,y-44*z,8,36*z,1),1.4,'#4a2a10');P(c,lg(c,0,y-76*z,0,y-40*z,'#f0cc90','#b88448'),box(x-50*z,y-78*z,100*z,38*z,4),2,'#5a3414');const n=CAMP.find(q=>q.id==id).name;txt(c,n,x,y-65*z,Math.min(17,170/n.length)*z,'#5a3414','center',0);txt(c,'FOR SALE',x,y-50*z,14*z,'#c02c20','center',0)}}])}
 up.sort((a,b)=>a[0]-b[0]).forEach(u=>u[1]());fence(c,cx-col*.62,cx-34*z,H*.4);fence(c,cx+34*z,cx+col*.62,H*.4);
 // dock
 const dw=46*z,y0=H*.645,y1=H*.735;P(c,'rgba(5,40,60,.35)',box(cx-dw/2+8,y0+10,dw,y1-y0,3));for(let y=y0;y<y1;y+=10)P(c,lg(c,0,y,0,y+9,'#e8bc80','#a87440'),box(cx-dw/2,y,dw,9,1.5),1,'#5a3414');for(const[a,b]of[[-1,y0+14],[1,y0+14],[-1,y1-4],[1,y1-4]])P(c,lg(c,cx+a*dw/2-5,0,cx+a*dw/2+5,0,'#7a4a24','#d8a060','#6a3c1a'),box(cx+a*dw/2-5,b-16,10,24,2),1.2,'#40200a')}
const PALS=['pond12','pond1','glades6','pond9','lake6','pond17','cove2','glades10'];
function drawTown(){const key=[W,H,cv.width,JSON.stringify(S.camp)].join();if(key!=townKey){townKey=key;paintTown()}
 if(!GL.draw({w:W,h:H,y:0,a:AREAS[0],t:T,town:1,lx:0,rx:W})){ctx.fillStyle='#38b0c8';ctx.fillRect(0,0,W,H)}
 for(const[o,al]of[[22+Math.sin(T*.9)*5,.55],[34+Math.sin(T*.7+1)*7,.28]]){ctx.strokeStyle=`rgba(255,255,255,${al})`;ctx.lineWidth=2.4;ctx.beginPath();for(let x=-10;x<=W+10;x+=8)ctx.lineTo(x,shoreY(x)+o+Math.sin(x*.07+T*1.4)*2.2);ctx.stroke()}
 ctx.drawImage(TOWN,0,0,W,H);const{cx,z,col,at}=plan();
 // moored ride
 drawBoat(ctx,S.boat,cx+Math.min(W*.27,150),H*.728+Math.sin(T*1.6)*2,.42*z,T,false);drawBoat(ctx,S.boat,cx+Math.min(W*.27,150),H*.728+Math.sin(T*1.6)*2,.42*z,T,true);
 for(let i=0;i<5;i++){const q=(T*.22+i/5)%1;ctx.fillStyle=`rgba(255,255,255,${.45*(1-q)})`;ctx.beginPath();ctx.arc(cx+27*z+Math.sin(q*5+i)*7,H*.305-104*z-q*58,4+q*13,0,TAU);ctx.fill()}
 // friends move in as the town grows
 const n=2+CAMP.filter(c=>S.camp[c.id]).length,w=[];for(let i=0;i<n;i++){const v=.16+rnd(i)*.12,ph=T*v+i*1.7,row=[.35,.485,.62][i%3],x=cx+Math.sin(ph)*col*.78,d=Math.cos(ph)>0?1:-1,mv=Math.abs(Math.cos(ph))>.25;w.push([H*row+(i%2)*13,()=>{const y=H*row+(i%2)*13;P(ctx,'rgba(10,40,30,.3)',ell(x,y,17,5));spr(ctx,PALS[i],x,y-(mv?Math.abs(Math.sin(T*9+i))*5:0),AT[PALS[i]][2]*2.3,{dir:d,foot:1})}])}
 const hy=H*.565;w.push([hy,()=>{P(ctx,'rgba(10,40,30,.35)',ell(cx,hy,26,7));drawBubba(ctx,cx,hy,.72*z,T,campMood>T?'cheer':'idle',S.look)}]);w.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());
 // drifting cloud shade and pollen
 for(let i=0;i<3;i++){const x=(rnd(i+3)*W*1.6+T*(9+i*3))%(W+520)-260,y=H*(.16+i*.19);ctx.fillStyle=rg(ctx,x,y,210,'rgba(10,40,70,.17)','rgba(10,40,70,.1)','rgba(10,40,70,0)');ctx.beginPath();ctx.arc(x,y,210,0,TAU);ctx.fill()}
 for(let i=0;i<18;i++){const x=(rnd(i)*W+T*(8+rnd(i)*10))%W,y=H*(.2+rnd(i+30)*.45)+Math.sin(T+i)*12;ctx.fillStyle=`rgba(255,255,220,${.35+.3*Math.sin(T*2+i)})`;ctx.beginPath();ctx.arc(x,y,1.5,0,TAU);ctx.fill()}
 campHits=at.map(([id,x,y])=>[x-60*z,y-110*z,120*z,120*z,id]);campHits.push([cx-50,hy-130*z,100,135*z,'bubba']);
 if(campSay&&campSayT>T)bubble(cx,hy-150*z,campSay)}
function campTap(x,y){for(const[a,b,w,h,id]of campHits)if(x>a&&x<a+w&&y>b&&y<b+h){if(id=='bubba'){campSay=pick(SAY.camp);campSayT=T+3;campMood=T+1;Snd.say(campSay);Snd.play('click')}else openShop('camp');return}}

// Full sharpness first; if the device can't keep up, soften the water a step, then the rest.
let last=0,slow=0,seen=0;function loop(n){const ms=n-last,dt=Math.min(.034,ms/1000||0);last=n;update(dt);render();
 if(ms<250){seen++;slow+=ms>24?1:0;if(seen>=70){if(slow>38){if(GL.q>.4)GL.q*=.78;else if(Q2>.5)Q2*=.8;resize()}seen=slow=0}}requestAnimationFrame(loop)}
