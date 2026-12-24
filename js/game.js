// The fishing itself: cast, dive, reel, catch.
let Q2=1; // drops when the device can't keep up
const cv=document.getElementById('game'),ctx=cv.getContext('2d');
let W=540,H=960,LX=0,LW=540,T=0,G=null,shake=0,paused=false;
const NEW=()=>({v:1,money:0,earned:0,up:{line:0,cap:0,barb:0,blade:0,motor:0,drill:0,weight:0,bait:0},areas:['pond'],area:'pond',boats:['dinghy'],boat:'dinghy',camp:{},look:Object.fromEntries(Object.keys(WEAR).map(k=>[k,0])),wear:[],book:{},loot:{},brags:[],casts:0,chops:0,combo:0,deep:0,booms:0,pelicans:0,cans:0,best:0,won:false,set:{music:.7,sound:.8,voice:false,tilt:false,tiltS:1,asked:false,shake:true}});
let S=NEW();
try{const o=JSON.parse(localStorage.getItem('finklingfrenzy')||'null');if(o&&o.v==1){const n=NEW();S={...n,...o,up:{...n.up,...o.up},look:{...n.look,...o.look},set:{...n.set,...o.set}};
 // older saves had one slot for glasses and neckwear
 const L=S.look;if(L.acc!=null){[L.eyes,L.neck]=[[0,0],[1,0],[1,1],[1,2],[1,3],[2,0],[3,0]][L.acc]||[0,0];delete L.acc;S.wear=S.wear.map(w=>({acc2:'neck1',acc3:'neck2',acc4:'neck3',acc5:'eyes2',acc6:'eyes3'}[w]||w))}
 for(const k in WEAR)if(!WEAR[k].items[L[k]])L[k]=0}}catch(e){}
const who=l=>S.look.body?l.replace(/Bubba/g,'Bubbette'):l;
function save(){try{localStorage.setItem('finklingfrenzy',JSON.stringify(S))}catch(e){}}
function resize(){const d=Math.min(devicePixelRatio||1,3)*Q2;cv.width=innerWidth*d;cv.height=innerHeight*d;H=innerHeight<520?680:960;W=H*innerWidth/innerHeight;LW=Math.min(W-16,760);LX=(W-LW)/2;GL.size();LAND={};townKey=''}
addEventListener('resize',resize);resize();
const PX=18, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), money=n=>'$'+Math.round(n).toLocaleString('en-US');
const coarse=matchMedia('(pointer:coarse)').matches;

/* ---------- input ---------- */
const ptr={x:270,y:480,down:false,touch:coarse,moved:false},keys={};let drillId=null,tiltX=0;
const toG=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
const drillBtn=()=>({x:W-78,y:H-96,r:58});
cv.addEventListener('pointerdown',e=>{Snd.start();ptr.touch=e.pointerType!='mouse';const[x,y]=toG(e);const b=drillBtn();
 try{cv.setPointerCapture(e.pointerId)}catch(_){}
 if(G&&(G.phase=='dive'||G.phase=='reel')&&ptr.touch&&(tiltOn()||Math.hypot(x-b.x,y-b.y)<b.r+18)){drillId=e.pointerId;G.burst=.3;return}
 ptr.id=e.pointerId;ptr.x=ptr.px=x;ptr.y=ptr.py=y;ptr.down=true;ptr.moved=true;ptr.at=performance.now();if(G&&!ptr.touch&&(G.phase=='dive'||G.phase=='reel'))G.burst=.3;if(G&&G.phase=='ready')doCast();if(G&&G.phase=='fling')swipe(x-6,y,x+6,y);if(!G)campTap(x,y)});
