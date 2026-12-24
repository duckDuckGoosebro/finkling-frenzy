// All the words and numbers. Finkling line: name:kind of body:size (sets worth and toughness):rod level needed:glows
const FINK = {
pond: `Mudnip:f:58:0:0
Plopper:t:56:0:0
Gumgill:f:52:0:0
Snailio:s:44:0:0
Dribblet:g:60:0:0
Bobbin:p:56:0:0
Pinchy Pete:c:66:0:0
Wrigglet:e:64:0:0
Croakette:t:66:0:0
Tuckabout:u:46:0:0
Fizzfin:f:66:0:0
Skitterling:b:92:0:0
Newtwick:n:74:0:0
Bloop:j:80:0:0
Duckweedle:g:84:0:0
Minnowmite:f:104:0:0
Tadpal:t:70:0:0
Clawdette:c:88:0:0
Whiskerby:f:102:0:0
Slurpentine:e:98:1:0
Mossback:u:88:0:0
Glubber:g:108:1:0
Perchance:f:108:0:0
Bullcroak:t:122:0:0
Barbelle:f:132:0:0
Grand Mudnip:f:178:2:0`,
lake: `Driftlet:f:78:0:0
Stormgill:f:66:0:0
Spikelet:f:64:0:0
Hailfin:f:64:0:0
Drizzler:j:50:0:0
Thundertoad:t:100:0:0
Paddlepup:n:90:0:0
Rillray:r:60:0:0
Chillworm:e:88:0:0
Boulderby:x:106:0:0
Squallop:s:128:0:0
Craydle:m:112:0:0
Loonling:g:116:0:0
Gustgill:f:110:0:0
Zapsnail:s:92:0:0
Coldsnapper:u:84:0:0
Nimbusk:p:118:0:0
Sleetle:b:118:0:0
Trouticorn:f:124:0:0
Brookbiter:k:140:2:0
Wakeling:w:138:0:0
Raincrab:c:116:2:0
Icicod:f:126:0:0
Torrentoad:t:136:0:0
Flashfin:f:164:2:0
Lord Thunderpike:k:214:3:0`,
glades: `Bogsworth:t:88:0:0
Muckrake:c:78:0:0
Leechling:e:70:0:0
Gnatterbug:b:86:0:0
Fernback:u:84:0:0
Slimothy:g:112:0:0
Peatpup:n:70:0:0
Swampus:o:112:0:0
Toadstooge:t:82:0:0
Reedle:h:96:0:0
Sinkskink:l:124:2:0
Gatorling:l:94:0:0
Mirefly:b:118:0:0
Sogsnail:s:110:2:0
Croakodile:l:54:0:0
Mosquash:b:112:0:0
Stinkfin:f:104:0:0
Bubblegrub:e:124:0:0
Vinewhisk:f:128:2:0
Cattailer:e:108:0:0
Murkray:r:172:3:0
Mangrover:c:166:3:0
Snaggletooth:l:184:3:0
Fangfrond:f:192:3:0
Venomewt:n:200:3:0
Ol' Gnarljaw:l:260:4:0`,
gulf: `Sandybun:c:58:0:0
Pierling:f:84:0:0
Sunfizz:a:92:0:0
Taffytail:f:78:0:0
Umbrelly:j:96:0:0
Surfclam:s:78:0:0
Kitefin:r:112:0:0
Popcorn Crab:c:84:0:0
Saltine:f:86:0:0
Lollyfish:f:92:0:0
Anchorvy:f:104:0:0
Boardwhelk:s:124:0:0
Splashmoth:b:106:0:0
Ticklish:o:118:2:0
Coconaut:u:74:0:0
Harborhog:p:88:0:0
Wavelet:g:142:0:0
Tidepony:h:142:0:0
Ferris Eel:e:140:3:0
Shrimpresario:m:134:3:0
Sharkling:k:176:3:0
Stingaling:r:164:3:0
Corndogfish:k:98:0:0
Barnacle Bill:x:198:4:0
Jawbreaker:k:206:4:0
Queen Carousela:w:270:4:0`,
cove: `Twinkletail:f:62:0:1
Moonpie:j:54:0:0
Snoozle:g:82:0:0
Nightcap:o:78:0:1
Lullabee:b:76:0:0
Starlet:a:72:0:0
Dozefin:f:104:0:0
Pillowfish:p:120:0:0
Lampmoth:b:126:0:0
Hushark:k:118:0:0
Dreameel:e:122:0:0
Lanternip:f:88:0:0
Yawnfish:f:88:0:0
Slumbercrab:c:136:3:1
Cometta:a:110:0:0
Murmuray:r:132:0:0
Nocturtle:u:126:0:0
Dusktopus:o:98:3:0
Velveteel:e:132:0:1
Silversnail:s:86:0:1
Moonicorn:f:104:0:1
Whisperay:r:168:4:0
Duskhorse:h:150:4:0
Eclipsea:j:190:4:0
Shademander:n:220:4:0
Empress Nox:r:262:5:1`,
park: `Sludgeon:f:86:0:0
Tincanny:v:72:0:1
Drumlin:v:110:0:0
Rustlobster:m:104:0:0
Oozle:g:96:0:0
Battereel:e:102:0:0
Wheelk:s:132:0:0
Smogfish:p:120:0:0
Boltoad:t:140:4:1
Fumegill:f:98:0:0
Gunkrab:c:92:0:0
Spillray:r:108:0:0
Trashark:k:96:0:1
Glowtopus:o:128:0:0
Sparkplug:v:146:0:0
Crudlet:g:130:0:0
Pipeworm:e:112:0:1
Scrapshell:u:136:0:0
Toxinewt:n:178:4:0
Petrolly:j:140:4:0
Corroderm:p:182:5:0
Mutagill:f:146:0:0
Gasketbug:b:226:5:1
Wastrel:l:220:5:0
Radiollusk:s:204:5:0
The Big Spill:g:290:5:0`,
spring: `Quartzling:x:50:0:0
Echofin:f:58:0:1
Prismite:x:72:0:0
Blindshrimp:m:98:0:0
Glassfish:f:112:0:0
Stalagmoth:b:80:0:1
Geodile:l:122:0:0
Cavernewt:n:150:0:0
Opaleel:e:148:0:0
Gemsnail:s:120:0:1
Crystopus:o:140:0:1
Hollowray:r:104:0:0
Drippet:g:74:0:1
Fossilfin:f:176:5:0
Shardcrab:c:104:0:0
Lumijelly:j:124:0:1
Trilobyte:b:118:0:1
Ammonight:s:154:5:0
Sapphorse:h:202:5:0
Pebblepuff:p:158:0:1
Abysseal:w:190:5:0
Facetortle:u:190:6:0
Onyxshark:k:200:5:1
Relichthys:f:246:6:0
Diamondback:u:250:6:0
The Glass King:e:290:6:1`,
hole: `Cinderfin:f:66:0:1
Ashling:g:90:0:1
Magmoth:b:86:0:0
Sootoad:t:122:0:1
Charcrab:c:156:0:0
Kindleel:e:150:0:0
Smolderay:r:150:0:1
Flaresnail:s:150:0:0
Pyrepuff:p:140:0:0
Lavalamprey:e:124:0:0
Scorchin:x:184:5:0
Blazopus:o:162:0:0
Brimstoad:t:176:0:1
Embermander:n:160:0:0
Torchsquid:o:130:0:1
Obsidillo:u:196:5:1
Furnacle:x:230:6:0
Volcanewt:n:190:0:1
Blisterfish:f:222:6:0
Meltjelly:j:226:6:0
Infernarwhal:w:216:6:1
Scaldera:k:130:0:0
Magmaw:l:270:6:0
Kilnfin:f:280:6:0
Dreadnaut:w:280:6:0
Cataclysmo:k:310:6:0`,
};
// The three legends that finish the story. Depth in feet.
const BOSSES = [
 {id:'boss0',name:'Old Emberjaw',sp:'boss0',L:380,hp:12,v:15000,depth:700,lb:640,line:"It's on FIRE! Underwater!"},
 {id:'boss1',name:'Mother Moonray',sp:'boss1',L:400,hp:16,v:30000,depth:1050,lb:910,line:"The moon just swam past me!"},
 {id:'boss2',name:'The Drowned King',sp:'boss2',L:430,hp:22,v:60000,depth:1400,lb:1480,line:"Lord have mercy, he's wearin' a CROWN!"}
];
// Never caught on a hook: peeks out on the shore and gets spotted.
const GLIM_AREAS=['glades','cove','hole'];
// sky top/bottom, water top/bottom, rock, accent glow and how much of it
const AREAS = [
 {id:'pond',name:'Puddlewick Pond',depth:150,cost:0,base:4,sky:['#2f86e0','#d8f0ff'],water:['#3fb6c8','#0c4a6a'],bank:'#8a6a48',ac:['#ffe890',0],scene:'farm',blurb:'Right behind the house. Everybody starts here.',gust:null},
 {id:'lake',name:'Thunderhead Lake',depth:300,cost:400,base:8,sky:['#2a6fc8','#ffe9c4'],water:['#2f9ac0','#06304e'],bank:'#6a6c74',ac:['#a0e0ff',0],scene:'pines',blurb:'Always about to rain. Watch for gusts.',gust:'STORM GUST!'},
 {id:'glades',name:'Muckmire Marsh',depth:450,cost:2500,base:15,boat:'airboat',sky:['#5a90b0','#ffeeb0'],water:['#5aa878','#0c3a30'],bank:'#5a5236',ac:['#c0ff80',0],scene:'swamp',blurb:'Mud, teeth and mushrooms. You need the Swamp Skimmer.',gust:'MUDSLIDE!'},
 {id:'gulf',name:'Boardwalk Pier',depth:650,cost:10000,base:27,sky:['#1c8cf0','#e4faff'],water:['#30d0d8','#054a88'],bank:'#c8a878',ac:['#ffffff',0],scene:'beach',blurb:'Sharks below, tourists above, gulls stealing in between.',gust:'WHIRLPOOL!',pelican:1},
 {id:'cove',name:'Lullaby Bay',depth:800,cost:50000,base:45,sky:['#070b2c','#4a4a9a'],water:['#2a5ab0','#050a28'],bank:'#3c3a5c',ac:['#70c8ff',.55],scene:'night',blurb:'They only come up at night, and some of them glow.',gust:'DIZZY TIDE!',wobble:1},
 {id:'park',name:'The Sludgeworks',depth:1000,cost:180000,base:72,sky:['#6a7a50','#e8dc98'],water:['#7aa040','#10260c'],bank:'#5a5348',ac:['#b0ff30',.5],scene:'dump',blurb:'The factory closed. The pipes never did.',gust:'SLUDGE SURGE!'},
 {id:'spring',name:'Glasswater Cavern',depth:1250,cost:500000,base:115,sky:['#1a90d8','#e8fff4'],water:['#28d0e0','#02101e'],bank:'#7a90a0',ac:['#50ffe8',.7],scene:'spring',blurb:'Crystals with eyes. Black at the bottom.',gust:'CAVE CURRENT!',dark:.35},
 {id:'hole',name:'Emberdeep',depth:1500,cost:1200000,base:180,boat:'whale',sky:['#2a0a1c','#ff8a3c'],water:['#a83a38','#0c0408'],bank:'#4a2c2a',ac:['#ff6a18',1],scene:'volcano',blurb:'The last legend sleeps here. Bring Big Mabel and a will.',gust:'LAVA TIDE!',dark:.6}
];
const SPECIES = [];
AREAS.forEach((a,ai)=>{ a.fish=FINK[a.id].split('\n').map((l,i)=>{
  const [name,k,L,t,g]=l.split(':'), len=+L, sp=a.id+i;CR.critter(sp,k,a.id,i,i==25?1.75:.72+len/330,i==25?{orn:1,oz:.9}:{});const [,,w,h]=AT[sp], lb=Math.round(Math.pow(len/60,2.6)*(4+(i*7%9))*10)/10;
  const s={id:a.id+i,name,sp,tough:+t,glow:+g,lb:+lb,i,area:ai,q:h/w*.45,len:Math.max(w*3,i==25?180:len>190?130:0),
    hp:i==25?6:len>190?3:len>130?2:1, v:Math.round(a.base*(1+i*.13)*(i==25?6:1)*(len>190?1.6:1))};
  SPECIES.push(s); return s; }); });
