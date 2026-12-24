// Camp screen, shops, books and results.
const $=q=>document.querySelector(q),mb=$('#mb');let modal=null,after=null,bookTab=0,wearTab='body';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let toastT;function toast(s){const t=$('#toast');t.textContent=s;t.className='s';clearTimeout(toastT);toastT=setTimeout(()=>t.className='',2600)}
function brag(){for(const b of BRAGS)if(!S.brags.includes(b.id)&&b.test(S)){S.brags.push(b.id);S.money+=b.pay;toast(`TROPHY: ${b.name}! +${money(b.pay)}`);Snd.play('chest')}save();cash()}
function cash(){$('#cash').textContent=$('#mcash').textContent=money(S.money);const a=AREAS.find(a=>a.id==S.area);$('#where').textContent=a.name}
function open(name,title,html,close){modal=name;after=close||null;$('#mt').textContent=title;mb.innerHTML=html;icons();$('#modal').hidden=false;$('#x').hidden=close===false;mb.scrollTop=0;cash()}
const ico=n=>`<canvas class="ic" data-ic="${n}" width="32" height="32" aria-hidden="true"></canvas>`;
function icons(){mb.querySelectorAll('[data-ic]').forEach(q=>{const n=q.dataset.ic,k=AT['i:'+n]?'i:'+n:n,a=AT[k];q.width=q.height=Math.max(28,a[2],a[3]);spr(q.getContext('2d'),k,q.width/2|0,q.height/2|0,a[2])})}
function shut(){if(after===false)return;const f=after;$('#modal').hidden=true;modal=null;after=null;if(f)f()}
function home(){G=null;paused=false;$('#modal').hidden=true;modal=null;after=null;$('#title').hidden=true;$('#pause').hidden=true;$('#camp').hidden=false;Snd.mood='camp';Snd.under(false);brag()}
function showPlay(){paused=false;$('#title').hidden=$('#camp').hidden=$('#modal').hidden=true;modal=null;after=null;$('#pause').hidden=false}
function setPause(v){if(!G||G.phase=='done')return;paused=v;if(v)open('pause','HOLD UP',`<div class="go"><button data-do="resume" class="big">KEEP FISHING</button></div><div class="go"><button data-do="quit">Quit to Town</button></div>`,()=>{paused=false});else shut()}
// iPhones only allow motion after a tap and a yes, and ask again after a reload.
let asking=false;
function noTilt(m){S.set.tilt=false;save();toast(m);if(modal=='set')PAGES.set()}
function askTilt(){if(asking)return;asking=true;const D=window.DeviceOrientationEvent,ok=()=>setTimeout(()=>{asking=false;if(S.set.tilt&&!tiltSeen)noTilt("No tilt sensor found. Use your finger.")},2500);
 if(D&&D.requestPermission)D.requestPermission().then(r=>{if(r=='granted')ok();else{asking=false;noTilt('Tilt was not allowed. Use your finger.')}}).catch(()=>{asking=false});else ok()}
const btn=(act,label,off)=>`<button data-do="${act}" ${off?'disabled':''}>${label}</button>`;
const pay=n=>{if(S.money<n)return false;S.money-=n;Snd.play('cash');return true};
const upCost=(u)=>Math.round(u.cost*Math.pow(u.g,S.up[u.id])/5)*5;
const canCost=()=>AREAS.find(a=>a.id==S.area).base*12;
const needBoat=a=>a.boat&&!S.boats.includes(a.boat);
// Keeps the fish and the mirror moving while a menu is open. Only draws what is on screen.
function swim(){const m=$('#mirror');if(m){const c=m.getContext('2d');c.clearRect(0,0,260,330);drawBubba(c,130,303,1.45,T,'idle',S.look)}
 const b=mb.getBoundingClientRect();for(const q of mb.querySelectorAll('[data-f]')){const r=q.getBoundingClientRect();if(r.bottom<b.top||r.top>b.bottom)continue;const c=q.getContext('2d'),s=SPECIES[q.dataset.f];c.clearRect(0,0,240,140);c.globalAlpha=modal!='book'||S.book[s.id]?1:.45;drawFish(c,s,120,72,T+s.i*.37,{len:Math.min(165,120/s.q*.5)})}}