cv.addEventListener('pointermove',e=>{if(e.pointerId===drillId)return;if(ptr.touch&&e.pointerId!==ptr.id)return;const[x,y]=toG(e);if(ptr.down&&G&&G.phase=='fling')swipe(ptr.x,ptr.y,x,y);ptr.x=x;ptr.y=y;ptr.moved=true});
const up=e=>{if(e.pointerId===drillId){drillId=null;return}if(e.type=='pointerup'&&ptr.touch&&ptr.down&&G&&(G.phase=='dive'||G.phase=='reel')&&performance.now()-ptr.at<200)G.burst=.3;ptr.down=false};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('button,input')&&e.key!='Escape'){return}if(e.key==' '&&!keys[' ']&&G&&(G.phase=='dive'||G.phase=='reel'))G.burst=.3;keys[e.key]=true;if((e.key==' '||e.key=='Enter')&&G&&G.phase=='ready'&&!paused){doCast();e.preventDefault()}if((e.key=='p'||e.key=='Escape')&&G&&G.phase!='done')setPause(!paused);if([' ','ArrowUp','ArrowDown'].includes(e.key)&&G)e.preventDefault()});
addEventListener('keyup',e=>keys[e.key]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false;ptr.down=false;drillId=null});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&G.phase!='done')setPause(true)});
// Sideways lean from gravity, so it works flat, upright or in landscape. Zero is however the phone is held when casting.
let lean=0,lean0=0,tiltSeen=false;
addEventListener('deviceorientation',e=>{if(e.gamma==null||e.beta==null)return;tiltSeen=true;const r=Math.PI/180,b=e.beta*r,g=e.gamma*r,o=screen.orientation,a=((o?o.angle:window.orientation||0)+360)%360,flat=Math.cos(b)*Math.sin(g);
 lean=Math.asin(clamp(a==90?Math.sin(b):a==270?-Math.sin(b):a==180?-flat:flat,-1,1))/r;const d=lean-lean0;tiltX=clamp(Math.sign(d)*Math.max(0,Math.abs(d)-1.5)*S.set.tiltS/20,-1,1)});
const tiltOn=()=>S.set.tilt&&tiltSeen&&ptr.touch;

/* ---------- starting a cast ---------- */
const boatP=k=>(BOATS.find(b=>b.id==S.boat).p[k]||0);
function gear(vs){ if(vs)return{line:99,cap:18,barb:3,blade:3,speed:1.7,fuel:100,steer:1.5,bait:.3,bumps:5,cash:1,barn:.1,yee:7,dojo:1,pit:1,loot:1,boat:'dinghy'};
 const u=S.up,c=k=>S.camp[k]||0;return{line:lineFt(u.line),cap:capOf(u.cap)+boatP('cap'),barb:u.barb,blade:u.blade,speed:1+u.motor*.14+boatP('speed'),fuel:fuelOf(u.drill),dia:u.drill>=8,steer:1+u.weight*.12,bumps:1+u.weight,bait:u.bait*.1,cash:(1+u.blade*.08)*(1+c('shack')*.12)*(1+boatP('cash')),barn:c('barn')*.08,yee:5+c('still')*1.5,dojo:c('dojo'),pit:c('pit'),loot:1+c('outhouse')*.3,boat:S.boat}}
function startTrip(vs){
 const area=vs?AREAS.find(a=>a.id==vs.area):AREAS.find(a=>a.id==S.area),g=gear(vs),lim=Math.min(vs?Math.min(300,area.depth):g.line,area.depth);
 G={phase:'ready',vs,area,g,lim,t:0,cam:-H*.66,hook:{x:W/2,y:-90,vx:0},ents:[],caught:[],slots:0,fuel:g.fuel,bumps:g.bumps,money:0,air:[],bits:[],pops:[],pile:[],cols:Array(17).fill(0),newFish:[],loot:[],combo:0,best:0,yee:0,yeeT:0,gust:0,gustIn:5,say:null,sayT:0,slow:1,trail:[],foam:0,maxd:0,stun:0,chops:0,missed:0};
 seed=vs?vs.seed:Math.random()*1e9|0;genWater();talk(pick(SAY.cast));Snd.under(false);Snd.mood='camp';showPlay()}
