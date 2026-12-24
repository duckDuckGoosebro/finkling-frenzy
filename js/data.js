// All the words and numbers. Fish line: name:kind of body:size (sets worth and toughness):rod level needed:glows
const FISH = {
pond: `Bluegill:f:58:0:0
Fathead Minnow:f:56:0:0
Pumpkinseed:f:52:0:0
Golden Shiner:f:44:0:0
Crawdad:c:60:0:0
Creek Chub:f:56:0:0
Green Sunfish:f:66:0:0
Mudminnow:f:64:0:0
Black Crappie:f:66:0:0
White Crappie:f:46:0:0
Yellow Perch:f:66:0:0
Bullhead:f:92:0:0
Goldfish:f:74:0:0
Grass Shrimp:m:80:0:0
Warmouth:f:84:0:0
Rock Bass:f:104:0:0
Koi:f:70:0:0
Carp:f:88:0:0
Channel Cat:f:102:0:0
Pond Eel:e:98:1:0
Redear Sunfish:f:88:0:0
White Sucker:f:108:1:0
Smallmouth Bass:f:108:0:0
Largemouth Bass:f:122:0:0
Grass Carp:f:132:0:0
Granddaddy Catfish:f:178:2:0`,
lake: `Rainbow Trout:f:78:0:0
Brown Trout:f:66:0:0
Brook Trout:f:64:0:0
Lake Smelt:f:64:0:0
Cisco:f:50:0:0
Whitefish:f:100:0:0
Walleye:f:90:0:0
Sauger:f:60:0:0
White Bass:f:88:0:0
Striped Bass:f:106:0:0
Kokanee:f:128:0:0
Lake Trout:f:112:0:0
Burbot:e:116:0:0
Chain Pickerel:k:110:0:0
Freshwater Drum:f:92:0:0
Buffalo Fish:f:84:0:0
Quillback:f:118:0:0
Lake Crayfish:c:118:0:0
Cutthroat Trout:f:124:0:0
Golden Trout:f:140:2:0
Tiger Trout:f:138:0:0
Lamprey:e:116:2:0
Northern Pike:k:126:0:0
Coho Salmon:f:136:0:0
Chinook Salmon:f:164:2:0
Monster Muskie:k:214:3:0`,
glades: `Mosquitofish:f:88:0:0
Sailfin Molly:f:78:0:0
Swamp Darter:f:70:0:0
Flagfish:f:86:0:0
Blue Crayfish:c:84:0:0
Pygmy Sunfish:f:112:0:0
Swamp Eel:e:70:0:0
Spotted Sunfish:f:112:0:0
Lake Chubsucker:f:82:0:0
Mayan Cichlid:f:96:0:0
Oscar:f:124:2:0
Peacock Bass:f:94:0:0
Tilapia:f:118:0:0
Walking Catfish:f:110:2:0
Redfin Pickerel:k:54:0:0
Bowfin:e:112:0:0
Blue Crab:c:104:0:0
Spotted Gar:k:124:0:0
Longnose Gar:k:128:2:0
Snook:f:108:0:0
Butterfly Peacock:f:172:3:0
Knifefish:e:166:3:0
Flathead Catfish:f:184:3:0
Blue Catfish:f:192:3:0
Snakehead:e:200:3:0
Alligator Gar:k:260:4:0`,
gulf: `Pinfish:f:58:0:0
Sardine:f:84:0:0
Mullet:f:92:0:0
Pufferfish:p:78:0:0
Pompano:f:96:0:0
Brown Shrimp:m:78:0:0
Moon Jelly:j:112:0:0
Stone Crab:c:84:0:0
Croaker:f:86:0:0
Spanish Mackerel:f:92:0:0
Sheepshead:f:104:0:0
Flounder:r:124:0:0
Reef Octopus:o:106:0:0
Speckled Trout:f:118:2:0
Redfish:f:74:0:0
Stingray:r:88:0:0
Porcupinefish:p:142:0:0
Red Snapper:f:142:0:0
Bonnethead:k:140:3:0
Cobia:f:134:3:0
Octopus:o:176:3:0
Barracuda:k:164:3:0
Blacktip Shark:k:98:0:0
Grouper:f:198:4:0
Mahi-Mahi:f:206:4:0
Bull Shark:k:270:4:0`,
cove: `Lanternfish:f:62:0:1
Squirrelfish:f:54:0:0
Cardinalfish:f:82:0:0
Night Octopus:o:78:0:1
Glass Shrimp:m:76:0:0
Soldierfish:f:72:0:0
Silver Hake:f:104:0:0
Moonfish:f:120:0:0
Crystal Jelly:j:126:0:0
Conger Eel:e:118:0:0
Bigeye:f:122:0:0
Night Crab:c:88:0:0
Spiny Lobster:m:88:0:0
Cutlassfish:e:136:3:1
Opah:f:110:0:0
Dogfish:k:132:0:0
Moray Eel:e:126:0:0
Black Drum:f:98:3:0
Eagle Ray:r:132:0:1
Tarpon:f:86:0:1
Mimic Octopus:o:104:0:1
Black Sea Bass:f:168:4:0
Thresher Shark:k:150:4:0
Bluefin Tuna:f:190:4:0
Blue Shark:k:220:4:0
Midnight Marlin:k:262:5:1`,
park: `Two-Tailed Chub:f:86:0:0
Rusty Perch:f:72:0:1
Oil Slick Eel:e:110:0:0
Three-Eyed Bass:f:104:0:0
Tin Can Crab:c:96:0:0
Mop-Water Carp:f:102:0:0
Bubblegum Trout:f:132:0:0
Pipe Shrimp:m:120:0:0
Sewer Cat:f:140:4:1
Neon Goldfish:f:98:0:0
Soap Puffer:p:92:0:0
Bleached Bluegill:f:108:0:0
Diesel Catfish:f:96:0:1
Glow Jelly:j:128:0:0
Lunch Lady Tuna:f:146:0:0
Battery Eel:e:130:0:0
Fog Ray:r:112:0:1
Penny Perch:f:136:0:0
Sludge Octopus:o:178:4:0
Greasy Grouper:f:140:4:0
Rubber Snapper:f:182:5:0
Barrel Crab:c:146:0:0
Toxic Tarpon:f:226:5:1
Junkyard Shark:k:220:5:0
Unleaded Sturgeon:k:204:5:0
The Health Violation:f:290:5:0`,
spring: `Blind Cavefish:f:50:0:0
Ghost Shrimp:m:58:0:1
Glass Catfish:f:72:0:0
White Crayfish:c:98:0:0
Crystal Darter:f:112:0:0
Opal Tetra:f:80:0:1
Pale Eel:e:122:0:0
Ice Goby:f:150:0:0
Frost Jelly:j:148:0:0
Silver Dory:f:120:0:1
Spring Pike:k:140:0:1
Glasswater Trout:f:104:0:0
Snailfish:e:74:0:1
Fangtooth:f:176:5:0
Hatchetfish:f:104:0:0
Quartz Crab:c:124:0:1
Dumbo Octopus:o:118:0:1
Viperfish:e:154:5:0
Pearl Ray:r:202:5:0
Cave Sturgeon:k:158:0:1
Icefish:f:190:5:0
Lanternjaw:f:190:6:0
Goblin Shark:k:200:5:1
Coelacanth:f:246:6:0
Frilled Shark:e:250:6:0
Giant Oarfish:e:290:6:1`,
hole: `Ember Minnow:f:66:0:1
Charcoal Chub:f:90:0:1
Vent Shrimp:m:86:0:0
Ashback Perch:f:122:0:1
Yeti Crab:c:156:0:0
Pepper Puffer:p:150:0:0
Cinder Eel:e:150:0:1
Smoked Salmon:f:150:0:0
Black Dragonfish:e:140:0:0
Hot Rock Bass:f:124:0:0
Magma Mullet:f:184:5:0
Red Jelly:j:162:0:0
Vent Crab:c:176:0:1
Blackened Catfish:f:160:0:0
Anglerfish:p:130:0:1
Chili Snapper:f:196:5:1
Furnace Ray:r:230:6:0
Barbecue Tuna:f:190:0:1
Gulper Eel:e:222:6:0
Sixgill Shark:k:226:6:0
Ghost Shark:k:216:6:1
Giant Pacific Octopus:o:130:0:0
Sleeper Shark:k:270:6:0
Lavaback Grouper:f:280:6:0
Megamouth:k:280:6:0
The Old Volcano Shark:k:310:6:0`,
};
// The three giants that finish the story. Depth in feet.
const BOSSES = [
 {id:'boss0',name:'Old Red the Eel',sp:'boss0',L:380,hp:12,v:15000,depth:700,lb:640,line:"That eel's longer than my trailer!"},
 {id:'boss1',name:'Big Mama Manta',sp:'boss1',L:400,hp:16,v:30000,depth:1050,lb:910,line:"She's wider than the boat!"},
 {id:'boss2',name:'Sal the Giant Octopus',sp:'boss2',L:430,hp:22,v:60000,depth:1400,lb:1480,line:"Lord have mercy, that's a lotta legs!"}
];
// sky top/bottom, water top/bottom, rock, accent glow and how much of it
const AREAS = [
 {id:'pond',name:'Puddlewick Pond',depth:150,cost:0,base:4,sky:['#2f86e0','#d8f0ff'],water:['#3fb6c8','#0c4a6a'],bank:'#8a6a48',ac:['#ffe890',0],scene:'farm',blurb:'Right behind the house. Everybody starts here.',gust:null},
 {id:'lake',name:'Thunderhead Lake',depth:300,cost:400,base:8,sky:['#2a6fc8','#ffe9c4'],water:['#2f9ac0','#06304e'],bank:'#6a6c74',ac:['#a0e0ff',0],scene:'pines',blurb:'Always about to rain. Watch for gusts.',gust:'STORM GUST!'},
 {id:'glades',name:'Muckmire Marsh',depth:450,cost:2500,base:15,boat:'airboat',sky:['#5a90b0','#ffeeb0'],water:['#5aa878','#0c3a30'],bank:'#5a5236',ac:['#c0ff80',0],scene:'swamp',blurb:'Mud, teeth and mushrooms. You need the Swamp Skimmer.',gust:'MUDSLIDE!'},
 {id:'gulf',name:'Boardwalk Pier',depth:650,cost:10000,base:27,sky:['#1c8cf0','#e4faff'],water:['#30d0d8','#054a88'],bank:'#c8a878',ac:['#ffffff',0],scene:'beach',blurb:'Sharks below, tourists above, gulls stealing in between.',gust:'WHIRLPOOL!',pelican:1},
 {id:'cove',name:'Lullaby Bay',depth:800,cost:50000,base:45,sky:['#070b2c','#4a4a9a'],water:['#2a5ab0','#050a28'],bank:'#3c3a5c',ac:['#70c8ff',.55],scene:'night',blurb:'They only come up at night, and some of them glow.',gust:'DIZZY TIDE!',wobble:1},
 {id:'park',name:'The Sludgeworks',depth:1000,cost:180000,base:72,sky:['#6a7a50','#e8dc98'],water:['#7aa040','#10260c'],bank:'#5a5348',ac:['#b0ff30',.5],scene:'dump',blurb:'The factory closed. The pipes never did.',gust:'SLUDGE SURGE!'},
 {id:'spring',name:'Glasswater Cavern',depth:1250,cost:500000,base:115,sky:['#1a90d8','#e8fff4'],water:['#28d0e0','#02101e'],bank:'#7a90a0',ac:['#50ffe8',.7],scene:'spring',blurb:'Clear as glass up top. Black at the bottom.',gust:'CAVE CURRENT!',dark:.35},
 {id:'hole',name:'Emberdeep',depth:1500,cost:1200000,base:180,boat:'whale',sky:['#2a0a1c','#ff8a3c'],water:['#a83a38','#0c0408'],bank:'#4a2c2a',ac:['#ff6a18',1],scene:'volcano',blurb:'The last giant sleeps here. Bring Big Mabel and a will.',gust:'LAVA TIDE!',dark:.6}
];
const SPECIES = [];
AREAS.forEach((a,ai)=>{ a.fish=FISH[a.id].split('\n').map((l,i)=>{
  const [name,k,L,t,g]=l.split(':'), len=+L, sp=a.id+i;CR.critter(sp,k,a.id,i,i==25?1.75:.72+len/330,{orn:0});const [,,w,h]=AT[sp], lb=Math.round(Math.pow(len/60,2.6)*(4+(i*7%9))*10)/10;
  const s={id:a.id+i,name,sp,k,tough:+t,glow:+g,lb:+lb,i,area:ai,q:h/w*.45,len:Math.max(w*3,i==25?180:len>190?130:0),
    hp:i==25?6:len>190?3:len>130?2:1, v:Math.round(a.base*(1+i*.13)*(i==25?6:1)*(len>190?1.6:1))};
  SPECIES.push(s); return s; }); });