const PAGES={
 shop(){open('shop','BAIT SHOP',UPG.map(u=>{const l=S.up[u.id],c=upCost(u),m=l>=u.max;return`<div class="card">${ico(u.ic)}<div><h3>${u.name}</h3><p>${u.d(l)}${m?'':'<br>Next: '+u.d(l+1)}</p><div class="pips">${Array.from({length:u.max},(_,i)=>`<i class="${i<l?'f':''}"></i>`).join('')}</div></div>${btn('up:'+u.id,m?'MAXED':money(c),m||S.money<c)}</div>`}).join('')+`<div class="card">${ico('⛽')}<div><h3>Jerry Can (${S.cans} of ${CANS})</h3><p>${CAN}L of spare drill fuel. Pours itself in when the tank runs dry and you keep drilling. One per cast.</p></div>${btn('can:1',S.cans>=CANS?'FULL':money(canCost()),S.cans>=CANS||S.money<canCost())}</div>`)},
 campb(){open('campb','BUILD THE TOWN',CAMP.map(c=>{const l=S.camp[c.id]||0,m=l>=CAMP_MAX,p=campCost(c,l);return`<div class="card">${ico(c.ic)}<div><h3>${c.name}</h3><p>${l?c.d(l):'Not built yet'}${m?'':'<br>'+(l?'Next: ':'Gives: ')+c.d(l+1)}</p><div class="pips">${[0,1,2].map(i=>`<i class="${i<l?'f':''}"></i>`).join('')}</div></div>${btn('camp:'+c.id,m?'DONE':money(p),m||S.money<p)}</div>`}).join(''))},
 boats(){open('boats','YOUR BOATS',BOATS.map(b=>{const o=S.boats.includes(b.id),on=S.boat==b.id;return`<div class="card ${on?'on':''}"><canvas data-boat="${b.id}" width="240" height="180" style="width:120px;height:90px"></canvas><div><h3>${b.name}</h3><p>${b.d}</p></div>${btn('boat:'+b.id,on?'RIDING':o?'USE IT':money(b.cost),on||!o&&S.money<b.cost)}</div>`}).join(''));
  mb.querySelectorAll('[data-boat]').forEach(q=>{const c=q.getContext('2d');c.scale(.5,.5);c.fillStyle=lg(c,0,0,0,360,'#58b0f0','#e0f6ff');c.fillRect(0,0,480,360);c.fillStyle='#2f9ac0';c.fillRect(0,270,480,90);drawBoat(c,q.dataset.boat,240,296,1,.3,false);drawBoat(c,q.dataset.boat,240,296,1,.3,true);c.fillStyle='rgba(40,140,180,.7)';c.fillRect(0,304,480,60)})},
 map(){open('map','TOWN MAP',AREAS.map(a=>{const o=S.areas.includes(a.id),on=S.area==a.id,nb=needBoat(a),got=a.fish.filter(s=>S.book[s.id]).length;return`<div class="card ${on?'on':o?'':'off'}"><canvas data-area="${a.id}" width="200" height="150" style="width:100px;height:75px"></canvas><div><h3>${a.name}</h3><p>${a.blurb}<br>${a.depth} ft deep. ${got} of 26 caught.${nb?` <b>Needs the ${BOATS.find(b=>b.id==a.boat).name}.</b>`:''}</p></div>${btn('area:'+a.id,on?'HERE':o?'GO':money(a.cost),on||!o&&(S.money<a.cost||nb))}</div>`}).join(''));
  mb.querySelectorAll('[data-area]').forEach(q=>{const c=q.getContext('2d'),a=AREAS.find(a=>a.id==q.dataset.area);GL.card(c,a,200,150);c.save();c.beginPath();c.rect(0,0,200,82);c.clip();c.translate(-60,-26);c.scale(.32,.32);shore(c,a,1000,330);c.restore();drawFish(c,{...a.fish[25],glow:0},100,112,1,{len:74})})},
 wear(){const w=WEAR[wearTab],own=i=>!w.items[i][2]||S.wear.includes(wearTab+i);
  open('wear','YOUR LOOK',`<div class="fit"><canvas id="mirror" width="260" height="330"></canvas><div class="tabs wrap">${Object.entries(WEAR).map(([k,v])=>`<button data-do="tab:${k}" aria-pressed="${k==wearTab}">${v.name}</button>`).join('')}</div></div><div class="looks">`+w.items.map((it,i)=>i).sort((a,b)=>w.items[a][2]-w.items[b][2]).map(i=>`<button data-do="wear:${i}" aria-pressed="${S.look[wearTab]==i}" ${own(i)||S.money>=w.items[i][2]?'':'disabled'}><canvas data-w="${i}" width="130" height="120"></canvas>${w.items[i][0]}<small>${S.look[wearTab]==i?'WEARING':own(i)?'&nbsp;':money(w.items[i][2])}</small></button>`).join('')+'</div>');
  swim();mb.querySelectorAll('[data-w]').forEach(q=>{const[y,z]={body:[114,.36],style:[126,.6],top:[122,1],camo:[122,1],feet:[112,1]}[wearTab]||[182,1];drawBubba(q.getContext('2d'),65,y,z,.3,'idle',{...S.look,[wearTab]:+q.dataset.w})})},
 book(){MOVE={};const n=bookCount(S),tabs=AREAS.map((a,i)=>`<button data-do="bk:${i}" aria-pressed="${i==bookTab}">${a.name}</button>`).join('')+`<button data-do="bk:8" aria-pressed="${bookTab==8}">Items</button>`;let h;
  if(bookTab==8)h=TREASURE.map(t=>S.loot[t.id]?`<div class="card on" style="grid-template-columns:auto 1fr">${ico(t.ic)}<div><h3>${esc(t.name)}</h3><p>${esc(t.d)}</p></div></div>`:`<div class="card off" style="grid-template-columns:1fr"><div><h3>???</h3><p>Open the glowing chests down deep.</p></div></div>`).join('');
  else h=`<div class="fishes">${SPECIES.map((s,i)=>s.area==bookTab?`<div class="${S.book[s.id]?'':'un'}"><canvas data-f="${i}" width="240" height="140"></canvas><b>${esc(s.name)}</b>${S.book[s.id]?`${S.book[s.id].lb.toFixed(1)} lb, x${S.book[s.id].n}`:s.tough?'Needs Rod Lv '+s.tough:'Not caught yet'}</div>`:'').join('')}</div>`;
  open('book',`FISH BOOK ${n}/${SPECIES.length}`,`<div class="tabs">${tabs}</div>`+h);
  swim()},
 brags(){open('brags',`TROPHIES ${S.brags.length}/${BRAGS.length}`,BRAGS.map(b=>{const o=S.brags.includes(b.id);return`<div class="card ${o?'on':'off'}">${ico(o?'🏅':'🔒')}<div><h3>${b.name}</h3><p>${b.d}</p></div><b>${money(b.pay)}</b></div>`}).join(''))},
 how(){open('how','HOW TO PLAY',[['🎣','1. Cast and dive','Steer with your mouse, finger, arrow keys or by tilting. Dodge everything. You can bump one or two aside, then the next one you touch ends the dive.'],['🔩','Drill','Tap for a quick burst or hold to keep going. On the way down it breaks through anything. On the way up it slows your hook, so you can grab more. It burns fuel, and the tank fills up every cast. Grab floating gas cans for more.'],['🎒',"2. Reel 'em up",'Now hit every fish you can. A red ! means it is too tough for your rod and will bite.'],['🔪','3. Cut them','They fly out of the water. Swipe your knife through them. Cut 3 or more quick for a combo. A health bar means it takes more than one hit. Big fish can be cut again and again while the pieces are in the air.'],['🧨','Watch it','Dynamite blows up and costs you cash. A star cuts everything on screen. An Ink Pot blocks your view.'],['boss2','The goal','Get deeper, reach Emberdeep, and cut all three giants.']].map(([a,b,c])=>`<div class="card" style="grid-template-columns:auto 1fr">${ico(a)}<div><h3>${b}</h3><p>${c}</p></div></div>`).join(''))},
 set(){const s=S.set;open('set','SETTINGS',`<label>Music<input type="range" data-set="music" min="0" max="1" step=".05" value="${s.music}"></label><label>Sounds<input type="range" data-set="sound" min="0" max="1" step=".05" value="${s.sound}"></label><label>Your fisher talks out loud (computer voice)<input type="checkbox" data-set="voice" ${s.voice?'checked':''}></label>${coarse?`<label>Tilt the phone to steer (hold the screen to drill)<input type="checkbox" data-set="tilt" ${s.tilt?'checked':''}></label><label>Tilt sensitivity<input type="range" data-set="tiltS" min=".5" max="2" step=".1" value="${s.tiltS}"></label>`:''}<label>Screen shake<input type="checkbox" data-set="shake" ${s.shake?'checked':''}></label><div class="go">${document.fullscreenEnabled?btn('full','Full Screen'):''}${btn('how','How To Play')}${btn('title','Title Screen')}${btn('wipe','Start Over')}</div>`)},
 versus(){const v=vs;open('versus','VERSUS',`<p class="note">Pass the phone or mouse around. Everybody gets the same gear and the same water, three casts each. Your own cash and gear stay put.</p>
  <label>Players</label><div class="tabs">${[2,3,4].map(n=>`<button data-do="vp:${n}" aria-pressed="${v.n==n}">${n} Players</button>`).join('')}</div>
  <label>Game</label><div class="tabs"><button data-do="vm:king" aria-pressed="${v.mode=='king'}">King: most cash wins</button><button data-do="vm:team" aria-pressed="${v.mode=='team'}">Team: beat the goal together</button></div>
  <label>Water</label><div class="tabs">${AREAS.map(a=>`<button data-do="va:${a.id}" aria-pressed="${v.area==a.id}">${a.name}</button>`).join('')}</div><div class="go"><button data-do="vgo" class="big">START</button></div>`)}
};
let vs={n:2,mode:'king',area:'pond'};
function openShop(n){Snd.start();Snd.play('click');PAGES[n=='camp'?'campb':n]()}
const goal=()=>AREAS.find(a=>a.id==vs.area).base*vs.n*3*45;
function vTurn(){const p=vs.turn%vs.n;open('vturn',`PLAYER ${p+1}, YOU'RE UP`,`<p class="note">Cast ${Math.floor(vs.turn/vs.n)+1} of 3</p>${scores()}<div class="go"><button data-do="vcast" class="big">CAST IT</button></div><div class="go"><button data-do="quit">Quit</button></div>`,false)}
const scores=()=>`<div class="stat">${vs.score.map((s,i)=>`<div>Player ${i+1}<b>${money(s)}</b></div>`).join('')}</div>`+(vs.mode=='team'?`<p class="note">Together: ${money(vs.score.reduce((a,b)=>a+b,0))} of ${money(goal())}</p>`:'');
function showResults(){$('#pause').hidden=true;const g=G;
 setTimeout(()=>{if(G!==g)return;
 if(g.vs){vs.score[vs.turn%vs.n]+=g.money;vs.turn++;
  if(vs.turn<vs.n*3){vTurn();return}
  const top=Math.max(...vs.score),sum=vs.score.reduce((a,b)=>a+b,0),win=vs.score.map((s,i)=>s==top?i+1:0).filter(Boolean);
  open('vend',vs.mode=='team'?(sum>=goal()?'YOU MADE THE GOAL!':'SO CLOSE!'):win.length>1?"IT'S A TIE!":`PLAYER ${win[0]} IS THE CHAMPION!`,scores()+`<div class="go"><button data-do="vgo" class="big">AGAIN</button><button data-do="quit">Town</button></div>`,home);Snd.play('yee');return}
 const beat=BOSSES.every(b=>S.book[b.id])&&!S.won;brag();
 const groups={};g.caught.forEach(c=>{if(c.s)groups[c.s.name]=(groups[c.s.name]||0)+1});
 open('res',g.caught.length?'NICE HAUL!':'NOT EVEN A NIBBLE',`<div class="sum">${money(g.money)}</div><div class="stat"><div>Depth<b>${Math.round(g.maxd)} ft</b></div><div>Hooked<b>${g.caught.length}</b></div><div>Cut<b>${g.chops}</b></div><div>Best combo<b>${g.best}x</b></div></div>
  ${g.loot.length?`<p class="note">Found: ${g.loot.map(t=>esc(t.name)).join(', ')}</p>`:''}${g.newFish.length?`<div class="fishes">${g.newFish.slice(0,8).map(s=>`<div><canvas data-f="${SPECIES.indexOf(s)}" width="240" height="140"></canvas><b>NEW! ${esc(s.name)}</b></div>`).join('')}</div>`:''}
  ${g.lim>=g.area.depth?(()=>{const n=AREAS[AREAS.indexOf(g.area)+1];return n&&!S.areas.includes(n.id)?`<p class="note">You hit bottom here. Next spot: ${n.name}, ${money(n.cost)}.</p>`:''})():UPG[0]&&S.up.line<16?`<p class="note">Gotta get deeper for the big ones. More line costs ${money(upCost(UPG[0]))}.</p>`:''}
  <div class="go"><button data-do="again" class="big">CAST AGAIN</button></div><div class="go"><button data-do="rshop">Bait Shop</button><button data-do="quit">Town</button></div>`,home);
 swim();
 if(beat){S.won=true;save();open('won','FILLET LEGEND',`<div class="sum">YOU DID IT!</div><p class="note">Old Red, Big Mama Manta and Sal the Giant Octopus, all filleted by ${who('Bubba')} and one drill. The town is naming a sandwich after you.</p><div class="stat"><div>Casts<b>${S.casts}</b></div><div>Caught<b>${S.chops}</b></div><div>Species<b>${bookCount(S)}</b></div><div>Earned<b>${money(S.earned)}</b></div></div><p class="note">The water's still open. There's ${SPECIES.length-bookCount(S)} fish you haven't met.</p><div class="go"><button data-do="quit" class="big">HOORAY!</button></div>`,home);Snd.play('yee')}
 },900)}