let seed=1;const R=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
function genWater(){const a=G.area,n=a.fish.length,end=G.lim*PX+500,den=540/LW/(1+G.g.barn);
 for(let y=300;y<end;y+=(62+R()*52)*den*(1+y/PX/800)){const d=y/PX/a.depth;let c=a.fish.filter((s,i)=>{const q=i/n*.92;return i<n-1&&d>=q-.05&&d<=q+.4});if(!c.length)c=a.fish.slice(0,3);
  let s=c[Math.floor(Math.pow(R(),1-Math.min(.5,G.g.bait*.6))*c.length)];if(s.tough&&R()<.35)s=c[0];addFish(s,y)}
 const king=a.fish[n-1];MOVE={};if(G.lim/a.depth>.9)addFish(king,a.depth*PX*.97);
 if(a.id=='hole'&&!G.vs)BOSSES.forEach(b=>{if(b.depth<G.lim)addFish(b,b.depth*PX)});
 const near=[...new Set(G.ents.map(e=>e.s))];G.warm=[0,1].flatMap(m=>near.map(s=>[s,m,hiRes(s,s.len)])); // drawn one a frame so a phone never stalls
 for(let y=700;y<end-300;y+=800+R()*900)G.ents.push({junk:JUNK[R()*JUNK.length|0],x:LX+60+R()*(LW-120),y,r:R()*6,vx:R()*40-20,rad:28});
 for(let y=900+R()*600;y<end-400;y+=(2600+R()*2400)/G.g.loot)G.ents.push({chest:1,x:LX+60+R()*(LW-120),y,r:0,vx:0,rad:34});
 for(let y=500+R()*900;y<end-500;y+=1500+R()*2000)G.ents.push({gas:1,x:LX+60+R()*(LW-120),y,r:0,vx:R()*50-25,rad:32});
 G.props=[];for(let y=700,i=0;y<end;y+=620,i++)G.props.push([rnd(i+a.depth)*7|0,i%2?LX+LW*.86:LX+LW*.12,y])}
function addFish(s,y){const m=s.len*.5+10,x=LX+m+R()*Math.max(1,LW-2*m),dir=R()<.5?-1:1;G.ents.push({s,x,y,dir,face:dir,v:(38+R()*70+Math.min(70,G.area.depth*.05))*(s.boss?.6:1),o:R()*9,len:s.len*(.9+R()*.2)})}
function talk(l){if(!G)return;l=who(l);G.say=l;G.sayT=2.2;Snd.say(l)}
function pop(x,y,s,col='#ffe060',size=30){G.pops.push({x,y,s,col,size,t:0})}
function bits(x,y,cols,n=12,sp=300,grav=700){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=sp*(.3+Math.random());G.bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.3,g:grav,r:3+Math.random()*6,col:cols[i%cols.length],t:0,l:.5+Math.random()*.5})}}
function rumble(n){if(S.set.shake)shake=Math.max(shake,n)}

function doCast(){if(G.phase!='ready')return;lean0=clamp(lean,-25,25);tiltX=0;G.phase='cast';G.t=0;Snd.play('cast');talk(pick(SAY.cast))}
const sc=y=>y-G.cam;
// Tap for a short burst, hold to keep going. A jerry can tops up a dry tank while you're still on the trigger.
const trigger=()=>drillId!=null||keys[' ']||(ptr.down&&!ptr.touch)||G.burst>0;
function drilling(){if(G.stun>0||G.hook.y<=120||!trigger()||(G.phase=='reel'&&G.slots>=G.g.cap))return false;
 if(G.fuel<=0&&!G.vs&&S.cans>0&&!G.canned){G.canned=1;S.cans--;G.fuel=CAN;pop(W/2,H*.3,`JERRY CAN! ${S.cans} left`,'#ffb040',34);Snd.play('chest');save()}
 return G.fuel>0}
function steer(dt){const h=G.hook,mx=330*G.g.steer;let want;
 const kx=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0);
 if(kx){want=kx*mx;ptr.moved=false}else if(tiltOn())want=tiltX*mx*1.3;else if(ptr.moved)want=clamp((ptr.x-h.x)*9,-mx,mx);else want=0;
 h.vx+=(want-h.vx)*Math.min(1,dt*12);
 const a=G.area;if(a.gust&&h.y>300){G.gustIn-=dt;if(G.gustIn<=0){G.gustIn=7+Math.random()*4;G.gust=1.7;G.gd=Math.random()<.5?-1:1;pop(W/2,H*.2,a.gust,'#fff',40);Snd.play('thunder');rumble(5)}}
 let push=0;if(G.gust>0){G.gust-=dt;push=(a.wobble?Math.sin(T*7)*300:G.gd*190)/G.g.steer}
 const bs=G.caught.find(c=>c.s&&c.s.boss);if(bs)push+=Math.sin(T*3.1)*190/G.g.steer;
 h.x=clamp(h.x+(h.vx+push)*dt,LX+16,LX+LW-16)}
