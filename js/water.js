// The HD world: sky, clouds, mountains, water, rock and light, worked out per screen pixel on the graphics chip.
// Nothing is a stored picture, so it is as sharp as the screen it runs on.
const FRAG=`precision highp float;
uniform vec2 V,R,sun;uniform float Y,D,T,M,LX,RX,nt,acc,sd,LO;uniform vec3 s0,s1,w0,w1,bk,ac;
const float S=46.;
float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(17.1,9.2);a*=.5;}return s;}
float fb3(vec2 p){float a=.55,s=0.;for(int i=0;i<3;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(7.1,3.2);a*=.5;}return s;}
float ca(vec2 p,float t){vec2 q=mod(p,6.2831853)-250.,i=q;float c=1.;for(int k=0;k<4;k++){float v=t*(1.-3.5/float(k+1));
 i=q+vec2(cos(v-i.x)+sin(v+i.y),sin(v-i.y)+cos(v+i.x));c+=1./length(vec2(q.x/(sin(i.x+v)/.005),q.y/(cos(i.y+v)/.005)));}
 c=1.17-pow(c/4.,1.4);return min(1.5,pow(abs(c),8.));}
vec3 lift(vec3 c,float k){return mix(vec3(dot(c,vec3(.3,.59,.11))),c,k);}
float ridge(float x,float l){return 52.+l*34.+(150.-l*34.)*(fb3(vec2(x*(.0021+l*.0011)+sd*7.3+l*31.,l*3.))-.36)*1.9;}
vec3 sky(float x,float h,float full){
 vec3 c=mix(s1,s0,pow(clamp(h/820.,0.,1.),.62));vec3 sc=nt>.5?vec3(.75,.82,1.):mix(vec3(1.,.93,.72),s1,.25);
 float ds=length(vec2(x-sun.x,h-sun.y));c+=sc*(.5*exp(-ds/95.)+.2*exp(-ds/360.))*(nt>.5?.6:1.);
 vec3 disc=nt>.5?vec3(.97,.97,.9)-.12*ss(.5,.62,fb3(vec2(x,h)*.05)):vec3(1.,.985,.9);c=mix(c,disc,ss(47.,44.,ds));
 if(nt>.5){vec2 g=vec2(x,h)/9.,f=floor(g);float r=h1(f);c+=step(.965,r)*(.45+.55*sin(T*1.7+r*900.))*ss(.22,.0,length(fract(g)-vec2(.3+.4*h1(f+3.),.3+.4*h1(f+7.))))*(.6+r);
  c+=vec3(.14,.12,.26)*pow(fb3(vec2(x*.003+h*.004,h*.005-x*.002)),2.)*1.3;}
 if(full>.5){vec2 q=vec2(x*.0030+T*.008+sd,h*.0066);float d=fb(q),l=fb(q+vec2(clamp((sun.x-x)/160.,-1.,1.)*.05,.085));
  float hi=ss(30.,230.,h),m=ss(.47,.66,d+.05*hi)*hi;float lt=clamp((d-l)*4.2+.62,0.,1.);
  vec3 cl=nt>.5?mix(vec3(.10,.11,.27),vec3(.42,.46,.74),lt):mix(mix(s0,s1,.45)*.86,mix(vec3(1.),s1,.18),lt);cl+=sc*exp(-ds/170.)*.35;c=mix(c,cl,m*.94);}
 for(int i=0;i<3;i++){float l=float(i),y=ridge(x,2.-l);if(h<y){float e=y-h;vec2 p=vec2(x,h);
   float tx=fb(p*vec2(.028,.02)*(1.+l*.4)+l*9.),sl=clamp((ridge(x+5.,2.-l)-y)*.12*clamp((x-sun.x)/90.,-1.,1.)+.5,0.,1.);
   vec3 g=nt>.5?vec3(.13,.16,.32):mix(vec3(.20,.42,.30),bk*.8,acc>.9?.95:.15);g*=.62+.7*tx+.35*sl;
   if(l<.5&&acc<.9&&nt<.5)g=mix(g,vec3(.95,.97,1.),ss(6.,-14.,e-34.*tx-6.)*ss(120.,190.,h));
   float hz=.74-l*.25;g=mix(g,mix(s1,s0,.22),hz);g+=sc*.18*ss(5.,0.,e)*(1.-nt);c=mix(c,g,ss(0.,1.4,e));}}
 return c;}
void main(){vec2 u=gl_FragCoord.xy/R;vec2 p=vec2(u.x*V.x,(1.-u.y)*V.y);vec3 c;
 if(M>.5){ // looking straight down at a pond
  float k=ss(V.y*.62,V.y,p.y);vec2 q=p+4.*vec2(sin(p.y*.03+T),cos(p.x*.026+T*.8));c=mix(w0*1.12+.03,mix(w0,w1,.6),k*.85+.25*fb3(p*.008));
  c+=vec3(.75,1.,.95)*(ca(q*.030,T*.55)*.34+ca(q*.017+2.,T*.4)*.2);float g=n(q*vec2(.05,.16)+vec2(T*.6,T*.2));c+=vec3(1.)*pow(g,14.)*1.6;c=lift(c,1.08);
 }else{
 float w=sin(p.x*.019+T*1.5)*3.2+sin(p.x*.047-T*2.1)*1.6+sin(p.x*.11+T*2.9)*.6,y=p.y-Y,yy=y-w;
 if(y<-S)c=sky(p.x,-S-y,1.);
 else if(yy<0.){ // surface seen side-on
  float k=clamp((y+S)/S,0.,1.),z=1./(k+.07);
  float r1=n(vec2(p.x*.011*z+T*.5,z*7.-T*1.5)),r2=n(vec2(p.x*.032*z-T*.7,z*16.+T*2.2));float r=(r1*.65+r2*.35)-.5;
  vec3 rf=sky(p.x+r*46.,k*330.+r*120.+4.,0.);c=mix(rf,mix(w0,w1,.25),.24+.42*k);c*=.90+.42*r;
  float sp=n(vec2(p.x*.06*z,z*26.-T*3.4))*n(vec2(p.x*.09*z+7.,z*19.+T*2.6));c+=(nt>.5?vec3(.8,.88,1.):vec3(1.,.96,.82))*pow(sp,3.2)*7.*(.22+exp(-abs(p.x-sun.x+r*40.)/105.));
  c=mix(c,vec3(1.),.35*ss(3.5,0.,-yy)); }
 else{ float d=yy/D,W=p.y-Y; // under it
  float lit=exp(-d*2.6),near=exp(-yy/620.);c=mix(w1,w0,clamp(lit*1.04-.03,0.,1.));
  float up=clamp(1.-p.y/V.y,0.,1.);c*=.86+.34*up;
  // far rock shapes sliding slower than the hook
  for(int i=0;i<2;i++){float l=float(i);float yp=p.y-Y*(.35+.28*l);float m=ss(.50,.60-.03*l,fb(vec2(p.x*(.0052-.0012*l)+l*13.+sd,yp*.0042+l*5.))+.12*abs(p.x/V.x-.5));c=mix(c,mix(c*.62,w1,.2),m*(.34+.2*l));}
  // light: moving net, then slanted shafts
  vec2 cp=vec2(p.x+sin(W*.013+T*.6)*9.,W*.72);float net=ca(cp*.0185,T*.62)*.62+ca(cp*.031+3.,T*.8)*.38;
  vec3 lc=mix(vec3(1.,1.,.9),w0+.35,.35);c+=lc*net*(.30*near+.10*lit)*(nt>.5?.55:1.);
  float sx=p.x+W*.34-sun.x*.2;float sh=n(vec2(sx*.012+T*.05,T*.13))*.65+n(vec2(sx*.041-T*.07,T*.2+4.))*.35;
  c+=lc*pow(ss(.42,.95,sh),1.4)*(.62*exp(-yy/780.))*(nt>.5?.5:1.);
  // walls
  float e=min(p.x-LX,RX-p.x),sg=p.x<V.x*.5?0.:50.;vec2 wp=vec2(p.x+sg,W);
  float j=(fb(vec2(W*.011+sg,sg))-.5)*64.+(n(vec2(W*.06,sg))-.5)*9.;float in_=-(e+j-10.);
  if(in_>-26.){float f=fb(wp*.017),g=fb(wp*.017+vec2(p.x<V.x*.5?.07:-.07,-.10));float lt=clamp(.52+(f-g)*4.6,.08,1.5);
   float st=.86+.22*sin(W*.055+f*9.);vec3 rk=bk*lt*st*(1.1-.25*n(wp*.12));
   float moss=ss(.45,.75,fb3(wp*.03+9.))*exp(-d*3.5);rk=mix(rk,vec3(.24,.50,.22)*(lt+.25),moss*.75);
   rk+=lc*net*.34*(near+.25*lit);rk=mix(rk*mix(vec3(1.),w0*1.6,.55),w1,clamp(d*.85,0.,.74));
   float cr=ss(.055,.0,abs(fb3(wp*.011+4.)-.5))*acc;rk+=ac*cr*(.65+.35*sin(T*1.6+W*.01))*1.15;
   rk*=.55+.45*ss(0.,16.,in_);rk+=lc*.16*ss(5.,0.,abs(in_-2.))*(near+.3);
   c*=1.-.42*ss(-26.,0.,in_);c=mix(c,rk,ss(-.6,.8,in_));}
  c+=ac*acc*.10*ss(.45,.9,fb3(vec2(p.x*.006,W*.006-T*.05)))*ss(.0,.5,d);
  // bed of the lake
  float fl=W-(D+86.+34.*(fb3(vec2(p.x*.008,3.))-.5));if(fl>0.){float r=sin(fl*.25/(1.+fl*.008)+n(vec2(p.x*.02,fl*.03))*7.);vec3 sa=bk*(1.02+.14*r+.3*(n(p*vec2(.2,.35))-.5));sa+=lc*net*.3;
   sa=mix(sa,w1,.42+clamp(fl*.002,0.,.4));c=mix(c,sa+ac*acc*.12,ss(0.,3.,fl));}
  c=mix(c,vec3(.93,1.,1.),.85*ss(3.6,0.,yy)+.22*ss(26.,0.,yy)); }
 }
 c*=1.-.16*pow(length((u-.5)*vec2(.9,1.)),2.);c=lift(c,1.1);gl_FragColor=vec4(c+(h1(gl_FragCoord.xy+T)-.5)/255.,1.);}`;