function act(k,v,b){
 if(k=='up'){const u=UPG.find(u=>u.id==v);if(S.up[v]<u.max&&pay(upCost(u)))S.up[v]++;PAGES.shop()}
 else if(k=='can'){if(S.cans<CANS&&pay(canCost()))S.cans++;PAGES.shop()}
 else if(k=='camp'){const c=CAMP.find(c=>c.id==v),l=S.camp[v]||0;if(l<CAMP_MAX&&pay(campCost(c,l))){S.camp[v]=l+1;campMood=T+2}PAGES.campb()}
 else if(k=='boat'){const q=BOATS.find(b=>b.id==v);if(S.boats.includes(v)||pay(q.cost)){if(!S.boats.includes(v))S.boats.push(v);S.boat=v}PAGES.boats()}
 else if(k=='area'){const a=AREAS.find(a=>a.id==v);if(S.areas.includes(v)||!needBoat(a)&&pay(a.cost)){if(!S.areas.includes(v))S.areas.push(v);S.area=v}PAGES.map()}
 else if(k=='wear'){const it=WEAR[wearTab].items[v],key=wearTab+v;if(!it[2]||S.wear.includes(key)||pay(it[2])){if(it[2]&&!S.wear.includes(key))S.wear.push(key);const L=S.look,old=L.body;L[wearTab]=+v;if(L.body!=old){const d=[[0,0],[2,1]];if(L.style==d[old][0])L.style=d[L.body][0];if(L.beard==d[old][1])L.beard=d[L.body][1]}}PAGES.wear()}
 else if(k=='tab'){wearTab=v;PAGES.wear()}else if(k=='bk'){bookTab=+v;PAGES.book()}
 else if(k=='vp'){vs.n=+v;PAGES.versus()}else if(k=='vm'){vs.mode=v;PAGES.versus()}else if(k=='va'){vs.area=v;PAGES.versus()}
 else if(k=='vgo'){vs.turn=0;vs.score=Array(vs.n).fill(0);vs.seeds=[1,2,3].map(()=>Math.random()*1e9|0);$('#title').hidden=$('#camp').hidden=true;G=null;vTurn()}
 else if(k=='vcast')startTrip({area:vs.area,seed:vs.seeds[Math.floor(vs.turn/vs.n)]});
 else if(k=='again')startTrip();else if(k=='steer'){S.set.asked=true;S.set.tilt=v=='1';shut();if(S.set.tilt)askTilt();play()}else if(k=='resume')setPause(false);else if(k=='quit')home();
 else if(k=='rshop'){home();PAGES.shop()}else if(k=='how')PAGES.how();
 else if(k=='title'){shut();$('#camp').hidden=true;$('#title').hidden=false}
 else if(k=='full')document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});
 else if(k=='wipe'){open('wipe','START OVER?',`<p class="note">This throws out all your cash, boats, fish and town. It can't be undone.</p><div class="go"><button data-do="wipeyes">Yes, throw it out</button><button data-do="nowipe" class="big">KEEP IT</button></div>`)}
 else if(k=='nowipe')shut();else if(k=='wipeyes'){const st=S.set;S=NEW();S.set=st;save();home()}
 save();if(['up','camp','boat','area','wear'].includes(k))brag()}