function hit(e,r=13){const h=G.hook;if(e.s){const q=e.s.q;return Math.pow((h.x-e.x)/(e.len*.44+r),2)+Math.pow((h.y-e.y)/(e.len*q*.85+r),2)<1}return Math.hypot(h.x-e.x,h.y-e.y)<e.rad+r}
function takeChest(e){e.gone=1;const left=TREASURE.filter(t=>!S.loot[t.id]&&!G.loot.includes(t)),cash=Math.round(G.area.base*(6+Math.random()*8));G.money+=G.vs?0:cash;
 if(left.length&&!G.vs&&Math.random()<.75){const t=pick(left);G.loot.push(t);pop(G.hook.x,sc(e.y)-40,t.name+'!','#ffe060',24)}else pop(G.hook.x,sc(e.y)-40,'+'+money(cash),'#ffe060',30);Snd.play('chest');bits(e.x,e.y,['#ffe060','#fff'],14)}
// a floating can is worth 40% of a tank
function takeGas(e){e.gone=1;const n=Math.round(Math.min(G.g.fuel*.4,G.g.fuel-G.fuel));G.fuel+=n;pop(G.hook.x,sc(e.y)-40,n?`+${n}L GAS!`:'TANK IS FULL','#ffb040',32);Snd.play('chest');bits(e.x,e.y,['#ff7050','#ffe060','#fff'],12)}
function grab(e){const s=e.s;G.caught.push({s,junk:e.junk,lb:s?s.lb*(e.len/s.len)**3:0,a:Math.random()*TAU,o:Math.random()*9});G.slots++;e.gone=1;Snd.play('hook',Math.min(16,G.caught.length));bits(e.x,e.y,['#fff','#bfe8f0'],6,160,-60)}
function startReel(line){if(G.phase!='dive')return;G.phase='reel';G.t=0;G.gust=0;talk(line);if(G.lim-G.hook.y/PX<3)0}

function update(dt){ T+=dt;shake=Math.max(0,shake-dt*30);if(!G||paused)return;if(G.warm.length)moves(...G.warm.shift());
 G.t+=dt;G.sayT-=dt;G.soot=Math.max(0,(G.soot||0)-dt);const h=G.hook,g=G.g;
 for(const p of G.pops)p.t+=dt;G.pops=G.pops.filter(p=>p.t<1.1);
 for(const b of G.bits){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=b.g*dt}G.bits=G.bits.filter(b=>b.t<b.l);
 if(G.phase=='ready'){h.x=W/2+84;h.y=-120;if(ptr.touch&&!coarse)0}
 if(G.phase=='cast'){const k=Math.min(1,G.t/.75);h.x=W/2+84*(1-k);h.y=-190-Math.sin(k*Math.PI)*130+k*200;if(k>=1){G.phase='dive';G.t=0;h.y=10;h.x=W/2;ptr.moved=!ptr.touch&&ptr.moved;Snd.play('splash');Snd.under(true);Snd.mood='deep';bits(h.x,0,['#fff','#cfeef4'],22,380)}}
 if(G.phase=='dive'||G.phase=='reel'){
  steer(dt);G.stun-=dt;const dr=G.dr=drilling();G.burst=Math.max(0,(G.burst||0)-dt);if(dr)G.fuel=Math.max(0,G.fuel-BURN*(G.phase=='reel'?.6:1)*dt);
  for(const e of G.ents){if(e.s){e.x+=e.dir*e.v*(1+.45*Math.sin(T*1.7+e.o))*dt;e.face+=(e.dir-e.face)*Math.min(1,dt*8);const m=e.len*.5;if(e.x<LX+m){e.x=LX+m;e.dir=1}if(e.x>LX+LW-m){e.x=LX+LW-m;e.dir=-1}}else{e.x+=e.vx*dt;e.r+=dt*.4*(e.junk?1:0);if(e.x<LX+30||e.x>LX+LW-30)e.vx*=-1}}
  const near=G.ents.filter(e=>!e.gone&&Math.abs(e.y-h.y)<230&&hit(e));
  if(G.phase=='dive'){
   h.y+=370*(1+(g.speed-1)*.5)*(dr?1.35:1)*(G.stun>0?.3:1)*dt*Math.min(1,.4+G.t);G.maxd=Math.max(G.maxd,h.y/PX);
   for(const e of near){if(e.chest){takeChest(e);continue}if(e.gas){takeGas(e);continue}
    if(e.cool>T)continue;
    if(dr){if(e.s&&e.s.boss){startReel('Whoa now!');continue}e.gone=1;const v=e.s?e.s.v*(g.dia?.2:.1):1;G.money+=v;pop(e.x,sc(e.y),'DRILLED +'+money(Math.max(1,v)),'#ffb0a0',20);bits(e.x,e.y,['#8ae0ff','#fff','#ffe060'],14);Snd.play('chop');rumble(4);continue}
    if(e.junk){e.gone=1;G.stun=.55;G.lim=Math.max(h.y/PX+2,G.lim-8);pop(e.x,sc(e.y),'SNAG! -8 ft','#ff9a80',26);Snd.play('bump');rumble(7);continue}
    if(G.bumps>0&&!e.s.boss){G.bumps--;e.cool=T+1.5;e.dir=e.x<h.x?-1:1;e.v=420;pop(h.x,sc(h.y)-50,'BUMP! '+(G.bumps?G.bumps+' left':'last one!'),'#8ae0ff',26);Snd.play('bump');rumble(4);break}
    bite(e);startReel(e.s.tough>g.barb?pick(SAY.bite):e.s.boss?e.s.line:pick(SAY.hook));break}
   if(G.phase=='dive'&&h.y>=G.lim*PX){startReel(pick(SAY.bottom))}
  }else{
   const full=G.slots>=g.cap;if(full&&!G.wasFull){G.wasFull=1;talk(pick(SAY.full))}
   h.y-=(full?Math.max(900,560*g.speed):340*(.55+g.speed*.45))*Math.min(1,.15+G.t*1.1)*(dr?.3:1)*dt;
   if(dr&&!G.held){G.held=1;pop(W/2,H*.4,"SLOWING DOWN!",'#ffb040',34)}if(!dr)G.held=0;
   if(!full)for(const e of near){if(e.chest){takeChest(e);continue}if(e.gas){takeGas(e);continue}if(e.cool>T)continue;if(dr&&e.s&&e.s.tough>g.barb){e.gone=1;bits(e.x,e.y,['#8ae0ff','#fff'],12);Snd.play('chop');continue}if(G.slots>=g.cap)break;if(e.junk){grab(e);continue}bite(e)}
   if(h.y<=0)startFling();
  }
  G.cam+=((G.phase=='dive'?h.y-H*.22:Math.max(-H*.66,h.y-H*.66))-G.cam)*Math.min(1,dt*(G.phase=='dive'?6:4.5));
 }
 if(G.phase=='fling')flingTick(dt)}
