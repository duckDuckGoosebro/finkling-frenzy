// All sound is made on the spot. The five tunes were written for this game: a lead, an echo, a bass and a little drum.
const TUNES={ // speed, bass roots (one per bar), lead (one per half beat, notes above A3, . = rest)
 title:[132,[0,-4,3,-2,0,-4,5,7],'12 . 7 10 12 . 15 . 14 12 . 10 7 . . . 12 . 8 12 15 . 19 . 17 15 14 . 10 . . .'],
 town:[104,[3,8,5,10,3,0,5,10],'19 . 15 . 12 15 . 17 . 15 12 . 8 . 12 . 14 . 17 . 20 . 19 17 . 14 . 12 10 . . .'],
 deep:[84,[0,0,-4,-4,-7,-7,-2,-2],'0 . . 7 . . 12 . . 10 . . 7 . . . 3 . . 8 . . 15 . . 12 . . 7 . . .'],
 catch:[152,[0,0,5,5,-4,-4,-2,7],'12 12 . 15 . 12 17 . 15 . 12 10 . 12 . . 17 17 . 20 . 17 22 . 20 . 17 15 . 17 . .'],
 boss:[164,[0,1,0,-2,0,1,3,-1],'0 . 0 13 . 12 . 7 0 . 0 10 . 8 7 . 0 . 0 13 . 15 . 12 18 . 17 . 15 . 11 .']};
for(const k in TUNES)TUNES[k][2]=TUNES[k][2].split(' ');
const Snd={ctx:null,mus:null,fx:null,lp:null,cur:null,step:0,next:0,mood:'camp',
 start(){if(this.ctx){if(this.ctx.state=='suspended')this.ctx.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const x=this.ctx=new A();
  this.lp=x.createBiquadFilter();this.lp.type='lowpass';this.lp.frequency.value=7000;this.mus=x.createGain();this.fx=x.createGain();this.mus.connect(this.lp);this.lp.connect(x.destination);this.fx.connect(x.destination);
  this.noise=x.createBuffer(1,x.sampleRate,x.sampleRate);const d=this.noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.vol();this.next=x.currentTime+.1;setInterval(()=>this.tick(),60)},
 want(){if(!G)return document.getElementById('title').hidden?'town':'title';if(G.phase=='fling')return G.caught.some(c=>c.s&&c.s.boss)?'boss':'catch';return G.phase=='done'?'town':'deep'},
 tick(){const x=this.ctx;if(x.state!='running'||document.hidden||!S.set.music){this.next=x.currentTime+.1;return}const w=this.want();if(w!=this.cur){this.cur=w;this.step=0;this.next=Math.max(this.next,x.currentTime+.05)}
  const[bpm,bass,lead]=TUNES[w],dt=30/bpm,hz=n=>220*Math.pow(2,n/12);
  while(this.next<x.currentTime+.25){const s=this.step,b=s%8,r=bass[(s>>3)%8],t=this.next,l=lead[s%32],soft=w=='deep';
   if(l!='.'&&(s>>5)%4!=3){const n=+l;this.note(hz(n),t,dt*1.7,.16,soft?'triangle':'square');this.note(hz(n),t+dt*1.5,dt*1.2,.05,'square')}
   if((s>>5)%4==3&&b%2==0)this.note(hz(r+[12,15,19,24][b/2]+(r==3||r==8||r==10||r==5?b==2?1:0:0)),t,dt,.11,'square');
   if(b%(soft?4:2)==0)this.note(hz(r-24+(b==6?7:b==4?12:0)),t,dt*1.5,.34,'triangle');
   if(!soft){if(b%4==2)this.hiss(t,.07,.22,2400,0,this.mus);if(b%2)this.hiss(t,.03,.08,7000,0,this.mus)}
   this.next+=dt;this.step++}},
 note(f,at,len,g,type){const x=this.ctx,o=x.createOscillator(),v=x.createGain();o.type=type;o.frequency.value=f;v.gain.setValueAtTime(g,at);v.gain.exponentialRampToValueAtTime(.001,at+len);o.connect(v);v.connect(this.mus);o.start(at);o.stop(at+len+.02)},
 vol(){if(this.ctx){this.mus.gain.value=S.set.music*.5;this.fx.gain.value=S.set.sound*.45}},
 under(on){if(this.ctx)this.lp.frequency.setTargetAtTime(on?900:7000,this.ctx.currentTime,.25)},
 hiss(at,len,g,f,to,out){const x=this.ctx,s=x.createBufferSource(),v=x.createGain(),q=x.createBiquadFilter();s.buffer=this.noise;q.type='bandpass';q.frequency.setValueAtTime(f,at);if(to)q.frequency.exponentialRampToValueAtTime(to,at+len);v.gain.setValueAtTime(g,at);v.gain.exponentialRampToValueAtTime(.001,at+len);s.connect(q);q.connect(v);v.connect(out||this.fx);s.start(at,Math.random()*.4,len+.05)},
 tone(f,to,len,g=.3,type='square',d=0){const x=this.ctx,o=x.createOscillator(),v=x.createGain(),at=x.currentTime+d;o.type=type;o.frequency.setValueAtTime(f,at);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),at+len);v.gain.setValueAtTime(g,at);v.gain.exponentialRampToValueAtTime(.001,at+len);o.connect(v);v.connect(this.fx);o.start(at);o.stop(at+len+.02)},
 play(k,n=0){if(!this.ctx||this.ctx.state!='running')return;const t=this.ctx.currentTime,jg=(...m)=>m.forEach((q,i)=>this.tone(523*Math.pow(2,q/12),523*Math.pow(2,q/12),.13,.2,'square',i*.085));
  ({click:()=>this.tone(700,980,.05,.2),splash:()=>this.hiss(t,.6,1.2,1400,300),cast:()=>{this.tone(240,900,.28,.25);this.hiss(t,.3,.5,500,3000)},hook:()=>this.tone(400+n*24,800+n*28,.1,.22),bite:()=>{this.tone(200,60,.3,.5,'sawtooth');this.hiss(t,.12,.9,2200)},
   bump:()=>this.tone(170,70,.16,.5),swipe:()=>this.hiss(t,.12,.4,3000,900),chop:()=>{this.tone(300+n*60,900+n*80,.09,.25,'sine');this.tone(1240+n*80,1500+n*80,.1,.14,'square',.07)},fry:()=>this.tone(900,700,.05,.12,'triangle'),
   boom:()=>{this.hiss(t,1.1,2.2,260,60);this.tone(110,28,.8,.9,'sine')},cash:()=>jg(4,9,16),combo:()=>jg(0,4,7,12+n%5),yee:()=>jg(0,3,7,12,10,15,19),miss:()=>this.tone(300,120,.3,.22),chest:()=>jg(5,9,12,17),
   bird:()=>{this.tone(700,300,.2,.3,'sawtooth');this.tone(650,280,.2,.25,'sawtooth',.2)},thunder:()=>this.hiss(t,1.4,1.4,180,50)}[k]||(()=>{}))()},
 say(line){if(S.set.voice&&window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(line);u.rate=.95;u.pitch=.7;u.volume=S.set.sound;speechSynthesis.speak(u)}}};