BOSSES.forEach((b,i)=>{const [,,w,h]=AT[b.sp];b.len=b.L;b.k='ero'[i];b.q=h/w*.42;b.glow=1;b.tough=6;b.area=7;b.i=26+i;b.boss=i+1;SPECIES.push(b)});

const FOOD=['🍣','🍤','🥪','🌮','🍱','🍲'], RODS=['Broomstick Rod','Bamboo Rod','Fiberglass Rod','Steel Rod','Titanium Rod','Moonbone Rod','Grandpa Rod'];
const UPG = [
 {id:'line',name:'More Line',max:16,cost:35,g:1.72,ic:'🧵',d:l=>`Dive down to ${lineFt(l)} ft`},
 {id:'cap',name:'Bigger Bag',max:14,cost:30,g:1.85,ic:'🎒',d:l=>`Holds ${capOf(l)} fish`},
 {id:'barb',name:'Better Rod',max:6,cost:180,g:3.4,ic:'🎣',d:l=>`${RODS[l]}. `+(l?`Lands tough fish up to Lv ${l}`:'Tough fish bite you instead')},
 {id:'blade',name:'Sharper Knife',max:10,cost:60,g:2.3,ic:'🔪',d:l=>`+${l*8}% cash, cutting power ${chopOf(l)}`},
 {id:'motor',name:'Faster Reel',max:10,cost:50,g:2.2,ic:'⚙️',d:l=>`Drop and reel speed +${l*14}%`},
 {id:'drill',name:'Drill Lure',max:8,cost:45,g:2.4,ic:'🔩',d:l=>`${fuelOf(l)}L tank, ${(fuelOf(l)/BURN).toFixed(1)} seconds of drilling${l>=8?'. DIAMOND BIT: drilled fish pay double':''}`},
 {id:'weight',name:'Bowling Ball',max:8,cost:40,g:2.4,ic:'🎳',d:l=>`Bumps ${l+1} aside per dive, steers +${l*12}%`},
 {id:'bait',name:'Better Bait',max:8,cost:70,g:2.6,ic:'🧀',d:l=>'Using '+['bread crust','cheese puffs','gummy worms','pickle juice','hot wings','a whole pizza','glow jam','moon cheese','the Forbidden Casserole'][l]}
];
const lineFt=l=>Math.min(1500,Math.round(110+l*42+l*l*2.82)), capOf=l=>6+l*3, chopOf=l=>1+Math.floor(l/3), fuelOf=l=>40+l*25, BURN=85, CAN=50, CANS=3; // litres, litres a second, litres in a Jerry Can, most you can carry
const BOATS = [
 {id:'dinghy',name:'The Soggy Biscuit',cost:0,d:'Dad said it floats. Dad was half right.',p:{}},
 {id:'leaf',name:'Lily Pad',cost:120,d:'One big leaf. +10% cash for bravery.',p:{cash:.1}},
 {id:'raft',name:'Picnic Raft',cost:700,d:'Roof, lanterns, room for 4 more fish.',p:{cap:4}},
 {id:'airboat',name:'Swamp Skimmer',cost:1100,d:'Opens Muckmire Marsh. +15% speed.',p:{speed:.15}},
 {id:'speed',name:'Hot Sauce Speedboat',cost:8000,d:'Loud and red. +25% speed, +15% cash.',p:{speed:.25,cash:.15}},
 {id:'turtle',name:'Shrimp Boat',cost:30000,d:'Nets, booms and a little cabin. Holds 8 more, +20% cash.',p:{cap:8,cash:.2}},
 {id:'whale',name:'Big Mabel the Trawler',cost:250000,d:'Opens Emberdeep. Holds 10 more, +30% cash, +25% speed.',p:{cap:10,cash:.3,speed:.25}}
];
const CAMP = [
 {id:'shack',name:'Bait Shop',cost:120,ic:'🏪',d:l=>`+${l*12}% cash on every cut`},
 {id:'dojo',name:'Fishing Dojo',cost:150,ic:'🥋',d:l=>`Wider swipe, longer combos (level ${l})`},
 {id:'still',name:'Soda Works',cost:200,ic:'🥤',d:l=>`Mullet Power lasts ${5+l*1.5} seconds`},
 {id:'outhouse',name:'Treasure Hut',cost:80,ic:'🧭',d:l=>`${l*30}% more treasure`},
 {id:'barn',name:'Fish Hatchery',cost:180,ic:'🥚',d:l=>`${l*8}% more fish in the water`},
 {id:'pit',name:'Diner',cost:100,ic:'🍔',d:l=>`Fish hang in the air longer (level ${l})`}
];
const CAMP_MAX=3, campCost=(c,l)=>Math.round(c.cost*Math.pow(9,l));
// Saves store item positions, so only ever add to the end of a list. The shop shows them cheapest first.
const WEAR = {
 body:{name:'Body',items:[['Man','m',0],['Woman','f',0]]},
 skin:{name:'Skin',items:[['Peach','#f8c090',0],['Fair','#ffdcc0',0],['Rosy','#f4b49a',0],['Tan','#e0a068',0],['Golden','#cc8c50',0],['Brown','#a86c40',0],['Deep Brown','#7c4a2c',0],['Dark','#5a3422',0]]},
 style:{name:'Hair Style',items:[['Mullet','mullet',0],['Short','short',0],['Long','long',0],['Ponytail','pony',0],['Bob','bob',0],['Bun','bun',0],['Braids','braids',0],['Afro','afro',0],['Mohawk','hawk',0],['Bald','bald',0]]},
 hair:{name:'Hair Color',items:[['Brown','#7a4a22',0],['Blonde','#e8c050',0],['Black','#30303c',0],['Carrot Orange','#f07a28',0],['Silver','#c8ccd8',0],['Electric Blue','#2a90f0',900],['Flame Red','#ff4a18',900],['Hot Pink','#f45aa8',900],['Purple','#8a50d0',900],['Lime','#78d040',900]]},
 beard:{name:'Beard',items:[['Stubble','stub',0],['Clean','none',0],['Mustache','stache',0],['Goatee','goat',0],['Full Beard','full',0],['Long Beard','long',0]]},
 hat:{name:'Hat',items:[['Ninja Headband','band',0],['Lucky Cap','cap',70],['Straw Hat','straw',400],['Bandana','rag',800],['Ranger Hat','cowboy',2000],['Traffic Cone','cone',6000],['Bluegill Hat','nip',18000],['Lobster Hat','newt',40000],["King's Crown",'crown',250000],['No Hat','none',0],['Beanie','beanie',0],['Bucket Hat','bucket',250],['Flower Crown','flower',600],['Captain Hat','captain',3500]]},
 eyes:{name:'Glasses',items:[['Shades','avi',0],['No Glasses','none',0],['Pink Shades','pink',5000],['Swim Goggles','weld',14000],['Round Glasses','round',0],['Square Glasses','square',0],['Eye Patch','patch',300],['Star Shades','star',3000]]},
 neck:{name:'Extras',items:[['Nothing','none',0],['Ninja Mask','mask',150],['Gold Chain','chain',700],['Red Scarf','scarf',2200],['Hoop Earrings','hoops',100],['Bow Tie','bow',500]]},
 top:{name:'Shirt',items:[['Fishing Vest','vest',0],['T-Shirt','tee',0],['Overalls','bib',0],['Flannel','flannel',150],['Island Shirt','island',900],['Life Jacket','life',1800]]},
 camo:{name:'Color',items:[['Woodland Camo','#5d7a34,#3a5222,#8aa050',0],['Barn Red','#d83a34,#982420,#ff7060',60],['Deep Blue','#3a80d8,#2050a0,#70b0ff',250],['Bubblegum Pink','#f090b8,#c05888,#ffc8dc',900],['Mustard Yellow','#f4cc30,#c09010,#fff080',2500],['Glacier White','#e4ecf4,#a0b0c8,#ffffff',7000],['Midnight Purple','#7a50b0,#4c2c78,#a880e0',20000],['Trophy Gold','#f0b828,#a87808,#ffe888',120000]]},
 feet:{name:'Shoes',items:[['Bare Feet','bare',0],['Rubber Boots','boots',0],['Sneakers','kicks',120]]}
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
 cast:["Hook's in the water!","Watch this, y'all!","Git down there!","Somebody hold my sandwich!","Here, fishy fishy!"],
 hook:["Got one!","That's a wiggler!","Come to Bubba!","That's a big'un!"],
 bottom:["That's all the line I got!","Bottom! Reel 'er up!"],
 full:["Bag's full! Pull!","No room left!"],
 bite:["It bit me!","I need a better rod!","Rude!"],
 toss:["Cuttin' time!","Slice 'em up!","Here they come!","Mullet, don't fail me now!"],
 combo:["Hoo doggy!","Slick as butter!","Clean cut!","Bubba's on fire!"],
 boom:["Who packed the DYNAMITE?","My eyebrows!","I meant to do that!"],
 miss:["Aw, shoot!","That one was ugly anyhow.","Dang!"],
 skunk:["Not a nibble. Don't tell nobody."],
 camp:["I learned it all from one old tape.","Gotta get deeper for the big ones.","Shoes are for quitters.","Keep the knife sharp and the bait fresh.","That boat's not leaking. It's marinating.","Business in front, party in back."]
};
[...UPG,...CAMP,...TREASURE].forEach(q=>{if(q.ic.length<3||!/^[a-z]/.test(q.ic))CR.icon(q.ic)});[...JUNK,'⛽','🏅','🔒','🔪','🧨','⭐',...FOOD].forEach(CR.icon);
const pick=a=>a[Math.random()*a.length|0];
const bookCount=S=>Object.keys(S.book).length;
const BRAGS = [
 ['First Catch','Finish your first cast',S=>S.casts>=1,20],['Regular','Finish 25 casts',S=>S.casts>=25,400],['No Shoes, No Problem','Finish 100 casts',S=>S.casts>=100,8000],
 ['Fry Cook','Cut 50 fish',S=>S.chops>=50,60],['Sushi Bubba','Cut 500 fish',S=>S.chops>=500,2000],['Fillet Legend','Cut 3000 fish',S=>S.chops>=3000,40000],
 ['Three in One','Cut 3 in one combo',S=>S.combo>=3,20],['Six Pack','Cut 6 in one combo',S=>S.combo>=6,80],['Perfect Ten','Cut 10 in one combo',S=>S.combo>=10,1000],
 ['Wet Socks','Reach 100 ft',S=>S.deep>=100,30],['Pressure Drop','Reach 500 ft',S=>S.deep>=500,2500],['Dark Water','Reach 1000 ft',S=>S.deep>=1000,15000],['Rock Bottom','Reach 1500 ft',S=>S.deep>=1500,60000],
 ['Humble Start','Catch a Bluegill',S=>S.book.pond0,20],['Eel Meal','Cut Old Red the Eel',S=>S.book.boss0,20000],['Sorry, Mama','Cut Big Mama Manta',S=>S.book.boss1,40000],['Eight Is Enough','Cut Sal the Giant Octopus',S=>S.book.boss2,100000],
 ['Note Taker','Find 25 species',S=>bookCount(S)>=25,150],['Fish Nerd','Find 75 species',S=>bookCount(S)>=75,5000],['Professor Bubba','Find 150 species',S=>bookCount(S)>=150,50000],["The Whole Dang Lake",'Find every species',S=>bookCount(S)>=SPECIES.length,500000],
 ['Finders Keepers','Find 5 treasures',S=>Object.keys(S.loot).length>=5,500],['Museum Wing','Find all 25 treasures',S=>Object.keys(S.loot).length>=25,80000],
 ['My Eyebrows','Set off 10 sticks of dynamite',S=>S.booms>=10,200],['Shoo!','Whack 5 gulls',S=>S.pelicans>=5,3000],
 ['Town Builder','Build all six town buildings',S=>CAMP.every(c=>S.camp[c.id]),2000],['Fleet Admiral','Own every boat',S=>S.boats.length>=BOATS.length,50000],['Best Dressed','Own 10 pieces of gear',S=>S.wear.length>=10,1500],
 ['Payday','Make $500 in one cast',S=>S.best>=500,200],['Big Money','Make $20,000 in one cast',S=>S.best>=20000,10000],['Razor Sharp','Max out the knife',S=>S.up.blade>=10,500]
].map(([name,d,test,pay],i)=>({id:i,name,d,test,pay:pay>=2000?pay*.4:pay}));