function bite(e){if(e.s.tough>G.g.barb){e.cool=T+1.2;const lost=Math.min(3,G.caught.length);G.caught.splice(-lost,lost);G.slots=G.caught.length;Snd.play('bite');rumble(12);pop(G.hook.x,sc(G.hook.y)-50,lost?`CHOMP! LOST ${lost}`:'CHOMP!','#ff7050',38);pop(G.hook.x,sc(G.hook.y)-14,`needs Rod Lv ${e.s.tough}`,'#fff',20);if(G.phase=='reel')talk(pick(SAY.bite));bits(e.x,e.y,['#fff','#e05040'],14)}else{grab(e);if(e.s.boss){talk(e.s.line);rumble(14)}}}

/* ---------- the chop ---------- */
function startFling(){G.phase='fling';G.t=0;G.cam=-(H-120);Snd.under(false);Snd.mood='chop';Snd.play('splash');G.pops=[];G.bits=[];
 const q=G.caught.slice().sort(()=>Math.random()-.5).sort((a,b)=>((a.s&&a.s.boss)||0)-((b.s&&b.s.boss)||0));G.waves=[];let n=0;
 while(q.length){const s=q[0].s;const k=s&&s.boss?1:Math.min(q.length,3+(Math.random()*4|0));const w=q.splice(0,k);n++;
  if(n>1&&Math.random()<Math.min(.75,.3+n*.05))w.push({bad:pick(['dyn','rocket','dyn','smoke'])});G.waves.push(w)}
 G.waveIn=.5;if(!G.waves.length){finish();return}talk(pick(SAY.toss));Snd.play('yee')}
function launch(o,late){const big=o.s?o.s.len:60,g=880*(1-G.g.pit*.07),hgt=H*(.46+Math.random()*.36),m=Math.min(LW*.4,90+big*.2);
 const x=LX+m+Math.random()*(LW-2*m),vy=-Math.sqrt(2*g*hgt);G.air.push({...o,x,y:H-90,vx:(W/2-x)*(.15+Math.random()*.35)+(Math.random()-.5)*60,vy,g,r:Math.random()*6,vr:(Math.random()-.5)*(o.s&&o.s.boss?1:5),hp:o.s?o.s.hp:1,max:o.s?o.s.hp:1,cool:0,dl:late})}