const GL={ok:false,q:1,u:{},
 init(){const c=this.c=document.getElementById('world'),g=this.g=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!g)return;
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(o));return o};
  try{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(p,sh(g.FRAGMENT_SHADER,FRAG));g.linkProgram(p);g.useProgram(p);
   g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const a=g.getAttribLocation(p,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
   for(const k of['V','R','sun','Y','D','T','M','LX','RX','nt','acc','sd','s0','s1','w0','w1','bk','ac'])this.u[k]=g.getUniformLocation(p,k);this.ok=true}catch(e){console.error(e)}
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.ok=false});c.addEventListener('webglcontextrestored',()=>{this.init();this.size()})},
 size(){if(!this.c)return;const d=Math.min(devicePixelRatio||1,3)*this.q;this.c.width=innerWidth*d;this.c.height=innerHeight*d},
 rgb:h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255),
 // o: w,h size in game units, y waterline, a area, town, pw,ph pixels
 draw(o){if(!this.ok)return false;const g=this.g,u=this.u,a=o.a,pw=o.pw||this.c.width,ph=o.ph||this.c.height;g.viewport(0,0,pw,ph);
  g.uniform2f(u.V,o.w,o.h);g.uniform2f(u.R,pw,ph);g.uniform2f(u.sun,o.w*.76,o.h>500?Math.min(430,o.h*.48):150);g.uniform1f(u.Y,o.y);g.uniform1f(u.D,a.depth*18);g.uniform1f(u.T,o.t%2000);g.uniform1f(u.M,o.town?1:0);
  g.uniform1f(u.LX,o.lx);g.uniform1f(u.RX,o.rx);g.uniform1f(u.nt,a.scene=='night'?1:0);g.uniform1f(u.acc,a.ac[1]);g.uniform1f(u.sd,a.depth%7);
  for(const[k,v]of[['s0',a.sky[0]],['s1',a.sky[1]],['w0',a.water[0]],['w1',a.water[1]],['bk',a.bank],['ac',a.ac[0]]])g.uniform3fv(u[k],this.rgb(v));
  g.drawArrays(g.TRIANGLES,0,3);return true},
 // small still for a menu card
 card(c,a,W,H){const w=Math.min(this.c.width,W),h=Math.min(this.c.height,H);if(this.draw({w:300,h:300*H/W,y:300*H/W*.62,a,t:7,lx:4,rx:296,pw:w,ph:h}))c.drawImage(this.c,0,this.c.height-h,w,h,0,0,W,H);else{c.fillStyle=a.water[0];c.fillRect(0,0,W,H)}}};
GL.init();