document.addEventListener('click',e=>{if(S.set.tilt&&!tiltSeen&&coarse)askTilt();const b=e.target.closest('button');if(!b)return;Snd.start();Snd.play('click');
 if(b.dataset.open)PAGES[b.dataset.open]();
 else if(b.dataset.do){const[k,v]=b.dataset.do.split(':'),top=mb.scrollTop,was=modal;act(k,v,b);if(modal==was&&['up','can','camp','boat','area','wear'].includes(k)){mb.scrollTop=top;const n=mb.querySelector(`[data-do="${b.dataset.do}"]`);if(n)n.focus({preventScroll:true})}}});
$('#x').onclick=shut;const play=()=>{if(S.casts)home();else startTrip()};
$('#play').onclick=()=>{if(coarse&&window.DeviceOrientationEvent&&!S.set.asked)open('steer','HOW DO YOU WANT TO STEER?',`<p class="note">You can switch any time in Settings.</p><div class="go"><button data-do="steer:1" class="big">TILT THE PHONE</button><button data-do="steer:0" class="big">USE MY FINGER</button></div>`);else play()};$('#fish').onclick=()=>startTrip();$('#pause').onclick=()=>setPause(true);
$('#modal').addEventListener('pointerdown',e=>{if(e.target.id=='modal'&&!['res','won','vend'].includes(modal))shut()});
addEventListener('keydown',e=>{if(e.key=='Escape'&&modal&&modal!='pause')shut()});
mb.addEventListener('input',e=>{const k=e.target.dataset.set;if(!k)return;S.set[k]=e.target.type=='checkbox'?e.target.checked:+e.target.value;
 if(k=='tilt'&&S.set.tilt)askTilt();
 Snd.vol();save()});
cash();requestAnimationFrame(loop);