function flingTick(dt){
 G.foam=Math.max(0,G.foam-dt);if(G.yeeT>0){G.yeeT-=dt;G.yee=Math.max(0,G.yeeT/G.g.yee)}
 const d=dt*(G.yeeT>0?.6:1);
 if(G.comboT>0){G.comboT-=dt;if(G.comboT<=0)endCombo()}
 G.waveIn-=d;const left=G.air.filter(a=>!a.food&&!a.half).length;
 if(G.waves.length&&(G.waveIn<=0||left==0&&G.waveIn<1.6)){G.waves.shift().forEach((o,i)=>launch(o,i*.11));G.waveIn=2.5;Snd.play('splash')}
 if(G.area.pelican&&!G.bird&&Math.random()<dt*.16&&left){const s=Math.random()<.5?-1:1;G.bird={x:s>0?-60:W+60,y:H*(.2+Math.random()*.25),s,got:null};Snd.play('bird')}
 const b=G.bird;if(b){b.x+=b.s*250*d;b.y+=Math.sin(T*4)*30*d;if(!b.got){const f=G.air.find(a=>a.s&&!a.half&&!a.s.boss&&!a.food&&Math.hypot(a.x-b.x,a.y-b.y)<70);if(f){b.got=f;G.air.splice(G.air.indexOf(f),1);pop(b.x,b.y,'THIEF!','#ff9a80',28);Snd.play('bird')}}if(b.x<-90||b.x>W+90)G.bird=null}
 for(const a of G.air){if(a.dl>0){a.dl-=d;continue}if(!a.wet&&!a.food&&!a.half){a.wet=1;bits(a.x,-24,['#fff','#cfeef4','#9fdcf0'],10,240)}if(a.s&&a.vy<0&&Math.random()<d*14)G.bits.push({x:a.x,y:a.y+G.cam,vx:a.vx*.3,vy:0,g:700,r:2+Math.random()*3,col:'#cfeef4',t:0,l:.6});a.x+=a.vx*d;a.vy+=a.g*d;a.y+=a.vy*d;a.r+=a.vr*d;
  if(a.food){a.t+=d;const k=a.t/.75;if(k>=1){a.gone=1;addPile(a.food,a.fx)}}
  else{if(a.x<LX+20)a.vx=Math.abs(a.vx);if(a.x>LX+LW-20)a.vx=-Math.abs(a.vx);
   if(a.vy>0&&a.y>H-70){a.gone=1;if(a.half)continue;if(a.s||a.junk){bits(a.x,-20,['#fff','#cfeef4'],12,260);if(a.s){G.missed++;Snd.play('miss');pop(a.x,H-150,'GOT AWAY','#cfd8e0',22);if(Math.random()<.3)talk(pick(SAY.miss))}}}}}
 G.air=G.air.filter(a=>!a.gone);G.trail=G.trail.filter(p=>T-p.t<.16);
 if(!G.waves.length&&!G.air.length&&!G.bird){G.end=(G.end||0)+dt;if(G.end>.7)finish()}else G.end=0}
function addPile(f,x){const n=G.cols.length;let best=0,bs=1e9;for(let i=0;i<n;i++){const v=G.cols[i]+Math.abs(i-(n-1)/2)*1.05+Math.random()*1.4;if(v<bs){bs=v;best=i}}
 G.pile.push({f,x:(best-(n-1)/2)*19+Math.random()*8-4,y:-G.cols[best]*13,r:(Math.random()-.5)*.9});G.cols[best]++;Snd.play('fry')}