BOSSES.forEach((b,i)=>{const [,,w,h]=AT[b.sp];b.len=b.L;b.q=h/w*.42;b.glow=1;b.tough=6;b.area=7;b.i=26+i;b.boss=i+1;SPECIES.push(b)});

const BALLS=['jar0','jar1','jar2','jar3'], RODS=['Broomstick Rod','Bamboo Rod','Fiberglass Rod','Steel Rod','Titanium Rod','Moonbone Rod','Legend Rod'];
const UPG = [
 {id:'line',name:'More Line',max:16,cost:35,g:1.72,ic:'🧵',d:l=>`Dive down to ${lineFt(l)} ft`},
 {id:'cap',name:'Bigger Bag',max:14,cost:30,g:1.85,ic:'🎒',d:l=>`Holds ${capOf(l)} Finklings`},
 {id:'barb',name:'Better Rod',max:6,cost:180,g:3.4,ic:'🎣',d:l=>`${RODS[l]}. `+(l?`Lands tough Finklings up to Lv ${l}`:'Tough Finklings bite you instead')},
 {id:'blade',name:'Better Jars',max:10,cost:60,g:2.3,ic:'jar1',d:l=>`+${l*8}% cash, catch power ${chopOf(l)}`},
 {id:'motor',name:'Faster Reel',max:10,cost:50,g:2.2,ic:'⚙️',d:l=>`Drop and reel speed +${l*14}%`},
 {id:'drill',name:'Drill Lure',max:8,cost:45,g:2.4,ic:'🔩',d:l=>`${fuelOf(l)}L tank, ${(fuelOf(l)/BURN).toFixed(1)} seconds of drilling${l>=8?'. DIAMOND BIT: drilled Finklings pay double':''}`},
 {id:'weight',name:'Bowling Ball',max:8,cost:40,g:2.4,ic:'🎳',d:l=>`Bumps ${l+1} aside per dive, steers +${l*12}%`},
 {id:'bait',name:'Better Bait',max:8,cost:70,g:2.6,ic:'🧀',d:l=>'Using '+['bread crust','cheese puffs','gummy worms','pickle juice','hot wings','a whole pizza','glow jam','moon cheese','the Forbidden Casserole'][l]}
];
const lineFt=l=>Math.min(1500,Math.round(110+l*42+l*l*2.82)), capOf=l=>6+l*3, chopOf=l=>1+Math.floor(l/3), fuelOf=l=>40+l*25, BURN=85, CAN=50, CANS=3; // litres, litres a second, litres in a Jerry Can, most you can carry
const BOATS = [
 {id:'dinghy',name:'The Soggy Biscuit',cost:0,d:'Dad said it floats. Dad was half right.',p:{}},
 {id:'leaf',name:'Lily Pad',cost:120,d:'One big leaf. +10% cash for bravery.',p:{cash:.1}},
 {id:'raft',name:'Picnic Raft',cost:700,d:'Roof, lanterns, room for 4 more Finklings.',p:{cap:4}},
 {id:'airboat',name:'Swamp Skimmer',cost:1100,d:'Opens Muckmire Marsh. +15% speed.',p:{speed:.15}},
 {id:'speed',name:'Hot Sauce Speedboat',cost:8000,d:'Loud and red. +25% speed, +15% cash.',p:{speed:.25,cash:.15}},
 {id:'turtle',name:'Ride Gus the Turtle',cost:30000,d:'He knows the way. Holds 8 more, +20% cash.',p:{cap:8,cash:.2}},
 {id:'whale',name:'Ride Big Mabel',cost:250000,d:'Opens Emberdeep. Holds 10 more, +30% cash, +25% speed.',p:{cap:10,cash:.3,speed:.25}}
];
const CAMP = [
 {id:'shack',name:'Bait Shop',cost:120,ic:'🏪',d:l=>`+${l*12}% cash on every catch`},
 {id:'dojo',name:'Fishing Dojo',cost:150,ic:'🥋',d:l=>`Wider swipe, longer combos (level ${l})`},
 {id:'still',name:'Soda Works',cost:200,ic:'🥤',d:l=>`Mullet Power lasts ${5+l*1.5} seconds`},
 {id:'outhouse',name:'Treasure Hut',cost:80,ic:'🧭',d:l=>`${l*30}% more treasure`},
 {id:'barn',name:'Nursery',cost:180,ic:'🥚',d:l=>`${l*8}% more Finklings in the water`},
 {id:'pit',name:'Diner',cost:100,ic:'🍔',d:l=>`Finklings hang in the air longer (level ${l})`}
];
const CAMP_MAX=3, campCost=(c,l)=>Math.round(c.cost*Math.pow(9,l));
const WEAR = {
 camo:{name:'Outfit',items:[['Woodland Camo','#5d7a34,#3a5222,#8aa050',0],['Barn Red','#d83a34,#982420,#ff7060',60],['Deep Blue','#3a80d8,#2050a0,#70b0ff',250],['Bubblegum Pink','#f090b8,#c05888,#ffc8dc',900],['Mustard Yellow','#f4cc30,#c09010,#fff080',2500],['Glacier White','#e4ecf4,#a0b0c8,#ffffff',7000],['Midnight Purple','#7a50b0,#4c2c78,#a880e0',20000],['Trophy Gold','#f0b828,#a87808,#ffe888',120000]]},
 hair:{name:'Mullet',items:[['Classic Mullet','#7a4a22',0],['Blonde Mullet','#e8c050',80],['Cool Black','#30303c',300],['Carrot Orange','#f07a28',1200],['Silver Fox','#c8ccd8',4000],['Electric Blue','#2a90f0',12000],['Flaming Mullet','#ff4a18',50000]]},
 hat:{name:'Hat',items:[['Ninja Headband','band',0],['Lucky Cap','cap',70],['Straw Hat','straw',400],['Bandana','rag',800],['Ranger Hat','cowboy',2000],['Traffic Cone','cone',6000],['Mudnip Hat','nip',18000],['Newtwick Buddy','newt',40000],["King's Crown",'crown',250000]]},
 acc:{name:'Extras',items:[['Shades','avi',0],['No Shades','none',0],['Ninja Mask','mask',150],['Gold Chain','chain',700],['Red Scarf','scarf',2200],['Pink Shades','pink',5000],['Swim Goggles','weld',14000]]}
};
const TREASURE = `📼:Mystery Tape:Forty minutes of a goldfish
👑:Paper Crown:Free with a kids' meal
🔔:Dinner Bell:Something down there still answers
🗿:Tiny Stone Guy:He was looking at you first
🧸:Soggy Bear:Hugs back a little
💍:Somebody's Ring:They said no
🎺:Dented Horn:Plays one note, badly
🧿:Glass Eye:It winked. Probably
🏆:Second Place Cup:Close enough
🔑:Rusty Key:Opens something you haven't found
📻:Underwater Radio:Only gets one station
🪙:Wooden Nickel:You were warned about these
🦷:Giant Tooth:Whose, though
🎩:Fancy Hat:A crab was living in it
🧲:Strong Magnet:Explains the hook
💎:Real Diamond:Or real good glass
🕰️:Stopped Clock:Right twice a day
🎻:Tiny Violin:For the ones that got away
🧭:Broken Compass:Points at lunch
📜:Old Map:X marks where you're standing
🥄:Silver Spoon:Somebody's born to miss it
🎲:Loaded Dice:Always sevens
🪆:Nesting Doll:Fish inside a fish inside a fish
🔮:Crystal Ball:It says cast again
🏺:Ancient Jar:Do not open`.split('\n').map((l,i)=>{const[ic,n,d]=l.split(':');return{id:i,ic,name:n,d}});
const JUNK=['🥾','🥫','🛞','👖','🧦','🥫'];
const SAY = {
 cast:["Hook's in the water!","Watch this, y'all!","Git down there!","Somebody hold my sandwich!","Here, Finkle Finkle!"],
 hook:["Got one!","That's a wiggler!","Come to Bubba!","That's a big'un!"],
 bottom:["That's all the line I got!","Bottom! Reel 'er up!"],
 full:["Bag's full! Pull!","No room left!"],
 bite:["It bit me!","I need a better rod!","Rude!"],
 toss:["Bubble 'em up!","Jar time!","Here they come!","Mullet, don't fail me now!"],
 combo:["Hoo doggy!","Slick as butter!","Get in the jar!","Bubba's on fire!"],
 boom:["Who packed the BOOMSHELL?","My eyebrows!","I meant to do that!"],
 miss:["Aw, shoot!","That one was ugly anyhow.","Dang!"],
 skunk:["Not a nibble. Don't tell nobody."],
 camp:["I learned it all from one old tape.","Gotta get deeper for the big ones.","Shoes are for quitters.","My cousin saw a Glimmerkin once.","That jar's not leaking. It's breathing.","Business in front, bubbles in back."]
};
[...UPG,...CAMP,...TREASURE].forEach(q=>{if(q.ic.length<3||!/^[a-z]/.test(q.ic))CR.icon(q.ic)});[...JUNK,'⛽','🏅','🔒','🎯'].forEach(CR.icon);
const pick=a=>a[Math.random()*a.length|0];
const bookCount=S=>Object.keys(S.book).length;
const BRAGS = [
 ['First Catch','Finish your first cast',S=>S.casts>=1,20],['Regular','Finish 25 casts',S=>S.casts>=25,400],['No Shoes, No Problem','Finish 100 casts',S=>S.casts>=100,8000],
 ['Jar Starter','Catch 50 Finklings',S=>S.chops>=50,60],['Jar Hoarder','Catch 500 Finklings',S=>S.chops>=500,2000],['Finkling Legend','Catch 3000 Finklings',S=>S.chops>=3000,40000],
 ['Three in One','Catch 3 in one combo',S=>S.combo>=3,20],['Six Pack','Catch 6 in one combo',S=>S.combo>=6,80],['Perfect Ten','Catch 10 in one combo',S=>S.combo>=10,1000],
 ['Wet Socks','Reach 100 ft',S=>S.deep>=100,30],['Pressure Drop','Reach 500 ft',S=>S.deep>=500,2500],['Dark Water','Reach 1000 ft',S=>S.deep>=1000,15000],['Rock Bottom','Reach 1500 ft',S=>S.deep>=1500,60000],
 ['Humble Start','Catch a Mudnip',S=>S.book.pond0,20],['Fire Drill','Catch Old Emberjaw',S=>S.book.boss0,20000],['Moonstruck','Catch Mother Moonray',S=>S.book.boss1,40000],['Dethroned','Catch The Drowned King',S=>S.book.boss2,100000],
 ['Note Taker','Find 25 species',S=>bookCount(S)>=25,150],['Fish Nerd','Find 75 species',S=>bookCount(S)>=75,5000],['Professor Bubba','Find 150 species',S=>bookCount(S)>=150,50000],["The Whole Dang Lake",'Find every species',S=>bookCount(S)>=SPECIES.length,500000],
 ['Finders Keepers','Find 5 treasures',S=>Object.keys(S.loot).length>=5,500],['Museum Wing','Find all 25 treasures',S=>Object.keys(S.loot).length>=25,80000],
 ['My Eyebrows','Set off 10 Boomshells',S=>S.booms>=10,200],['Shoo!','Whack 5 gulls',S=>S.pelicans>=5,3000],
 ['Town Builder','Build all six town buildings',S=>CAMP.every(c=>S.camp[c.id]),2000],['Fleet Admiral','Own every ride',S=>S.boats.length>=BOATS.length,50000],['Best Dressed','Own 10 pieces of gear',S=>S.wear.length>=10,1500],
 ['Payday','Make $500 in one cast',S=>S.best>=500,200],['Big Money','Make $20,000 in one cast',S=>S.best>=20000,10000],['Did You See That','Spot a Glimmerkin on the shore',S=>S.ape,500]
].map(([name,d,test,pay],i)=>({id:i,name,d,test,pay:pay>=2000?pay*.4:pay}));