const pileAt=()=>[W/2+(W<620?70:120),H-120+DECK[G.g.boat]];
function plate(f,x,y){const[px,py]=pileAt(),tt=.75,g=1500;G.air.push({food:f,x,y,t:0,r:0,vr:9,g,vx:(px-x)/tt,vy:(py-30-y-.5*g*tt*tt)/tt,dl:0})}
function earn(v,x,y,col){v*=G.g.cash*(G.yeeT>0?2:1);G.money+=v;pop(x,y,'+'+money(Math.max(1,v)),col||'#ffe060',Math.min(44,22+Math.log10(1+v)*5))}
function endCombo(){const n=G.combo;G.comboT=0;if(n>=3){const bon=G.comboV*.1*n;G.money+=bon;pop(W/2,H*.3,`${n}x COMBO! +${money(bon)}`,'#7af0ff',46);Snd.play('combo',n);if(n>=4)talk(pick(SAY.combo))}G.best=Math.max(G.best,n);G.combo=0;G.comboV=0}
function chop(a,ang,pay=1,food){
 const s=a.s;if(s&&a.hp>chopOf(G.g.blade)&&pay==1){a.hp-=chopOf(G.g.blade);a.cool=T+.15;a.vy=Math.min(a.vy,-430-Math.random()*120);a.vr=(Math.random()-.5)*5;a.vx+=(Math.random()-.5)*160;const v=s.v*.06;earn(v,a.x,a.y-30,'#fff');pop(a.x,a.y-54,'TOUGH ONE!','#ffb080',20);bits(a.x,a.y+G.cam,['#ffe060','#fff'],10);star(a.x,a.y,s.boss?70:40);Snd.play('chop',4);rumble(s.boss?8:4);if(s.boss&&Math.random()<.12)G.air.push({bad:'dyn',x:a.x,y:a.y,vx:(Math.random()-.5)*400,vy:-500,g:880,r:0,vr:4,hp:1,cool:T+.5,dl:0});return}
 a.gone=1;G.combo++;G.comboT=.42+G.g.dojo*.09;
 if(!s){pop(a.x,a.y,'CLANK +$1','#cfd8e0',22);G.money+=1;Snd.play('bump');bits(a.x,a.y+G.cam,['#ffe060','#fff'],10);plate(a.junk,a.x,a.y);return}
 const v=s.v*pay;G.comboV=(G.comboV||0)+v*G.g.cash;earn(v,a.x,a.y-20);G.chops++;Snd.play("chop",Math.min(8,G.combo));star(a.x,a.y,24+s.len*.25);bits(a.x,a.y+G.cam,['#ffe060','#fff','#8ae0ff','#ff8080'],16,360);if(s.len>130)rumble(5);
 const again=s.boss?3:s.len>190||s.i==25?2:s.len>110?1:0;split({s,x:a.x,y:a.y,vx:a.vx,vy:a.vy,r:Math.sin(a.r)*.7,dir:a.vx>0?1:-1,cx:0,cy:0,cuts:[],n:0,more:again+1},ang);if(again&&!G.told){G.told=1;pop(W/2,H*.24,'CUT IT AGAIN!','#fff',40)}
 const n=s.boss?16:s.len>190?4:s.len>130?2:1;for(let i=0;i<n;i++)plate(food||pick(FOOD),a.x+(Math.random()-.5)*50,a.y);
 const lb=a.lb*1;if(!G.vs){if(!S.book[s.id]){S.book[s.id]={n:0,lb:0};G.newFish.push(s);pop(a.x,a.y-56,'NEW! '+s.name,'#8aff8a',24)}const q=S.book[s.id];q.n++;q.lb=Math.max(q.lb,lb)}
 if(s.boss){pop(W/2,H*.4,s.name+' SLICED!','#ffe060',50);rumble(20);Snd.play('yee')}
 if(G.yeeT<=0){G.yee+=.075;if(G.yee>=1){G.yee=1;G.yeeT=G.g.yee;pop(W/2,H*.42,'MULLET POWER!','#ffcf30',58);pop(W/2,H*.49,'double cash, slow motion','#fff',24);Snd.play('yee');rumble(8)}}}
function split(a,ang){const L=a.s.len*.42,Q=a.s.len*a.s.q*.8,more=a.more-1;
 for(const k of[-1,1]){const n=ang-a.r+k*Math.PI/2,e=Math.hypot(Math.cos(n)*L,Math.sin(n)*Q)*.42/(1+a.n*.55),ox=Math.cos(n)*e,oy=Math.sin(n)*e,c=Math.cos(a.r),w=Math.sin(a.r);
  G.air.push({s:a.s,half:1,dir:a.dir,cuts:[...a.cuts,[a.cx,a.cy,n]],cx:a.cx+ox,cy:a.cy+oy,n:a.n+1,more,x:a.x+ox*c-oy*w,y:a.y+ox*w+oy*c,vx:a.vx*.7+Math.cos(n+a.r)*130,vy:(more?-330:a.vy*.3-140)+Math.sin(n+a.r)*110,g:more?760:1000,r:a.r,vr:k*(more?1.6:4),dl:0,cool:more?T+.18:1e9})}}
// Cutting a piece again pays a little extra and keeps the combo clock running.
function recut(a,ang){a.gone=1;split(a,ang);earn(a.s.v*.12,a.x,a.y-80,'#fff');if(G.comboT>0)G.comboT=.42+G.g.dojo*.09;plate(pick(FOOD),a.x,a.y);Snd.play('chop',4+a.n);star(a.x,a.y,30);bits(a.x,a.y+G.cam,['#ffe060','#fff','#ff8080'],8,260)}
function star(x,y,r){G.bits.push({x,y:y+G.cam,vx:0,vy:0,g:0,star:r,col:'#fff',t:0,l:.16,r:Math.random()*3})}
function swipe(x0,y0,x1,y1){G.trail.push({x:x1,y:y1,t:T});if(Math.hypot(x1-x0,y1-y0)>70&&!(G.sw>T)){G.sw=T+.16;Snd.play('swipe')}
 const ang=Math.atan2(y1-y0,x1-x0),wide=8+G.g.dojo*7+G.g.blade*1.5;
 const dist=(px,py)=>{const dx=x1-x0,dy=y1-y0,l=dx*dx+dy*dy||1,k=clamp(((px-x0)*dx+(py-y0)*dy)/l,0,1);return Math.hypot(px-x0-dx*k,py-y0-dy*k)};
 const b=G.bird;if(b&&dist(b.x,b.y)<46){G.bird=null;S.pelicans+=G.vs?0:1;bits(b.x,b.y+G.cam,['#fff','#e8e8e0'],20,260,120);pop(b.x,b.y,'SHOO!','#fff',34);Snd.play('bird');if(b.got)G.air.push({...b.got,x:b.x,y:b.y,vx:0,vy:-420})}
 for(const a of G.air.slice()){if(a.gone||a.food||a.dl>0||a.cool>T)continue;const r=a.half?Math.max(26,a.s.len*.34/a.n):a.s?Math.max(24,a.len||a.s.len*.36):34;if(dist(a.x,a.y)>r+wide)continue;if(a.half)recut(a,ang);else if(a.bad)kaboom(a);else chop(a,ang)}}
function kaboom(a){a.gone=1;if(a.bad=='smoke'){G.foam=2.2;pop(a.x,a.y,'INK CLOUD!','#ffe8a0',40);Snd.play('splash');bits(a.x,a.y+G.cam,['#d8d0e8','#9088a8'],40,520);return}
 Snd.play('boom');rumble(26);const near=G.air.filter(f=>f!=a&&!f.gone&&!f.food&&!f.half&&!f.bad&&!(f.dl>0)&&!(f.s&&f.s.boss));
 bits(a.x,a.y+G.cam,a.bad=='rocket'?['#ff5a8a','#5ad0ff','#ffe060','#7aff8a']:['#ffb030','#ff5a20','#ffe890','#4a4038'],70,720,300);
 if(a.bad=='rocket'){pop(a.x,a.y,'LUCKY STAR!','#7ad0ff',54);near.forEach(f=>{f.hp=1;chop(f,Math.random()*3,1.0001)})}
 else{if(!G.vs)S.booms++;G.soot=3;G.combo=0;G.comboT=0;pop(a.x,a.y,'KABOOM!','#ff8a30',60);talk(pick(SAY.boom));near.forEach(f=>{chop(f,Math.random()*3,.3,'🍲')});G.combo=0;G.comboT=0}}
function finish(){if(G.phase=='done')return;if(G.comboT>0)endCombo();G.phase='done';Snd.mood='camp';Snd.under(false);
 if(!G.caught.length)talk(pick(SAY.skunk));G.money=Math.round(G.money);
 if(!G.vs){S.money+=G.money;S.earned+=G.money;S.casts++;S.chops+=G.chops;S.combo=Math.max(S.combo,G.best);S.deep=Math.max(S.deep,Math.round(G.maxd));S.best=Math.max(S.best,G.money);G.loot.forEach(t=>S.loot[t.id]=1);save()}
 Snd.play('cash');showResults()}

