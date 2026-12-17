// @ts-nocheck
// HBCU Bowl game engine. Generated from hbcu_bowl.html by convert.py. Edit the game file, not this.
let started = false;
export function hbcuGame() {
if (started) return;
started = true;

'use strict';
const $=id=>document.getElementById(id);
const rand=(a,b)=>a+Math.random()*(b-a), randInt=(a,b)=>Math.floor(rand(a,b+1));
const clamp=(v,a,b)=>v<a?a:v>b?b:v, pick=a=>a[Math.floor(Math.random()*a.length)];
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

/* ================= DATA ================= */
// setting: how open receivers are shown. tags = label over every receiver, best = arrow on the most open one, rings = rings only
// runner steering: floating joystick (default) or hold beside the runner
let steerMode='stick'; try{steerMode=localStorage.getItem('hbcuSteer')||'stick';}catch(_){}
function setSteer(m){steerMode=m;try{localStorage.setItem('hbcuSteer',m);}catch(_){}document.body.classList.toggle('stickmode',m==='stick');updateControls();}
const STICK={on:false,id:null,bx:0,by:0,x:0,y:0,R:40,jx:0,jy:0};
const RCOL=['#33d1ff','#ff4fd8','#ff8a1f','#a98bff','#f2f2f2'];
const OPEN_MODES=[['tags','TAGS'],['best','BEST OPEN'],['rings','RINGS ONLY']];
let viewMode='classic'; try{viewMode=localStorage.getItem('hbcuView')||'classic';}catch(_){}
function setViewMode(m){viewMode=m;try{localStorage.setItem('hbcuView',m);}catch(_){}try{CAM3.init=false;}catch(_){}}
function isOverhead(){return viewMode==='overhead';}
let openMode='tags'; try{openMode=localStorage.getItem('hbcuOpen')||'tags';}catch(_){}
function setOpenMode(m){openMode=m;try{localStorage.setItem('hbcuOpen',m);}catch(_){}}
const openLabel=()=>(OPEN_MODES.find(o=>o[0]===openMode)||OPEN_MODES[0])[1];
const QLEN=300, FW=53.33, HASH_T=20.9, HASH_B=32.4, MIDY=26.65;
const TEAMS=[
 // SWAC East
 {conf:'SWAC',id:'AAMU',name:'Alabama A&M',       mascot:'Bulldogs',    c1:'#6A0F24',c2:'#FFFFFF',band:'Marching Maroon & White',          rival:'ALST',off:76,def:75},
 {conf:'SWAC',id:'ALST',name:'Alabama State',     mascot:'Hornets',     c1:'#1E1E1E',c2:'#C99700',band:'Mighty Marching Hornets',          rival:'AAMU',off:79,def:77},
 {conf:'SWAC',id:'BCU', name:'Bethune-Cookman',   mascot:'Wildcats',    c1:'#7A1F33',c2:'#F2A900',band:'Marching Wildcats',                rival:'FAMU',off:77,def:77},
 {conf:'SWAC',id:'FAMU',name:'FAMU',              mascot:'Rattlers',    c1:'#F47B20',c2:'#00843D',band:'Marching 100',                     rival:'BCU', off:78,def:76},
 {conf:'SWAC',id:'JSU', name:'Jackson State',     mascot:'Tigers',      c1:'#0B2A6B',c2:'#FFFFFF',band:'Sonic Boom of the South',          rival:'ALCN',off:80,def:80},
 {conf:'SWAC',id:'MVSU',name:'Miss. Valley State',mascot:'Delta Devils',c1:'#00703C',c2:'#FFFFFF',band:'Mean Green Marching Machine',      rival:'UAPB',off:73,def:74},
 // SWAC West
 {conf:'SWAC',id:'ALCN',name:'Alcorn State',      mascot:'Braves',      c1:'#46166B',c2:'#E9A713',band:'Sounds of Dyn-O-Mite',             rival:'JSU', off:76,def:76},
 {conf:'SWAC',id:'UAPB',name:'Arkansas-Pine Bluff',mascot:'Golden Lions',c1:'#1C1C1C',c2:'#FDB927',band:'Marching Musical Machine of the Mid-South',rival:'MVSU',off:75,def:74},
 {conf:'SWAC',id:'GRAM',name:'Grambling',         mascot:'Tigers',      c1:'#2A2A2A',c2:'#F2A900',band:'World Famed Tiger Marching Band',  rival:'SOU', off:78,def:77},
 {conf:'SWAC',id:'PVAM',name:'Prairie View A&M',  mascot:'Panthers',    c1:'#4F2D7F',c2:'#FDB827',band:'Marching Storm',                   rival:'TXSO',off:81,def:79},
 {conf:'SWAC',id:'SOU', name:'Southern',          mascot:'Jaguars',     c1:'#0057B8',c2:'#F2A900',band:'Human Jukebox',                    rival:'GRAM',off:78,def:77},
 {conf:'SWAC',id:'TXSO',name:'Texas Southern',    mascot:'Tigers',      c1:'#6C0B1A',c2:'#A7A9AC',band:'Ocean of Soul',                    rival:'PVAM',off:77,def:75},
 // MEAC
 {conf:'MEAC',id:'DSU', name:'Delaware State',    mascot:'Hornets',     c1:'#C8102E',c2:'#75B2DD',band:'Approaching Storm',                rival:'MORG',off:74,def:74},
 {conf:'MEAC',id:'HOW', name:'Howard',            mascot:'Bison',       c1:'#003A63',c2:'#E51937',band:'Showtime Marching Band',           rival:'HAMP',off:77,def:76},
 {conf:'MEAC',id:'MORG',name:'Morgan State',      mascot:'Bears',       c1:'#0A2D7A',c2:'#F47B20',band:'Magnificent Marching Machine',     rival:'HOW', off:77,def:76},
 {conf:'MEAC',id:'NCCU',name:'NC Central',        mascot:'Eagles',      c1:'#862633',c2:'#A2AAAD',band:'Sound Machine',                    rival:'NCAT',off:78,def:77},
 {conf:'MEAC',id:'NSU', name:'Norfolk State',     mascot:'Spartans',    c1:'#007A33',c2:'#F2A900',band:'Spartan Legion',                   rival:'HAMP',off:75,def:75},
 {conf:'MEAC',id:'SCST',name:'SC State',          mascot:'Bulldogs',    c1:'#861F41',c2:'#5B8CC8',band:'Marching 101',                     rival:'NCAT',off:79,def:78},
 // other HBCUs (now in the CAA)
 {conf:'OTHER',id:'NCAT',name:'NC A&T',           mascot:'Aggies',      c1:'#004684',c2:'#FDB927',band:'Blue & Gold Marching Machine',     rival:'NCCU',off:79,def:77},
 {conf:'OTHER',id:'HAMP',name:'Hampton',          mascot:'Pirates',     c1:'#1D4F91',c2:'#FFFFFF',band:'Marching Force',                   rival:'HOW', off:76,def:76},
];
const CLASSICS={'GRAM|SOU':'The Bayou Classic','BCU|FAMU':'The Florida Classic','ALCN|JSU':'The Soul Bowl','NCAT|NCCU':'The Aggie-Eagle Classic','HAMP|HOW':'The Battle of the Real HU',
 'AAMU|ALST':'The Magic City Classic','PVAM|TXSO':'The Labor Day Classic','GRAM|PVAM':'The State Fair Classic','HAMP|NSU':'The Battle of the Bay'};
const classicName=(a,b)=>CLASSICS[[a.id,b.id].sort().join('|')]||'Homecoming Classic';

// Dr. Dre classics the band covers. Titles only: the audio is an original drumline cadence.
const SONGS=[
 {t:'Still D.R.E.',bpm:93,seed:11},{t:'The Next Episode',bpm:95,seed:23},
 {t:"Nuthin' but a 'G' Thang",bpm:95,seed:37},{t:'Forgot About Dre',bpm:134,seed:41},
 {t:'Let Me Ride',bpm:92,seed:53},{t:"Keep Their Heads Ringin'",bpm:100,seed:67},
 {t:'California Love',bpm:92,seed:71},{t:'Deep Cover',bpm:100,seed:89},
];
const SKINS=['#8d5524','#6b3e1e','#a0672c','#4a2a12','#c68642','#5c3317'];
const SPD={QB:7.2,FB:7.0,HB:8.0,RB:8.0,WB:8.2,W1:8.2,W2:8.2,TE:7.2,TE1:7.2,TE2:7.2,SE:8.6,X:8.6,Z:8.6,H:8.5,SL:8.6};
const OL=['LT','LG','C','RG','RT'];

// Formations. dx: yards from line (negative = backfield). dy: yards from ball, + = strong side.
// Routes: waypoints relative to the player's start, same axes.
const FORMS={
 wingt:{name:'Wing-T',gun:false,split:0.9,pos:{QB:[-1,0],FB:[-4,0],HB:[-4,-2.25],TE:[-0.6,3.4],WB:[-1.6,5.15],SE:[-0.6,-15]},plays:[
  {n:'Buck Sweep',t:'run',c:'HB',aim:[4,8],d:'Guards pull. Halfback bends it around the wing.'},
  {n:'Fullback Trap',t:'run',c:'FB',aim:[4,-1],d:'Quick hitter behind the trapping guard.'},
  {n:'Waggle',t:'pass',qb:[-3,-7],r:{SE:[[12,0],[28,7]],TE:[[8,0],[20,8]],WB:[[2,-3],[5,-16]],FB:[[0,-3],[3,-10]]},d:'Fake the sweep, QB boots away. Drag, corner or post.'},
  {n:'Wing Counter',t:'run',c:'WB',aim:[3,-5],d:'Wingback comes back against the flow.'},
  {n:'Play-Action Seam',t:'pass',qb:[-6,0],r:{TE:[[25,0]],WB:[[10,0],[24,7]],SE:[[6,0],[6,-8]]},d:'Sell the buck sweep, hit the tight end up the seam.'},
  {n:'Belly',t:'run',c:'FB',mesh:[-3,0.8],aim:[4,3.5],fake:'HB',fa:[3,8],d:'Fullback rides off tackle while the halfback fakes the sweep.'},
  {n:'Down',t:'run',c:'HB',aim:[4,3],pull:{LG:[0.4,3.2]},d:'Strong side blocks down, guard kicks out, halfback hits it inside.'},
  {n:'Inside-Y Boot',t:'pass',ol:[-3.75,-2.5,0,1.25,2.5],pos:{QB:[-1,0],TE:[-0.6,-1.25],FB:[-3,2.4],HB:[-5.5,3.2],X:[-0.9,10],Z:[-0.6,-16]},fake:'HB',fa:[2,-3],qb:[-5,7],r:{TE:[[7,0.5],[12,4],[15,12]],FB:[[3,3],[7,8],[9,15]],X:[[14,-0.5],[28,-2]],Z:[[14,0],[30,-6]]},d:'Fake to H going left, QB boots right. Y deep over, F to the flat, X skinny, Z fades outside.'},
  {n:'Crossfire Jet',t:'run',c:'H',ol:[-2.5,-1.25,0,1.25,2.5],pos:{QB:[-1,0],RB:[-4,0],TE:[-0.6,-3.75],H:[-1.6,-5],WB:[-1.6,3.8],Z:[-0.6,12]},mo:{WB:[-4.4,0.5]},mesh:[-1.6,0.2],aim:[3.2,2.8],fake:'RB',fa:[2.5,-0.5],d:'Y motions back behind the RB. RB fakes the dive, then H comes across and takes it to the right while the QB and Y carry out the fake left.'},
  {n:'Reverse Fake Flood',t:'pass',ol:[-2.5,-1.25,0,1.25,2.5],pos:{QB:[-1,0],HB:[-3.4,0],SE:[-0.6,-5.1],FB:[-1.2,3.8],TE:[-0.6,5],WB:[-1.2,6.3]},fake:'WB',fa:[-2.5,-12],qb:[-6,0.5],r:{HB:[[3.2,2.5],[4.6,6],[5.1,10.4]],TE:[[9.8,0],[11.8,5.9]],SE:[[4.1,2.7],[5.6,9],[6.3,19.2]]},d:'Play-action to H, Z fakes the reverse back left. Flood right: F runs the corner, X crosses deep to the sideline (the easy read), H leaks to the flat. Y blocks.'},
  {n:'Z Crack Counter',t:'run',c:'HB',ol:[-2.5,-1.25,0,1.25,2.5],pos:{QB:[-1,0],HB:[-4.9,0],TE:[-1.3,-3.7],SE:[-0.6,-6.1],WB:[-1.3,4.3],Z:[-0.6,7.1]},mesh:[-3.5,-0.5],aim:[2.5,-4.5],d:'H takes the handoff deep and bends it back left. Y down-blocks, Z cracks the safety, and the QB carries out his fake the other way.'},
  {n:'Dart Trap',t:'run',c:'HB',ol:[-2.5,-1.25,0,1.25,2.5],pos:{QB:[-1.1,0],HB:[-3.2,0],FB:[-0.8,-4.5],TE:[-0.6,3.75],X:[-0.6,-9],Z:[-0.8,5]},mesh:[-3,-0.4],aim:[6,1.5],pull:{LG:[0.8,1.2]},fake:'FB',fa:[-3.3,8.4],d:'Guards trap the middle. H takes it straight up the gut while F orbits behind and the QB fakes and boots left.'},
 ]},
 dblwing:{name:'Double Wing',gun:false,split:0.68,pos:{QB:[-1,0],FB:[-4,0],TE1:[-0.6,2.55],TE2:[-0.6,-2.55],W1:[-1.6,4.3],W2:[-1.6,-4.3]},plays:[
  {n:'Super Power',t:'run',c:'W2',aim:[3,4],d:'Backside wing follows the pulling guard off tackle.'},
  {n:'Rocket Sweep',t:'run',c:'W2',mesh:[-2.2,0],aim:[3,9],d:'Wing rockets across and takes it to the edge.'},
  {n:'Wedge',t:'run',c:'FB',aim:[4,0],d:'Everybody fits into the wedge. Grind it out.'},
  {n:'Wing Reverse',t:'run',c:'W1',aim:[3,-13],d:'Show power one way, reverse it back the other.'},
  {n:'Throwback Boot',t:'pass',qb:[-4,6],r:{TE2:[[10,0],[22,-5]],TE1:[[5,0],[6,6]],W1:[[2,0],[18,3]],W2:[[1,3],[3,14]]},d:'Boot to the strong side, throw back to the backside end.'},
  {n:'Split Arc QB Blast',t:'run',c:'QB',ol:[-2.5,-1.25,0,1.25,2.5],lbl:{TE2:'Y',TE1:'U',W2:'H',W1:'A',FB:'F'},pos:{QB:[-1,0],TE2:[-0.6,-3.75],TE1:[-0.6,3.75],W2:[-1.8,-2.6],W1:[-1.8,3.2],FB:[-1.2,9]},mo:{W1:[-2.2,-0.6]},fake:'W2',fa:[0.4,4.5],aim:[3,-0.7],d:'A motions across and blasts into the hole. H splits across the formation to kick out the right end, U arcs to the safety and F releases on the corner. QB opens up, then follows A through the left A gap.'},
 ]},
 pistol:{name:'Pistol',gun:true,pos:{QB:[-4,0],RB:[-7,0],X:[-0.6,-17],Z:[-1.2,16],H:[-1.2,-9],TE:[-0.6,3.8]},plays:[
  {n:'Jet Fake QB Leak',t:'pass',pos:{QB:[-3.9,0],HB:[-4.2,-1.8],TE:[-0.6,-3.75],FB:[-0.6,3.75],Z:[-1.2,-7],X:[-1.2,9.6]},mo:{X:[-5.2,-4.5]},fake:'Z',fa:[1,6.5],qb:[-4.5,-5.5],r:{X:[[1.2,-6],[4.5,-9],[9,-10],[13.5,-10.5]],TE:[[2,-4.85],[4.2,-6.05],[8,-7.05]]},d:'X motions across behind the QB and wheels up the far sideline. Z sweeps behind for the handoff fake, then the QB bootlegs left while Y leaks out behind the whole defense. Keep it or throw it.'},
  {n:'Inside Zone',t:'run',c:'RB',aim:[4,1],d:'Downhill from the pistol. Find the crease.'},
  {n:'Zone Read',t:'option',c:'RB',aim:[4,2],keep:[3,-9],d:'QB reads the end. Give it or keep it.'},
  {n:'Four Verticals',t:'pass',qb:[-3,0],r:{X:[[30,0]],Z:[[30,0]],H:[[28,2]],TE:[[26,-2]],RB:[[-1,4],[3,11]]},d:'Stretch the safeties. Let it fly.'},
  {n:'Slant-Flat',t:'pass',qb:[-2,0],r:{X:[[2,0],[10,8]],Z:[[2,0],[10,-8]],H:[[1,0],[4,-8]],TE:[[10,0],[10,-6]]},d:'Quick rhythm throw. Get it out fast.'},
  {n:'Pistol Draw',t:'run',c:'RB',aim:[5,-1],delay:0.55,d:'Show pass, then hand it off late.'},
  {n:'Influence Wham Trap',t:'run',c:'RB',pos:{QB:[-4.5,0],RB:[-5.5,1.2],X:[-0.6,-17],H:[-1.4,-11],TE:[-1.4,4.6],Z:[-0.6,15]},mesh:[-4,0.6],aim:[4,1.5],pull:{LT:[2.5,-2.5]},d:'Tackle releases to influence the end, Y comes back to wham the 3-technique. Back hits the A-gap.'},
  {n:'Over-Under Cross',t:'pass',pos:{QB:[-3.5,-1],RB:[-7,-1],H:[-1.6,-4],X:[-0.6,-12],TE:[-0.6,8],Z:[-1.6,13]},qb:[-6,1],r:{X:[[2,-1],[6,4],[9,14],[16,26]],TE:[[10,0],[14,-6],[17,-22]],Z:[[10,0],[30,-4]],RB:[[1,3],[3,9],[4,17]]},d:'X crosses under the Will and over the Sam. Y high cross, Z skinny post, tailback swings. H blocks.'},
  {n:'Nose Read',t:'option',c:'FB',pos:{QB:[-3.5,0],FB:[-3.6,-2.2],X:[-0.6,-18],H:[-1.4,-12],TE:[-0.6,3.9],Z:[-1.4,16]},mesh:[-2.9,0.6],aim:[3,11],keep:[4,-0.5],pull:{C:[0.6,4.5],RT:[1.4,7.5]},d:'QB reads the nose. Give to F on the sweep right, or keep it up the middle. Center and right tackle pull to lead the sweep.'},
  {n:'Yes/No Thru',t:'pass',pos:{QB:[-3.5,0],FB:[-3.5,-2],TE:[-0.6,-4.2],X:[-0.6,-9],H:[-1.2,6],Z:[-1.2,14]},mo:{X:[-1.4,4]},qb:[-5,0],r:{X:[[4,1.5],[8.8,3.6],[9.3,0.3]],H:[[6.8,-3.8],[16.7,-8.2]],Z:[[10,0],[26,0.5]],TE:[[2.5,1.5],[4,7],[4.7,13.5]],FB:[[0.6,0],[5,-3.5],[6.5,-0.5]]},d:'X motions across and runs the thru route, settling inside. H runs the man-alert post, R goes deep (yes/no), Y crosses, F checks then leaks out as the outlet. Six-man protection.'},
  {n:'Boot Keep Wheel',t:'pass',pos:{QB:[-3.6,0],FB:[-5,-1.4],RB:[-5,0],H:[-1.2,2],X:[-0.6,-5],Z:[-1.2,11]},fake:'FB',fa:[1,2],qb:[-3,-4.5],r:{RB:[[0.8,-6],[12,-10],[22,-11.5]],H:[[-0.3,-4],[1.5,-9],[5,-9.3]],X:[[6.5,1],[16,2]],Z:[[2,1],[5,1]]},d:'F fakes the dive right, QB keeps it left reading the S. H arcs across to kick out the corner, RB swings into the wheel up the sideline. Run it or throw the wheel.'},
  {n:'X Out & Up',t:'pass',pos:{QB:[-4.4,0],RB:[-4.4,1.65],X:[-0.6,-17.7],H:[-1.6,-15.5],SL:[-1.4,10.2],Z:[-0.6,17.4]},qb:[-6,0],r:{X:[[3,0.5],[4,1.9],[4.6,1.1],[16,-0.4]],H:[[2.5,-1.5],[4.8,-2.7],[4.8,0]],SL:[[3.9,0],[5.1,-3]],Z:[[3.8,0],[3.8,-3]]},d:'X sells the out, then takes it deep up the sideline. H runs underneath to hold the corner. Y and Z sit down inside. RB stays in to block.'},
  {n:'Motion Wheel Flood',t:'pass',pos:{QB:[-1.6,0],HB:[-4.6,0],TE:[-0.6,3.75],WB:[-1.3,5],Z:[-2,6.3],X:[-0.6,-6.5]},mo:{Z:[-2,-4.2]},qb:[-5,2.5],r:{Z:[[1,-3.5],[4,-5.5],[10.3,-6.2],[18,-6.2]],X:[[4.7,4.5],[7.7,15.9]],WB:[[1.9,-1.5],[8.3,-1.5],[14.3,3.8]],TE:[[0.4,0.3],[0.9,0.6],[1.5,7.2]],HB:[[4,-2],[5,-5.2],[5.5,-7.5]]},d:'Z motions across and wheels up the far sideline. X runs the deep cross, F goes up the seam and breaks to the corner, Y chips and leaks to the flat. H checks out left. QB fakes to H and rolls right.'},
  {n:'Dig Sail Post',t:'pass',pos:{QB:[-1.9,0],FB:[-1.5,-5.3],HB:[-5.6,0],TE:[-0.6,-3.8],Z:[-1.6,-7.8],X:[-0.6,7]},mo:{FB:[-3.6,0]},qb:[-7,1],r:{Z:[[8,-1.9],[15,-1.9],[16.5,0],[16.5,6.4]],TE:[[0.4,0],[0.8,0],[6.5,-2]],FB:[[2,1.5],[7,2.5],[13.6,2.5],[16,11]],X:[[15,0],[28,-2.8]],HB:[[0.3,0.3],[0.6,0.6],[3,2.6],[5.5,5.5],[7.9,12.4]]},d:'F motions into the backfield, then sails to the sideline at 10 yards. X runs the thin post at 15, Z widens and digs across at 16-18 and stays flat. Y chips and settles at 6-8. H checks, then releases to the flat.'},
  {n:'Jet Kick Counter',t:'run',c:'HB',pos:{QB:[-2.9,0],HB:[-3.3,1.4],FB:[-0.9,8.3],TE:[-0.6,3.75],X:[-0.6,-17],Z:[-0.6,16.5]},mo:{FB:[-1.4,3.1]},mesh:[-3,0.2],aim:[4,-2.5],fake:'FB',fa:[0.4,-4.7],d:'F jets across and kicks out the left end. H takes the counter handoff and cuts up the left side while the QB fakes right.'},
  {n:'Counter Y-Z Lead',t:'run',c:'HB',pos:{QB:[-2.9,0],HB:[-3.4,1.8],TE:[-1.1,3.6],Z:[-1.1,5.8],FB:[-0.6,4.7],X:[-0.6,-7]},mesh:[-2.8,0.4],aim:[5,-1.5],fake:'TE',fa:[1.3,-3],d:'Y and Z come across from the backfield: Y kicks out the end, Z leads up on the linebacker. H follows them up the left side.'},
  {n:'F Post-Corner',t:'pass',pos:{QB:[-2.8,0],HB:[-3.2,1.8],X:[-0.6,-9.7],FB:[-1.3,-6.3],TE:[-0.6,3.75],Z:[-1.3,7]},qb:[-5,0],r:{X:[[8,0],[16,6.5]],FB:[[1.9,-0.8],[7.7,-0.8],[13,-7.5]],Z:[[2.8,-2.2],[3.9,-7.1],[4.4,-15.4]],TE:[[1.2,0.6],[3.2,2.8],[3.1,0.5]],HB:[[2.2,5.5],[9.3,8.9],[16,10]]},d:'F runs the post-corner behind X on the post. Z drags across underneath, Y whips back inside, H wheels up the right sideline.'},
  {n:'Fake QB Draw Pop Pass',t:'pass',pos:{QB:[-2.8,0],HB:[-2.8,-1.4],X:[-0.6,-9.1],FB:[-1.3,-6.1],TE:[-1.3,7.9],Z:[-0.6,11.5]},qb:[-2.2,0.2],r:{X:[[2,0],[10,-0.4],[20,-0.7]],FB:[[1.8,0],[5,-0.8],[9.5,-1.3]],TE:[[2.3,0],[9,1.3],[11,1.7]],Z:[[2,0],[11,2]],HB:[[0.9,1.6],[2.2,2.6],[5.5,2.8],[11.4,2.8]]},d:'QB steps up like a draw. H slips through the line and pops up the middle behind the linebacker. Everyone else runs off deep.'},
  {n:'Jet Flood Wheel',t:'pass',pos:{QB:[-2.4,0],HB:[-5,0],TE:[-0.6,-3.75],Z:[-1.3,3.4],FB:[-1.5,4.8],X:[-0.6,8.2]},mo:{FB:[-3.2,1.2]},fake:'HB',fa:[1,1.5],qb:[-5.5,0.5],r:{Z:[[-0.2,-2],[-0.2,-9],[1.5,-13],[7,-15]],TE:[[10,0],[17,-5.5]],X:[[3,-0.5],[10,-5.5],[14,-12]],FB:[[-0.6,3.5],[3,6],[13,7]]},d:'Fake to H. Z jets across and swings up the left sideline, Y runs the deep corner left, X crosses deep to the left. F motions in, then wheels up the right side.'},
  {n:'Toss Fake Y Wheel',t:'pass',lbl:{HB:'H',FB:'F',TE:'Y'},pos:{QB:[-2.8,0],HB:[-3.4,1.8],TE:[-0.8,-3.75],FB:[-0.6,-6.6],Z:[-1.2,-9.6],X:[-0.6,11]},fake:'HB',fa:[-1.5,-9],qb:[-6.4,0.6],r:{TE:[[0.4,0.6],[0.9,-1.6],[2.2,-4.2],[4.8,-6.6],[11,-8.2],[19,-8.6]],Z:[[8,1.2],[15,2.6],[22,7.5]],FB:[[7,1.2],[13,2.3],[19,10]],X:[[9,0],[11.5,0.2],[10.5,1.2]]},d:'Fake the toss to H to pull in the flat defender. Z and F run double posts to take the safety and corner, so Y wheels up the sideline behind them. X runs a comeback on the far side.'},
  {n:'Jet Fake Y Corner',t:'pass',lbl:{HB:'H',FB:'F',TE:'Y'},pos:{QB:[-4,0],HB:[-1.8,-9],X:[-0.6,-6.5],TE:[-1.2,3.8],FB:[-1.2,7.9],Z:[-0.6,13]},mo:{HB:[-2.6,-2.2]},fake:'HB',fa:[-3,11],qb:[-5.4,0],r:{X:[[10.5,0],[10.5,-4]],FB:[[3,0],[6,-1.1],[9.5,-3],[13,-8.5]],TE:[[1.8,2.6],[10,3.7],[14,11.8]],Z:[[11,0],[16,-5.5]]},d:'H comes in jet motion for a fake that pulls the defense sideways. Z runs the post and F the crosser to clear out the coverage, so Y breaks to the corner behind them. X runs an out on the far side.'},
 ]},
 wingshot:{name:'Wing-T Shotgun',gun:true,pos:{QB:[-5,0],RB:[-5,-1.8],TE:[-0.6,3.8],WB:[-1.6,5.2],SE:[-0.6,-16],SL:[-1.2,-8]},plays:[
  {n:'Jet Sweep',t:'run',c:'SL',mo:{SL:[-1.6,-4]},mesh:[-2,0],aim:[3,8],d:'Slot comes in jet motion and races for the corner.'},
  {n:'Gun Buck Sweep',t:'run',c:'RB',mesh:[-3.5,0.5],aim:[4,8],d:'The Wing-T classic, now from the gun.'},
  {n:'QB Power',t:'run',c:'QB',aim:[3,2],d:'Quarterback follows the pulling guard.'},
  {n:'Gun Waggle',t:'pass',qb:[-2,-7],r:{SE:[[12,0],[28,7]],SL:[[2,0],[5,14]],TE:[[9,0],[22,8]],WB:[[3,0],[14,-6]],RB:[[0,-3],[2,-10]]},d:'Boot off the sweep fake. Hit the drag or the corner.'},
  {n:'Motion Bomb',t:'pass',qb:[-3,0],r:{SE:[[35,0]],SL:[[12,0],[30,6]],WB:[[32,0]],TE:[[6,0],[5,0]]},d:'Max protect. Take the shot deep.'},
  {n:'Boot Arrow Screen',t:'pass',pos:{QB:[-3,0],RB:[-3,2],TE:[-1.4,4.4],H:[-1.4,-4.4],X:[-0.6,-11],Z:[-0.6,-17]},mo:{H:[-1.4,0.5]},fake:'H',fa:[0,14],qb:[-4,-6],r:{TE:[[-0.5,-6],[0,-14],[0.5,-18]],RB:[[1,2],[8,8]]},d:'H in jet motion one way, QB boots back. Y leaks out on the arrow screen behind the X and Z blocks.'},
  {n:'TE Arrow Counter Bluff',t:'pass',pos:{QB:[-4,1],HB:[-4,-0.8],TE:[-0.6,4.1],FB:[-1.6,4.9],Z:[-1.4,10],X:[-0.6,14]},mo:{Z:[-1.4,-3]},fake:'HB',fa:[3,0],qb:[-5,1],r:{FB:[[-0.5,-6],[0,-20]],Z:[[0,-10],[8,-16]],X:[[30,0]]},d:'Z motions across, H bluffs counter up the middle. F slips out on the arrow screen.'},
  {n:'Razor Pylon',t:'pass',pos:{QB:[-4,0],HB:[-4,1.5],X:[-0.6,-12],TE:[-1.4,-17],Z:[-0.6,7],FB:[-1.6,8.5]},mo:{TE:[-1.4,3]},qb:[-4,1],r:{TE:[[1,3],[3,12]],Z:[[6,0],[18,7]],FB:[[3,-3],[3,2]],X:[[9,0],[9,-5]],HB:[[-1,-1],[-1,4],[0,9]]},d:'Y in razor motion to the flat, Z pylon, F race pivot. H fakes and leaks out late.'},
  {n:'Counter Motion Z Cross',t:'pass',lbl:{FB:'F',TE:'Y'},pos:{QB:[-3.1,0],H:[-3.4,1.3],TE:[-0.8,-3.75],Z:[-0.6,-9.3],FB:[-0.8,-12],X:[-0.6,7.8]},mo:{FB:[-0.8,-7.3]},pull:{LG:[0.5,4]},fake:'H',fa:[-0.5,4.5],qb:[-4,-0.5],r:{Z:[[3.9,-7.8],[6.1,-5.6],[6.9,2.1],[7.2,6.5]],X:[[8.9,5],[12.2,8.2],[16,12]],FB:[[-4.3,-1.5],[-3.8,5.8]]},d:'F goes in motion behind the formation and the guard pulls: counter action with the backs flowing one way. H takes the fake. Z climbs and drags across the field at about seven yards (the target), X stems up the right side and breaks out on the corner. Y stays in to block the end.'},
  {n:'GH Counter Wheel',t:'pass',pos:{QB:[-3.1,0],FB:[-3.1,-2],TE:[-0.6,-3.75],H:[-1.6,-2.5],Z:[-1.2,6.3],X:[-0.6,12]},pull:{LG:[0.5,3.2]},fake:'Z',fa:[-3,-9],qb:[-5,0],r:{H:[[0.3,3],[0.6,6.5],[4,10],[10,13.5]],FB:[[1.6,1.5],[3.8,4],[4.8,10.6]],X:[[6.5,-0.7],[16,-4.3]]},d:'Counter action with the guard pulling. L fakes the end-around. H wheels up the sideline (1), F checks to the flat (2), R clears out on the post as the alert.'},
  {n:'Pony Jet Wheel',t:'pass',pos:{QB:[-4.6,0],TE1:[-0.6,-3.9],TE2:[-0.6,3.8],H:[-1.8,-3.4],RB:[-1.8,-2.2],Z:[-1.8,-1]},mo:{Z:[-1.8,6.3]},qb:[-3,2],r:{Z:[[1.8,4.4],[4,5.8],[6.6,6.4],[18,6.6]],TE2:[[2.5,0],[4,0],[20,0]]},d:'Three backs in a row. Z jets across and turns it up on the wheel. Y chips, then runs the seam. RB and H kick out to the right as the QB rolls behind them.'},
  {n:'Orbit Wheel Post',t:'pass',pos:{QB:[-4.2,0],HB:[-4.5,-1.8],FB:[-1.4,-8.1],Z:[-0.6,-6],WB:[-1.3,-3.8],X:[-0.6,12.5]},mo:{FB:[-2.7,2.7]},qb:[-6.5,0],r:{FB:[[0.8,-5],[2.5,-10.8]],HB:[[2,-1.5],[5,-3.5],[13.2,-4.2]],Z:[[6.9,1.2],[12.8,6.1]],WB:[[3,-2.5],[7,-5],[12.1,-6.2]],X:[[3.6,0],[5.4,-5]]},d:'F orbits across and swings back to the left. Y wheels up the sideline, H runs straight up the seam, Z bends in on the post. X runs the backside dig.'},
  {n:'Jet Fake Reverse',t:'run',c:'Z',pos:{QB:[-2.9,0],X:[-0.6,-5.8],Z:[-2,-6.8],FB:[-1.7,-3.4],TE:[-0.6,3.75],H:[-1.3,8.3]},mo:{H:[-1.3,4]},mesh:[-2.2,-0.4],aim:[6,5.5],fake:'H',fa:[-3.5,-9],d:'H jets across for the fake sweep left. The QB spins and hands to Z on the reverse back right, and Z turns it up the sideline.'},
  {n:'Throwback Reverse Fake',t:'pass',pos:{QB:[-2.8,0],HB:[-2.8,-1.4],TE:[-0.6,-3.9],X:[-0.6,5.1],Z:[-1.7,3.8],FB:[-1.8,-3.4]},mo:{Z:[-1.4,-5.9]},fake:'X',fa:[-1.6,-4.7],qb:[-4.5,0],r:{Z:[[2.7,0],[8,1],[13,2.5]],FB:[[0.3,-4],[0.8,-9]],TE:[[0.5,-1.6],[2,-3.8],[11.6,-6.2]]},d:'Z motions across, X fakes the reverse left. Z slips up the left side and goes deep. F runs to the flat, Y releases late up the sideline.'},
 ]},
 // unbalanced line: the left tackle lines up outside the right tackle
 heavy:{name:'Heavy Tackle-Over',gun:false,ol:[3.75,-1.25,0,1.25,2.5],pos:{QB:[-1,0],FB:[-4,0],HB:[-5.6,0],TE1:[-0.6,5],TE2:[-0.6,-2.5],WB:[-1.6,6.4]},plays:[
  {n:'Influence Trap',t:'run',c:'FB',aim:[4,-1],pull:{RG:[-1.6,5]},d:'Guard pulls away without blocking to bait the tackle. Fullback hits right behind him.'},
  {n:'G Belly',t:'run',c:'HB',aim:[4,5],pull:{LG:[0.6,4.6]},d:'Backside guard folds to the edge. Halfback follows him off the overloaded side.'},
  {n:'Tackle-Over Power',t:'run',c:'HB',aim:[3,3],pull:{LG:[0.8,3.2]},fake:'FB',fa:[3,-2],d:'Six blockers to the strong side. Fullback fakes the trap first.'},
  {n:'QB Follow',t:'run',c:'QB',aim:[3,1.5],d:'Goal-line push. Quarterback follows the wedge.'},
  {n:'Heavy Play-Action',t:'pass',qb:[-6,0],fake:'HB',fa:[3,5],r:{TE1:[[3,0],[4,-12]],TE2:[[14,0],[24,-5]],WB:[[10,0],[22,6]],FB:[[1,3],[4,9]]},d:'Sell G Belly. Backside end slips behind the linebackers.'},
  {n:'Unbalanced Toss',t:'run',c:'HB',ol:[-2.5,-1.25,0,1.25,2.5],pos:{QB:[-1,0],FB:[-2.7,-1.9],HB:[-4.6,0],X:[-0.6,-5.1],TE2:[-1.1,-3.5],TE1:[-0.6,3.75]},mesh:[-4.6,-1.5],aim:[4.5,-8],pull:{LG:[1.3,-6.8]},fake:'TE2',fa:[2.4,-9.4],d:'Toss to H around the left edge. The guard and the wing tight end pull to lead, X blocks down. F and the QB fake right.'},
 ]},
 wishbone:{name:'Wishbone',gun:false,pos:{QB:[-1,0],FB:[-3.5,0],HB:[-5,-2.4],RB:[-5,2.4],TE:[-0.6,3.8],SE:[-0.6,-15]},plays:[
  {n:'Fake Drop Draw',t:'run',c:'HB',pos:{QB:[-1.5,0],HB:[-6.5,0],TE:[-1,5.3],FB:[-1,7],X:[-0.6,-8.5],Z:[-0.6,10.6]},mo:{FB:[-4,3.7]},mesh:[-3.4,-0.9],aim:[8,-1.5],d:'QB drops like a pass. F jets behind him to kick out the left end and Y wraps inside. H takes the late handoff and hits the gap left of center.'},
  {n:'Motion Slip Screen',t:'pass',pos:{QB:[-1.5,0],H:[-6.5,0],TE:[-0.6,-3.75],FB:[-1,-6],X:[-0.6,10.8],Z:[-1.9,-12.6]},mo:{Z:[-1,9.9]},pull:{RG:[4.3,4],RT:[10,8.5]},qb:[-4.5,-1],r:{Z:[[4.4,-0.5],[5.4,-1.1]],H:[[3,-2],[5,-4.9]]},d:'Z motions across to the right slot and takes the quick screen. The right guard and tackle release downfield to lead him. X stalks the corner, Y and F seal the left, H is the check-down.'},
  {n:'Post-Corner Double Move',t:'pass',pos:{QB:[-1.5,0],HB:[-6,0],TE:[-0.6,3.75],FB:[-1,-5.7],X:[-0.6,-10.8],Z:[-1.4,-12.4]},qb:[-7,0],r:{X:[[3.7,1.5],[20.7,17.7]],Z:[[12.5,0],[15.7,-2.7],[20.8,1.9]],FB:[[3.1,-4.6],[4.7,-12.6]],HB:[[5,2.1],[9.6,0.9]]},d:'X cuts across the field on the deep post. Z stems up, breaks out and climbs back to the corner. F works the left flat, H slips up the middle late and Y stays in to protect. Deep drop.'},
  {n:'Triple Option',t:'option',c:'FB',aim:[4,1],keep:[3,7],d:'Read the dive. Give to the fullback or the QB takes the edge.'},
  {n:'Counter Trap',t:'run',c:'HB',aim:[4,2],fake:'RB',fa:[3,-6],d:'Fake one way, halfback cuts back behind the trapping guard.'},
  {n:'Lead Sweep',t:'run',c:'RB',aim:[3,9],d:'Fullback and halfback lead around the corner.'},
  {n:'QB Power',t:'run',c:'QB',aim:[3,2.5],pull:{LG:[0.4,2.4]},d:'Compact backfield, quarterback follows the pulling guard.'},
  {n:'Naked Boot',t:'pass',qb:[-3,-8],fake:'FB',fa:[3,3],r:{SE:[[12,0],[26,-6]],TE:[[3,0],[6,-14]],HB:[[0,-3],[3,-12]],RB:[[2,0],[22,0]]},d:'Fake the dive, QB boots away with no blocker. Drag, flat or corner.'},
 ]},
 // wide line splits and receivers set deep off the line
 canadian:{name:'Wide Canadian',gun:true,split:1.45,pos:{QB:[-4.5,0],RB:[-4.5,1.8],X:[-3,-21],Z:[-3,20],H:[-1.5,-12],SL:[-1.5,11]},plays:[
  {n:'Smash Stretch',t:'pass',qb:[-2,0],r:{X:[[5,0]],H:[[10,0],[18,-6]],Z:[[5,0]],SL:[[10,0],[18,6]],RB:[[1,4],[3,8]]},d:'Hitches outside, corners over the top. Stretch the deep halves.'},
  {n:'All Go',t:'pass',qb:[-3,0],r:{X:[[32,0]],Z:[[32,0]],H:[[30,2]],SL:[[30,-2]],RB:[[0,-4],[4,-9]]},d:'Four verticals from wide splits. Pick the one-on-one.'},
  {n:'Wide Zone',t:'run',c:'RB',aim:[3,8],d:'Wide splits thin the box. Run it to the perimeter.'},
  {n:'QB Draw',t:'run',c:'QB',aim:[5,-1],d:'Receivers clear everyone out. Quarterback runs up the middle.'},
  {n:'Bubble Screen',t:'pass',qb:[-5,0],r:{SL:[[-1,2],[1,4]],Z:[[3,0],[3,-1]],H:[[12,0]],X:[[25,0]],RB:[[2,-3],[10,-3]]},d:'Quick throw to the slot, let him work in space.'},
 ]},
 // three receivers stacked on the weak side
 stack:{name:'Triple Stack',gun:true,pos:{QB:[-5,0],RB:[-5,-1.8],X:[-0.6,-17],H:[-1.8,-17],SL:[-3,-17],Z:[-0.6,16]},plays:[
  {n:'Switch Verticals',t:'pass',qb:[-3,0],r:{X:[[3,0],[3,4],[30,4]],H:[[3,0],[3,-3],[30,-3]],SL:[[6,0],[8,8]],Z:[[30,0]],RB:[[0,3],[4,9]]},d:'Stacked receivers cross their releases. Shot down the sideline.'},
  {n:'Jet Sweep',t:'run',c:'SL',mo:{SL:[-1.6,-5]},mesh:[-2.2,0],aim:[3,10],d:'Back of the stack comes in jet motion and races for the edge.'},
  {n:'Jet Fake QB Follow',t:'run',c:'QB',aim:[3,1.5],mo:{SL:[-1.6,-5]},fake:'SL',fa:[3,10],d:'Fake the jet sweep. Quarterback follows inside.'},
  {n:'Jet Fake Boot',t:'pass',qb:[-3,-8],mo:{SL:[-1.6,-5]},fake:'SL',fa:[3,10],r:{X:[[12,0],[24,-6]],H:[[14,0],[28,0]],Z:[[3,0],[6,-20]],RB:[[0,-3],[2,-10]]},d:'Jet one way, boot the other. Drag, flat or corner.'},
  {n:'Stack Bubble',t:'pass',qb:[-5.5,0],r:{SL:[[-1,-2],[-0.5,-5]],X:[[25,0]],H:[[6,0],[8,6]],Z:[[12,0],[12,-6]],RB:[[1,3],[5,5]]},d:'Front two clear out deep and inside, the third catches the bubble in space.'},
  {n:'Triple Slant Cirque',t:'pass',pos:{QB:[-4.4,0],HB:[-4.6,-2.4],TE:[-0.5,-9.3],FB:[-0.4,-15.8],Z:[-0.6,-22],X:[-0.6,11.9]},qb:[-6,0],r:{Z:[[5.2,0],[12.1,6.7]],FB:[[5.5,0],[11.7,4.9]],TE:[[4.7,0],[12.3,8.9]],X:[[3.5,-1.5],[12.1,-1.3],[13.7,-2.1],[15.6,11.7]]},d:'Trips slants: Z slant, F thin, Y inside slant. X runs the cirque on the backside. H blocks.'},
  {n:'Goal Line Hammer',t:'pass',pos:{QB:[-3,0],FB:[-3,1.6],TE:[-0.6,-4.6],Z:[-1.6,-6],H:[-1.8,-4.1],X:[-0.6,9]},mo:{FB:[-3,6.9]},qb:[-4,0],r:{TE:[[4.3,3.9]],H:[[5.6,-2.6]],Z:[[3.4,1.3],[9.2,1.4],[10.1,3.5],[10.1,5.8]],X:[[3.1,0],[8,2.1]],FB:[[-0.6,-13.9],[2.2,-21.6]]},d:'Y and H to the goal line, Z to the back end line, X goal-line fade. F motions right, then leaks back left as the alert.'},
 ]},
 // two running backs beside the quarterback in the gun
 split:{name:'Gun Split Backs',gun:true,pos:{QB:[-5,0],RB:[-5,-1.8],HB:[-5,1.8],X:[-0.6,-17],Z:[-1.2,16],TE:[-0.6,3.8]},plays:[
  {n:'Shallow Cross Mesh',t:'pass',pos:{QB:[-4.9,0],RB:[-4.7,-2.4],H:[-1.6,21],TE:[-0.6,9.9],X:[-0.9,12],Z:[-0.6,-14.8]},mo:{RB:[-4.6,-7],H:[-1.5,7.8]},qb:[-5.5,0],r:{Z:[[3.2,4.4],[4.6,10],[4.7,21.8]],H:[[4.3,-1.8],[5.8,-3.6],[6.8,-10.7],[7.2,-19.1]],RB:[[1.8,4.1],[4.2,10.1],[6.1,15.3],[7.7,19]],TE:[[3.1,-0.1],[5.3,-1.3],[7.2,-5.4],[8.2,-13.3]],X:[[4.5,0],[7.1,-0.7],[9.2,-3.7],[10.6,-8.9],[11.4,-12.1]]},d:'H motions in from the far right while the back slides out left. Z, H and the back all cross the field at different depths while Y and X climb the deep curl and corner. Find the open crosser.'},
  {n:'Swing Screen Left',t:'pass',pos:{QB:[-4.4,0],FB:[-5.3,-4.3],HB:[-5.2,-2.2],TE:[-0.6,-8.3],Z:[-1.8,-11.8],X:[-0.6,14.7]},qb:[-5,0],r:{FB:[[-0.4,-3.7],[0.9,-9.6]],X:[[3.6,-1.2],[7.6,-5.4]]},d:'F swings out to the left flat behind blockers. Y and Z stalk the corners, X comes back as the outlet, H and the line sell pass protection. Hit F and follow the wall.'},
  {n:'Overhang Dig Read',t:'pass',pos:{QB:[-4.5,0],HB:[-5,1.7],TE:[-1.6,-5.3],FB:[-1.5,-8.9],Z:[-0.6,-11.8],X:[-0.6,14.4]},mo:{FB:[-2.2,9.1]},fake:'HB',fa:[1.5,-3],pull:{LG:[3.7,3.4]},qb:[-5,-0.5],r:{Z:[[7,0],[7,4.4]],X:[[12,0],[13,-5]],FB:[[3.6,5],[4.2,11]]},d:'H fakes left, the left guard folds across and Y kicks out. F motions over and runs the flat under X while Z digs left and X digs right. Read the overhang defender and throw to the open side.'},
  {n:'Split Zone Read',t:'option',c:'RB',mesh:[-3.4,0.7],aim:[4,1],keep:[3,-8],d:'One back takes the zone, the other arcs to block. QB reads the end.'},
  {n:'RPO Glance',t:'pass',qb:[-5,0],rpo:{c:'RB',aim:[4,1],t:0.95},r:{X:[[8,0],[16,4]],Z:[[5,0],[5,-1]],TE:[[2,0],[4,-4]]},d:'Throw the glance if the safety bites. Hold it and the back gets the zone.'},
  {n:'Counter Bash',t:'run',c:'HB',mesh:[-3.4,-0.8],aim:[4,-3],pull:{RG:[-1,-3]},fake:'RB',fa:[3,4],d:'Back fakes one way, the other back takes counter behind the pulling guard.'},
  {n:'Mesh',t:'pass',qb:[-2,0],r:{X:[[5,0],[6,22]],TE:[[5,0],[6,-16]],Z:[[14,0],[24,-6]],RB:[[0,-3],[3,-9]],HB:[[1,3],[3,8]]},d:'West Coast: two shallow crossers rub past each other. Hit one in stride.'},
  {n:'Yankee Shot',t:'pass',qb:[-7,0],fake:'HB',fa:[3,2],r:{X:[[12,0],[22,14]],Z:[[18,0],[34,-6]],TE:[[6,0],[6,-3]],RB:[[0,-3],[2,-6]]},d:'Play-action. Deep over and a post. Take the shot.'},
  {n:'Double Post RB Corner',t:'pass',pos:{QB:[-4.2,0],FB:[-4.4,-3.3],HB:[-4.3,3.3],TE:[-0.6,-5.4],Z:[-1.4,14],X:[-0.6,21]},qb:[-6,1.8],r:{Z:[[11,-2],[18,-14.5]],X:[[12,0],[20,-6.3]],HB:[[8.5,3.8],[14.4,3.8],[20.4,22]],FB:[[1.5,5.8],[5.5,17.8],[6.2,27]]},d:'Z and X both run posts. H runs a corner out of the backfield, F crosses to the flat. Y stays in to block.'},
  {n:'Counter Read Orbit',t:'option',c:'RB',pos:{QB:[-3.5,0],RB:[-4.3,-1.2],FB:[-3.5,1.6],H:[-1,-7.6],X:[-0.6,-16],Z:[-0.6,12]},mo:{H:[-3.3,-2]},mesh:[-3.4,0.3],aim:[3,3],keep:[3.5,-9.4],pull:{LT:[2.8,2.7],LG:[0.3,3]},fake:'H',fa:[3.6,-13.8],d:'GT counter to the RB with H on orbit motion. QB reads the backside end: give, or keep it left with H swinging out wide. F leads up on the free safety, Z stalks the corner.'},
  {n:'Scissors Backfield',t:'pass',pos:{QB:[-3.4,0],HB:[-3.6,-1.3],FB:[-3.6,1.25],TE:[-0.6,-3.85],Z:[-1.2,8.6],X:[-0.6,12.9]},pull:{LG:[0.3,3.4]},qb:[-5.5,0],r:{HB:[[1.5,3.3],[4,6.5],[6,14.6]],FB:[[1.5,4.5],[10,4.5],[13,12]],Z:[[5.5,-1.8],[10,-10.7]],X:[[7.9,-1.9],[11.2,-8.5]]},d:'Heavy play-action with the guard pulling draws in the linebackers. Z runs the post and X the corner-post. F slips out and up the seam to the corner, wide open. H runs to the flat.'},
  {n:'Seam Wheel Verticals',t:'pass',pos:{QB:[-3.6,0],HB:[-4,1.8],FB:[-2,-5.5],TE:[-0.6,-6.9],Z:[-1.3,-11.4],X:[-0.6,5.8]},mo:{FB:[-2.7,-2.4]},qb:[-5,0.4],r:{Z:[[24,0]],TE:[[25,0]],X:[[2.8,-1.8],[5,-3],[11.3,-2.9],[18,-2.9]],HB:[[1.5,2.5],[3.8,5.7],[11,7.3],[16,7.4]],FB:[[0.5,5],[1.5,10.5]]},d:'Verticals: Z and Y go deep up the left side. X releases inside and climbs the seam. H checks, then wheels up the right sideline. F motions and swings to the right flat.'},
  {n:'H Wheel Cross',t:'pass',pos:{QB:[-2.9,0],HB:[-2.9,-1.8],X:[-0.6,-11.8],FB:[-1.3,-7.1],TE:[-1.3,3.7],Z:[-0.6,8.2]},qb:[-5,0],r:{X:[[11,0],[22,0]],FB:[[2.9,0],[4,-0.5],[4.6,-6.2]],TE:[[1.8,0],[8,1],[14,1.9]],Z:[[1.3,0.3],[4.4,-8.9]],HB:[[2.4,0.1],[4.4,1.8],[4.8,5.1],[5.4,6.8],[11.8,11.7]]},d:'H swings across the formation and wheels up the right sideline. Z crosses deep, Y runs the seam, X goes, F sits on a short out.'},
  {n:'GT Counter',t:'run',c:'RB',pos:{QB:[-2.9,0],RB:[-3.1,-1.5],HB:[-3,1.5],X:[-0.6,-7.6],Z:[-1.5,-7.9],TE:[-0.6,3.8]},mesh:[-3,0.2],aim:[3.5,2.7],pull:{LG:[0.3,4.4]},fake:'HB',fa:[2.3,3.4],d:'H jabs left, then counters back right behind the pulling guard. F leads and kicks out the end. QB fakes left.'},
  {n:'GT Counter Orbit',t:'run',c:'RB',lbl:{TE:'Y'},pos:{QB:[-5,0],RB:[-5.2,-2.3],X:[-2.2,-8.5],H:[-2.6,2.6],TE:[-0.6,8.4],Z:[-0.6,15.6]},mo:{X:[-6.6,2.2]},mesh:[-4.8,-1.2],aim:[4,-4.5],pull:{RG:[0.4,-4.2],RT:[1.6,-3.4]},fake:'X',fa:[-1.5,10],d:'X orbits behind the quarterback and keeps running to the right flat, pulling the defense that way. The right guard kicks out the end and the right tackle wraps up to the linebacker. The back takes counter left behind them.'},
  {n:'Crack Toss G Lead',t:'run',c:'RB',lbl:{TE:'L',TE2:'Y'},pos:{QB:[-5,0],RB:[-5,1.6],X:[-0.6,-6.2],TE:[-0.6,-3.75],H:[-2.4,-4.6],TE2:[-2.4,-3]},mesh:[-5.4,-1.5],aim:[5,-7.5],pull:{LG:[1.4,-5.6]},d:'Everything to the left. X cracks the safety, H kicks out the corner, Y blocks the outside linebacker and L blocks down. The left guard pulls around them and leads. The back takes the toss behind the quarterback and runs off the edge.'},
 ]},
 // both backs to the same side
 twin:{name:'Gun Twin Backs',gun:true,pos:{QB:[-5,0],RB:[-5,1.8],HB:[-4.5,3.6],X:[-0.6,-17],Z:[-1.2,-10],TE:[-0.6,3.8]},plays:[
  {n:'RPO Bubble',t:'pass',qb:[-5,0],rpo:{c:'RB',aim:[4,-1],t:0.95},r:{Z:[[-1,-2],[-0.5,-5]],X:[[3,0],[3,1]],TE:[[5,0],[5,-2]]},d:'Box loaded? Throw the bubble. If not, hand it off.'},
  {n:'Lead Power',t:'run',c:'RB',mesh:[-3.4,0.8],aim:[3,3],pull:{LG:[0.6,2.6]},d:'Second back leads through the hole, guard pulls behind him.'},
  {n:'Speed Option',t:'option',c:'HB',mesh:[-4.2,6.5],aim:[3,10],keep:[3,5],d:'Quarterback attacks the edge: pitch it or keep it.'},
  {n:'Stick',t:'pass',qb:[-2,0],r:{TE:[[6,0],[6,-1]],RB:[[0,3],[2,9]],X:[[24,0]],Z:[[6,0],[6,2]],HB:[[2,0],[6,-3]]},d:'West Coast stick: sit down at six yards or hit the flat.'},
  {n:'Post-Wheel',t:'pass',qb:[-3,0],r:{Z:[[12,0],[26,4]],X:[[30,0]],HB:[[1,4],[4,9],[28,9]],RB:[[1,-2],[3,-4]],TE:[[10,0],[10,-6]]},d:'Post clears the corner, the back wheels up the sideline.'},
  {n:'Switch Seam Rail',t:'pass',pos:{QB:[-3,-0.5],TE:[-0.6,-4],X:[-1.4,3.2],FB:[-2.6,3.6],HB:[-3.8,2.4],Z:[-0.6,9]},qb:[-5,-1],r:{TE:[[4,-3],[16,-7],[30,-7]],HB:[[0,-4],[1,-12]],X:[[10,0.5],[12,0.3],[24,8]],FB:[[8,1],[30,-1]],Z:[[12,-1],[17,-14],[19,-24]]},d:'One-step fake. Y rail, Z high cross, F switch seam, X corner. H checks to the flat.'},
  {n:'Stack End Read',t:'option',c:'RB',pos:{QB:[-3.1,0],RB:[-3.4,1.7],FB:[-3.4,3.1],HB:[-3.4,4.5],TE:[-0.6,-3.9],X:[-0.6,-18]},mesh:[-2.9,0.9],aim:[3,9],keep:[4,-0.8],pull:{LG:[0.5,5.5]},d:'Three backs stacked right. QB reads the end: give to #5 around the edge or keep it inside. #99 and #1 lead the way.'},
  {n:'Post Shift Sweep',t:'run',c:'RB',pos:{QB:[-3.6,0],RB:[-3.7,6.5],HB:[-3.7,8.6],H:[-1,-3.5],X:[-0.6,9.2],Z:[-0.6,11.2]},mo:{H:[-1.2,7.1]},mesh:[-2.6,0],aim:[2,-6],pull:{RT:[0.3,-4.5]},fake:'HB',fa:[-0.9,14.4],d:'Post shift: H motions all the way across and everything flows right. The QB carries out right and Y swings, while the RB takes it back left behind the pulling tackle.'},
  {n:'Fake Counter Wheel',t:'pass',pos:{QB:[-2.8,0],RB:[-3.5,-1.8],Z:[-0.7,-11.9],FB:[-0.7,-7.8],TE:[-0.6,-3.7],X:[-0.6,8.1]},pull:{LT:[1,2]},qb:[-4.5,1],r:{RB:[[-0.1,-2.6],[2,-7.3],[8,-10.4],[11.8,-11.5]],TE:[[0.6,0.3],[4,-0.6],[9,-1.3]]},d:'Counter look with the tackle pulling right. H fakes it, then swings out and wheels up the left sideline. Y runs deep down the middle.'},
 ]},
 // unbalanced line plus three receivers to the same side
 overload:{name:'Gun Overload',gun:true,ol:[3.75,-1.25,0,1.25,2.5],pos:{QB:[-5,0],RB:[-5,-1.8],HB:[-5,1.8],TE:[-0.6,5],Z:[-1.2,12],X:[-0.6,18]},plays:[
  {n:'Overload Zone',t:'run',c:'HB',mesh:[-3.4,1.6],aim:[4,5],fake:'RB',fa:[3,-5],d:'Extra tackle on the strong side. Run behind him.'},
  {n:'RPO Slant',t:'pass',qb:[-5,0],rpo:{c:'RB',aim:[4,2],t:0.95},r:{X:[[2,0],[9,-6]],Z:[[4,0],[4,2]],TE:[[3,0],[5,-2]]},d:'Linebacker steps up, throw the slant behind him. Otherwise, hand off.'},
  {n:'QB Keep Read',t:'option',c:'RB',mesh:[-3.4,0.9],aim:[4,3],keep:[3,-7],d:'Everybody flows to the overload. QB keeps it back the other way.'},
  {n:'Flood',t:'pass',qb:[-3,2],r:{Z:[[10,0],[22,6]],TE:[[6,0],[8,6]],X:[[30,0]],RB:[[1,3],[4,9]]},d:'Second back stays in to block. Three levels to the overload side: go, corner, out.'},
  {n:'Overload Shot',t:'pass',qb:[-6,0],fake:'HB',fa:[3,5],r:{X:[[34,0]],Z:[[16,0],[30,-8]],TE:[[6,0],[7,-10]],RB:[[0,-3],[2,-8]]},d:'Sell the overload run, then go deep.'},
  {n:'QB Sweep Throwback',t:'pass',ol:[-1.25,1.25,0,2.5,5],pos:{QB:[-1.1,0],RB:[-5.8,0],TE:[-0.6,-2.5],TE1:[-0.6,-3.75],TE2:[-3.5,0.7],X:[-0.6,-10]},mo:{QB:[-4.3,0],RB:[-4.5,3.3],TE1:[-0.9,3.75],TE2:[-1.2,6.2],X:[-1.2,-7]},qb:[-6,6],r:{TE:[[0.2,-0.2],[0.4,-0.4],[0.6,-0.6],[2.5,-4],[3.5,-8],[4,-12]],X:[[5.4,2.5],[7,8.8],[9,13]]},d:'Shift: 69 slides from the left end to the right side, uncovering 82. QB backs out to the gun, 56 bumps to the wing, 23 and 81 reset. Then QB and 23 show sweep right, 82 blocks, delays out the back side and the QB throws it back. 81 runs the post and crosses deep.'},
 ]},
 // direct snap to the tailback (QB slot), blocking back (H slot) in the strong guard-tackle gap. Line: weak tackle, center, three strong.
 single:{name:'Unbalanced Single Wing',gun:true,lbl:{QB:'TB',H:'BB'},spd:{QB:8.0,H:6.8},ol:[-0.95,0.95,0,1.9,2.85],pos:{QB:[-4.5,0],FB:[-4,1.2],H:[-1.4,1.4],TE:[-0.6,3.8],WB:[-1.6,5.55],SE:[-0.6,-14]},plays:[
  {n:'Single Wing Power',t:'run',c:'QB',aim:[3,4],d:'Direct snap. Fullback and blocking back lead the tailback off tackle.'},
  {n:'Spinner',t:'run',c:'FB',mesh:[-4.3,0.6],aim:[4,0.5],fake:'WB',fa:[3,-6],d:'Tailback spins and gives to the fullback up the middle.'},
  {n:'Tailback Sweep',t:'run',c:'QB',aim:[3,9],pull:{LG:[0.6,4.6]},d:'Guard pulls and leads the tailback around the strong side.'},
  {n:'Wingback Reverse',t:'run',c:'WB',mesh:[-3.4,1.8],aim:[3,-9],fake:'FB',fa:[3,5],d:'Flow strong, wingback takes it back to the short side.'},
  {n:'Tailback Run-Pass',t:'pass',rp:true,qb:[-5,5.5],r:{WB:[[1,1.5],[3,4.5],[3.5,8.5]],TE:[[5,0],[8,2],[11,5.5]],SE:[[9,0],[20,7]]},d:'Tailback rolls right like the sweep. Hit the wingback in the flat, the tight end to the corner, or the split end deep. Nobody open? Tuck it and run.'},
  {n:'Direct Snap Sweep Pass',t:'pass',ol:[-2.5,-1.25,0,1.25,2.5],lbl:{QB:'F',FB:'QB'},pos:{QB:[-2.9,0],FB:[-2.2,-5.5],X:[-0.6,-7.9],Z:[-2.1,-7.6],H:[-1.5,4.7],TE:[-0.6,7.1]},pull:{RT:[0.5,6.5]},qb:[-4,6],r:{TE:[[1,-0.6],[1.3,-0.9],[8,-2],[14,0],[22,4]]},d:'Direct snap to F. He sweeps right behind the pulling tackle and H, then throws to Y slipping up the seam to the deep corner.'},
  {n:'Counter Solid QB Pop',t:'pass',ol:[-2.5,-1.25,0,1.25,2.5],lbl:{QB:'R',FB:'Q',H:'OT',WB:'OT',SE:'OT'},pos:{QB:[-4.6,0.4],FB:[-4.6,-1.8],SE:[-0.6,-3.75],TE:[-0.6,3.75],H:[-1.8,2.3],WB:[-1.8,3.5]},qb:[-3.3,0.4],r:{FB:[[0.5,-3],[4,-6],[11,-7.5],[22,-8]],TE:[[6,0],[13,-1.5],[22,-2]]},d:'Direct snap to R. He steps up like the counter while both backfield tackles pull left, then pops it to Q swinging out of the backfield and up the left side. Y runs the seam as the second look.'},
 ]},
 // plays drawn up from the coaching diagrams; each one lines up its own way (pos on the play)
};
const FORM_KEYS=['wingt','dblwing','single','pistol','wingshot','heavy','wishbone','canadian','stack','split','twin','overload'];
const STARS={wingt:['QB','HB','SE'],dblwing:['QB','W2','TE2'],pistol:['QB','RB','Z'],wingshot:['QB','RB','SE'],heavy:['QB','HB','FB'],wishbone:['QB','FB','HB'],canadian:['QB','X','SL'],stack:['QB','Z','SL'],split:['QB','RB','HB'],twin:['QB','RB','X'],overload:['QB','HB','X'],single:['QB','FB','WB']};
const LASTN=['Jackson','Robinson','Harris','Washington','Jefferson','Coleman','Brooks','Mitchell','Simmons','Bennett','Hayes','Banks','Foster','Gaines','Tolliver','Pettaway','Merriweather','Battle','Fountain','Hollins','Rucker','Strickland','Dorsey','Whitfield','Crump','Givens','Bynum','Toussaint','Peoples','Lockett'];
const FIRSTI='ABCDEJKLMRTQ';
const NUMR={QB:[1,19],FB:[30,45],HB:[20,39],RB:[20,39],WB:[1,29],W1:[1,29],W2:[1,29],TE:[80,89],TE1:[80,89],TE2:[80,89],SE:[1,19],X:[1,19],Z:[80,89],H:[1,19],SL:[1,19],LT:[70,79],LG:[60,69],C:[50,59],RG:[60,69],RT:[70,79],DL:[90,99],LB:[40,59],CB:[1,29],S:[20,39]};
function rosterFor(T){
  if(T._roster)return T._roster;
  let h=0;for(const ch of T.id)h=h*31+ch.charCodeAt(0);
  const r=mulberry(h),ro={},used=new Set();
  for(const role of ['QB','FB','HB','RB','WB','W1','W2','TE','TE1','TE2','SE','X','Z','H','SL']){let ln;do{ln=LASTN[Math.floor(r()*LASTN.length)];}while(used.has(ln));used.add(ln);ro[role]=FIRSTI[Math.floor(r()*FIRSTI.length)]+'.'+ln;}
  const nums=new Set();ro._n={};for(const role of Object.keys(NUMR)){if(role==='DL'||role==='LB'||role==='CB'||role==='S')continue;let n;do{n=NUMR[role][0]+Math.floor(r()*(NUMR[role][1]-NUMR[role][0]+1));}while(nums.has(n));nums.add(n);ro._n[role]=n;}
  return T._roster=ro;
}

/* ================= STATE ================= */
const G={camZoom:true,phase:'title',gen:0,time:0,t:0,frame:0,ents:[],floats:[],parts:[],conf:[],home:TEAMS[0],away:TEAMS[1],score:[0,0],quarter:1,clock:QLEN,
 ballOn:25,ballY:MIDY,down:1,toGo:10,form:'wingt',play:null,flip:1,hurry:false,twoPt:false,ot:false,
 ball:{air:false,x:-100,y:0,z:0},holder:null,carrier:null,qb:null,bandT:0,cheerT:0,shake:0,lastPlay:null,deadT:0,res:null,
 songIdx:-1,poss:'home',htT:0,aiming:false,routeRecs:[]};
const cam={x:20,y:null,z:1};
const keys={up:false,down:false};
const ptr={down:false,sx:0,sy:0,x:0,y:0,t0:0,moved:false,id:null};
const losX=()=>10+G.ballOn;
function later(s,fn){const g=G.gen;setTimeout(()=>{if(g===G.gen)fn();},s*1000);}

/* ================= CANVAS ================= */
// Side-on view at 2x detail: the whole field width is always on screen, the camera scrolls sideways.
const view=$('view'), vctx=view.getContext('2d');
const buf=document.createElement('canvas'), bctx=buf.getContext('2d');
const wbuf=document.createElement('canvas'), wctx=wbuf.getContext('2d');
let ctx=wctx;
const PXX=22, HUDH0=28, BOTH=36, SIDEH=64, STANDH=96, AIMK=3.4, MINPXY=6.4, MAXPXY=18;
const MINVH=HUDH0+SIDEH+BOTH+Math.round(FW*MINPXY), MAXVH=HUDH0+SIDEH+BOTH+Math.round(FW*MAXPXY);
let HUDH=HUDH0;
let SL=0,SR=0,ST=0,SB=0, WW=0, ZMIN=1, WH=0, CROP={x:0,y:0,z:1}, rotLock=false, PXY=MINPXY, FH=Math.round(FW*MINPXY), VW=900, VH=MINVH, fieldTop=HUDH+SIDEH, camPx=0, fieldCanvas=null, fieldKey='', fontReady=false, compact=false, portrait=false;
let lvhProbe=null;
function screenBox(){const w=$('wrap'),r=w?w.getBoundingClientRect():null;let sw=innerWidth,sh=innerHeight;
  try{if(!lvhProbe){lvhProbe=document.createElement('div');lvhProbe.style.cssText='position:fixed;left:0;top:0;width:1px;height:100lvh;visibility:hidden;pointer-events:none';document.body.appendChild(lvhProbe);}
    const lh=lvhProbe.getBoundingClientRect().height;if(lh>50&&lh<sh*1.25)sh=Math.max(sh,Math.round(lh));}catch(_){}
  if(r&&r.width>50&&r.height>50){sw=Math.max(sw,Math.round(r.width));sh=Math.max(sh,Math.round(r.height));}
  const de=document.documentElement;sw=Math.max(sw,de.clientWidth||0);sh=Math.max(sh,de.clientHeight||0);return{sw,sh};}
function resize(){
  const {sw,sh}=screenBox(), dpr=window.devicePixelRatio||1;
  const touch=matchMedia('(pointer:coarse)').matches&&!matchMedia('(pointer:fine)').matches;
  // phones and tablets only: computers get a "play on mobile" screen
  const desktop=!(navigator.maxTouchPoints>0||'ontouchstart' in window);
  $('deskBlock').classList.toggle('hide',!desktop);
  portrait=sh>sw;
  rotLock=desktop;
  $('rotate').classList.add('hide');
  document.body.classList.toggle('upright',portrait);
  HUDH=portrait?54:HUDH0;
  let s;
  if(portrait){VW=480;s=sw*dpr/VW;VH=Math.round(sh*dpr/s);}
  else{
    const W=Math.max(sw,sh), Hh=Math.min(sw,sh);
    VH=MINVH; s=Hh*dpr/VH; VW=Math.round(W*dpr/s);
    if(VW>1100){VW=1100;s=W*dpr/VW;VH=Math.round(Math.min(Hh*dpr/s,MAXVH));}
    else if(VW<700){VW=700;s=W*dpr/VW;VH=Math.round(Math.min(Hh*dpr/s,MAXVH));}
  }
  compact=VW<640;
  // safe area (Dynamic Island, home bar) in canvas pixels
  let si=window.__SAFE;
  if(!si){const pr=document.createElement('div');pr.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.appendChild(pr);const cs=getComputedStyle(pr);si={t:parseFloat(cs.paddingTop)||0,r:parseFloat(cs.paddingRight)||0,b:parseFloat(cs.paddingBottom)||0,l:parseFloat(cs.paddingLeft)||0};pr.remove();}
  G.safeCss=si; document.body.classList.toggle('stickmode',steerMode==='stick');
  const kv=dpr/s; SL=Math.round(si.l*kv); SR=Math.round(si.r*kv); ST=Math.round(si.t*kv); SB=Math.round(si.b*kv);
  compact=VW-SL-SR<640;
  PXY=Math.min(MAXPXY,(VH-HUDH-SIDEH-BOTH)/FW); FH=Math.round(FW*PXY); fieldTop=STANDH+VH-BOTH-FH; WH=VH+STANDH; WW=Math.round(VW*1.3); ZMIN=Math.max(VW/WW,VH/WH)+0.001;
  buf.width=VW; buf.height=VH; wbuf.width=WW; wbuf.height=WH;
  view.width=Math.round(VW*s); view.height=Math.round(VH*s);
  view.style.width=(view.width/dpr)+'px'; view.style.height=(view.height/dpr)+'px';
  const css=s/dpr, r=view.getBoundingClientRect(), st=document.documentElement.style;
  st.setProperty('--hud',(HUDH*css)+'px'); st.setProperty('--bot',(BOTH*css)+'px');
  st.setProperty('--cvt',r.top+'px'); st.setProperty('--cvb',r.bottom+'px');
  st.setProperty('--cvbo',Math.max(0,sh-r.bottom)+'px');
  st.setProperty('--cvl',Math.max(0,r.left)+'px'); st.setProperty('--cvr',Math.max(0,sw-r.right)+'px');
  fieldKey=''; try{CAM3.init=false;}catch(_){}
}
addEventListener('resize',resize); resize();
const reResize=()=>{resize();setTimeout(resize,120);setTimeout(resize,450);setTimeout(resize,1200);};
addEventListener('orientationchange',reResize); addEventListener('pageshow',reResize); addEventListener('load',reResize);
if(window.visualViewport)visualViewport.addEventListener('resize',()=>setTimeout(resize,60));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)reResize();});
if(document.fonts)document.fonts.load('16px "Press Start 2P"').then(()=>{fontReady=true;fieldKey='';tex3Key='';}).catch(()=>{});

const wx=x=>Math.round(x*PXX)-camPx, wy=y=>Math.round(fieldTop+y*PXY);
const light=c=>c==='#FFFFFF'?'#E6E6E6':c;
function shade(hex,t){
  if(!hex||hex[0]!=='#'||!t)return hex;
  const n=parseInt(hex.slice(1),16),f=t<0?0:255,a=Math.abs(t);
  const ch=v=>Math.round(v+(f-v)*a);
  return '#'+((1<<24)|(ch(n>>16)<<16)|(ch((n>>8)&255)<<8)|ch(n&255)).toString(16).slice(1);
}
function txt(s,x,y,col,align='center',outline=true,size=16){
  ctx.font=`${size}px "Press Start 2P", monospace`; ctx.textAlign=align; ctx.textBaseline='top';
  if(outline){const o=size>=16?2:1;ctx.fillStyle='#000';for(const [ox,oy] of [[-o,0],[o,0],[0,-o],[0,o],[o,o]])ctx.fillText(s,x+ox,y+oy);}
  ctx.fillStyle=col; ctx.fillText(s,x,y);
}
const DIG={0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001001001001',8:'111101111101111',9:'111101111001111'};
function digit(n,x,y,col,k=2){const s=DIG[n];ctx.fillStyle='#000';ctx.fillRect(x-k,y-k,3*k+2*k,5*k+2*k);ctx.fillStyle=col;for(let i=0;i<15;i++)if(s[i]==='1')ctx.fillRect(x+(i%3)*k,y+((i/3)|0)*k,k,k);}
function line(x1,y1,x2,y2,col,th=1){const dx=x2-x1,dy=y2-y1,n=Math.max(Math.abs(dx),Math.abs(dy))|0;ctx.fillStyle=col;const h=th>>1;for(let i=0;i<=n;i++){const t=n?i/n:0;ctx.fillRect(Math.round(x1+dx*t)-h,Math.round(y1+dy*t)-h,th,th);}}
function ring(x,y,rx,ry,col,th=1){ctx.fillStyle=col;const n=Math.max(32,rx*8);for(let a=0;a<n;a++){const t=a/n*Math.PI*2;ctx.fillRect(Math.round(x+Math.cos(t)*rx),Math.round(y+Math.sin(t)*ry),th,th);}}
function arrowHead(x1,y1,x2,y2,col){const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,px=-uy,py=ux;ctx.fillStyle=col;for(let k=0;k<9;k++){const w=8-k;for(let s=-w;s<=w;s++)ctx.fillRect(Math.round(x2-ux*(8-k)+px*s*0.7),Math.round(y2-uy*(8-k)+py*s*0.7),2,2);}}

/* ================= PROCEDURAL SPRITES (original pixel art, rigged) ================= */
const SPW=44,SPH=72,OX=22,OY=64;
function limb(g,x1,y1,x2,y2,w,col){const dx=x2-x1,dy=y2-y1,n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))));g.fillStyle=col;const h=w/2;for(let i=0;i<=n;i++){const t=i/n;g.fillRect(Math.round(x1+dx*t-h),Math.round(y1+dy*t-h),w,w);}}
const limbA=(g,a,b,w,col)=>limb(g,a[0],a[1],b[0],b[1],w,col);
const mid=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const add=(p,v,m)=>[p[0]+v[0]*m,p[1]+v[1]*m];
const P2=(x,y,a,l)=>[x+Math.sin(a)*l,y+Math.cos(a)*l];
function ell(g,cx,cy,rx,ry,col){g.fillStyle=col;const R=Math.ceil(ry);for(let dy=-R;dy<=R;dy++){const q=1-(dy/ry)*(dy/ry);if(q<0)continue;const w=Math.round(rx*Math.sqrt(q));g.fillRect(Math.round(cx-w),Math.round(cy+dy),2*w+1,1);}}
function tinyNum(g,n,x,y,col){const s=String(n);g.fillStyle=col;let ox=Math.round(x-(s.length*4-1)/2);for(const ch of s){const d=DIG[ch];for(let i=0;i<15;i++)if(d[i]==='1')g.fillRect(ox+i%3,Math.round(y)+((i/3)|0),1,1);ox+=4;}}
function football(g,x,y){ell(g,x,y,4,2.4,'#6e3912');g.fillStyle='#a0582a';g.fillRect(Math.round(x-2),Math.round(y-2),5,1);g.fillStyle='#fff';g.fillRect(Math.round(x-1),Math.round(y-1),3,1);}

function poseA(pose,fr,kind){
  const A={hy:OY-17,lean:0.05,lf:[0.12,0.04],lb:[-0.12,0.04],af:[0.18,0.45],ab:[-0.14,0.4],jump:0};
  switch(pose){
    case 'run':{const q=fr/8*Math.PI*2,L=a=>[0.98*Math.sin(a),0.3+1.15*Math.max(0,-Math.cos(a))];A.lf=L(q);A.lb=L(q+Math.PI);A.hy=OY-17-Math.abs(Math.cos(q))*1.6;A.lean=0.3;A.af=[-0.95*Math.sin(q),1.5];A.ab=[0.95*Math.sin(q),1.5];break;}
    case 'stance':A.hy=OY-12;A.lean=1.2;A.lf=[1.25,1.6];A.lb=[0.75,1.3];A.af=[0.02,0];A.ab=[0.7,0.6];break;
    case 'ready':A.hy=OY-14;A.lean=0.45;A.lf=[0.45,0.7];A.lb=[-0.15,0.5];A.af=[0.6,0.6];A.ab=[0.4,0.7];break;
    case 'block':A.hy=OY-14;A.lean=0.7+(fr?0.08:0);A.lf=[0.55,0.55];A.lb=[-0.5,0.2];A.af=[1.45,0.1];A.ab=[1.25,0.3];break;
    case 'throw':A.lf=[0.45,0.15];A.lb=[-0.42,0.1];A.lean=-0.15;A.af=[1.2,0.25];A.ab=[-2.3,-0.9];break;
    case 'release':A.lf=[0.5,0.25];A.lb=[-0.35,0.3];A.lean=0.35;A.af=[0.35,0.5];A.ab=[1.95,0.35];break;
    case 'cheer':A.jump=fr?5:0;A.af=[3.0,0.1];A.ab=[-3.0,-0.1];A.lf=[0.15,fr?0.6:0.05];A.lb=[-0.15,fr?0.6:0.05];break;
    case 'dive':A.hy=OY-9;A.lean=1.5;A.lf=[-1.25,0.25];A.lb=[-1.0,0.35];A.af=[1.55,0.05];A.ab=[1.45,0.1];break;
    case 'march':case 'marchplay':{const up=fr%2;A.lf=up?[0.95,1.05]:[0.05,0.05];A.lb=up?[0.02,0.05]:[0.9,1.0];A.lean=0;A.af=[0.25,1.3];A.ab=[0.1,1.2];break;}
    case 'dance':A.lean=0;
      if(fr===0){A.af=[2.9,0.2];A.ab=[-2.9,-0.2];}
      else if(fr===1){A.af=[1.5,0.1];A.ab=[-1.6,-0.1];A.lf=[1.5,0.2];}
      else if(fr===2){A.af=[2.6,0.4];A.ab=[2.6,0.4];A.jump=4;}
      else{A.af=[0.4,0.2];A.ab=[-0.4,-0.2];}
      break;
    case 'idle':A.af=[0.5,1.3];A.ab=[0.2,1.1];break;
  }
  if(kind==='tuba'){A.af=[0.7,1.5];A.ab=[0.5,1.4];}
  else if(kind==='drum'){const u=(fr%2)?0.6:0;A.af=[0.9,0.8+u];A.ab=[0.8,1.4-u];}
  else if(kind==='trumpet'){if(pose==='marchplay'){A.af=[1.3,1.4];A.ab=[1.15,1.45];}else{A.af=[0.35,1.1];A.ab=[0.1,0.6];}}
  else if(kind==='major'){A.af=[0.6,2.4];}
  return A;
}
const BAND_KINDS={trumpet:1,tuba:1,drum:1,major:1};
function drawLeg(g,[h,k,f],C,kind,s){
  const pants=shade(C.pants,s);
  limbA(g,h,k,6,pants);
  const kn=mid(k,f,0.3);
  limbA(g,k,kn,5,pants);
  limbA(g,kn,f,5,shade(C.socks,s));
  if(kind==='player'){g.fillStyle=shade(C.trim,s);g.fillRect(Math.round(h[0]-0.5),Math.round(h[1]),1,Math.max(1,Math.round(k[1]-h[1])));}
  g.fillStyle=shade(C.shoe,s); g.fillRect(Math.round(f[0]-2),Math.round(f[1]-1),8,3);
  g.fillStyle=shade(C.shoe,Math.min(0.9,s+0.35)); g.fillRect(Math.round(f[0]),Math.round(f[1]-1),3,1);
}
function drawArm(g,[sp,e,h],C,s){
  limbA(g,sp,e,5,shade(C.sleeve,s)); limbA(g,e,h,4,shade(C.fore,s));
  g.fillStyle=shade(C.hand,s); g.fillRect(Math.round(h[0]-2),Math.round(h[1]-2),4,4);
}
function drawTorso(g,hip,sh,lean,C,kind){
  const n=[-Math.cos(lean),-Math.sin(lean)], big=kind==='player';
  limbA(g,hip,mid(hip,sh,0.2),11,kind==='dancer'?C.skirt:C.pants);
  limbA(g,mid(hip,sh,0.18),sh,10,C.jersey);
  limbA(g,mid(hip,sh,big?0.7:0.8),sh,big?13:11,C.jersey);
  limbA(g,add(mid(hip,sh,0.18),n,4.5),add(sh,n,big?6.5:5),2,shade(C.jersey,-0.32));
  limbA(g,add(mid(hip,sh,0.3),n,-4.5),add(sh,n,big?-6.5:-5),1,shade(C.jersey,0.32));
  const c=mid(hip,sh,0.5);
  if(big){
    tinyNum(g,C.num,c[0]+0.5,c[1]-2,C.trim);
    g.fillStyle=C.trim; const sp=add(sh,n,0); g.fillRect(Math.round(sp[0]-7),Math.round(sp[1]),14,1);
    g.fillStyle=shade(C.pants,-0.4); const b=mid(hip,sh,0.2); g.fillRect(Math.round(b[0]-5),Math.round(b[1]),11,1);
  }else if(BAND_KINDS[kind]){
    limbA(g,add(sh,n,4),add(hip,n,-4),1,'#f4f4f4'); limbA(g,add(sh,n,-4),add(hip,n,4),1,'#f4f4f4');
    g.fillStyle=C.trim; g.fillRect(Math.round(sh[0]-6),Math.round(sh[1]-2),12,2);
    g.fillStyle='#F2C14E'; g.fillRect(Math.round(c[0]+2),Math.round(c[1]-2),1,1); g.fillRect(Math.round(c[0]+2),Math.round(c[1]+1),1,1);
  }else if(kind==='coach'){
    g.fillStyle=C.trim; g.fillRect(Math.round(sh[0]-3),Math.round(sh[1]-1),7,2); g.fillRect(Math.round(c[0]+1),Math.round(c[1]-3),2,2);
    g.fillStyle='#3b2a1a'; g.fillRect(Math.round(hip[0]-5),Math.round(hip[1]-3),11,1);
  }else if(kind==='dancer'){
    g.fillStyle='#fff'; for(const [ox,oy] of [[-2,-4],[1,-2],[3,-6],[-1,0],[2,1]])g.fillRect(Math.round(c[0]+ox),Math.round(c[1]+oy),1,1);
    for(let r=0;r<7;r++){const w=10+r;g.fillStyle=r===6?C.trim:C.skirt;g.fillRect(Math.round(hip[0]-w/2),Math.round(hip[1]-2+r),w,1);}
  }
}
function drawHead(g,hd,C,kind,fr){
  const x=Math.round(hd[0]),y=Math.round(hd[1]);
  if(kind==='player'){
    ell(g,x,y,6,5.5,shade(C.helmet,-0.32));
    ell(g,x+0.5,y-0.5,5.5,5,C.helmet);
    g.fillStyle=shade(C.helmet,0.4); g.fillRect(x+1,y-5,3,1); g.fillRect(x+3,y-4,2,1);
    g.fillStyle=C.stripe; g.fillRect(x-5,y-6,8,1); g.fillRect(x-6,y-5,2,1);
    ell(g,x-2,y,1.6,1.6,C.stripe);
    g.fillStyle=C.skin; g.fillRect(x+3,y-1,3,5);
    g.fillStyle='#111'; g.fillRect(x+4,y,1,1);
    g.fillStyle='#c9c9c9'; g.fillRect(x+6,y-2,1,7); g.fillRect(x+4,y+1,3,1); g.fillRect(x+4,y+3,3,1);
    g.fillStyle='#f4f4f4'; g.fillRect(x+2,y+5,2,1);
  }else if(BAND_KINDS[kind]){
    ell(g,x,y+1,4.5,4.5,C.skin); g.fillStyle='#111'; g.fillRect(x+3,y+1,1,1);
    const top=y-11-(kind==='major'?5:0);
    g.fillStyle='#f4f4f4'; g.fillRect(x-4,top,9,y-2-top);
    g.fillStyle='#cfcfcf'; g.fillRect(x-4,top,2,y-2-top);
    g.fillStyle=C.jersey; g.fillRect(x-4,y-5,9,2);
    g.fillStyle='#F2C14E'; g.fillRect(x,y-9,2,2);
    g.fillStyle='#111'; g.fillRect(x-1,y-3,8,1);
    const sw=(fr%2)?1:0;
    g.fillStyle=C.plume; g.fillRect(x-2+sw,top-8,4,8); g.fillStyle=shade(C.plume,0.45); g.fillRect(x-2+sw,top-8,4,2);
  }else if(kind==='coach'){
    ell(g,x,y,5,5,C.skin); g.fillStyle='#111'; g.fillRect(x+2,y-1,1,1); g.fillRect(x+2,y+2,2,1);
    g.fillStyle=C.cap; g.fillRect(x-5,y-6,10,4); g.fillRect(x+3,y-3,5,1);
    g.fillStyle='#222'; g.fillRect(x-2,y-3,2,5); g.fillRect(x-1,y+2,5,1);
  }else if(kind==='dancer'){
    ell(g,x,y,5,5,C.skin); ell(g,x-1,y-2,5,3.5,C.hair); ell(g,x-5,y-5,2.8,2.8,C.hair);
    g.fillStyle=C.skin; g.fillRect(x+1,y-1,4,5);
    g.fillStyle='#111'; g.fillRect(x+3,y,1,1); g.fillStyle='#b0303a'; g.fillRect(x+3,y+3,2,1);
  }
}
function drawRig(g,kind,C,pose,fr,ball){
  const A=poseA(pose,fr,kind), hy=A.hy-A.jump;
  const hip=[OX,hy-3], sh=[OX+Math.sin(A.lean)*13.5,hy-3-Math.cos(A.lean)*13.5];
  const hd=[sh[0]+Math.sin(A.lean)*6.5+1,sh[1]-Math.cos(A.lean)*6.5-1];
  const leg=(L,dx)=>{const h=[hip[0]+dx,hip[1]+1];const k=P2(h[0],h[1],L[0],9.5);return[h,k,P2(k[0],k[1],L[0]-L[1],9.5)];};
  const arm=(R,dx)=>{const s=[sh[0]+dx,sh[1]+2];const e=P2(s[0],s[1],R[0],7);return[s,e,P2(e[0],e[1],R[0]+R[1],6)];};
  const af=ball&&(pose==='run'||pose==='stand'||pose==='ready')?[0.3,2.1]:A.af;
  const LB=leg(A.lb,-1),LF=leg(A.lf,1),AB=arm(A.ab,-2),AF=arm(af,1);
  if(kind==='tuba'){const c=mid(hip,sh,0.55);ell(g,c[0]-1,c[1],10,9,'#C9921E');ell(g,c[0]-1,c[1],7,6,'rgba(0,0,0,0)');}
  drawLeg(g,LB,C,kind,-0.28); drawArm(g,AB,C,-0.28);
  drawTorso(g,hip,sh,A.lean,C,kind);
  drawLeg(g,LF,C,kind,0);
  drawHead(g,hd,C,kind,fr);
  if(kind==='tuba'){
    const c=mid(hip,sh,0.55);
    for(let a=0;a<40;a++){const t=a/40*Math.PI*2;const px=c[0]-1+Math.cos(t)*10,py=c[1]+Math.sin(t)*9;if(Math.cos(t)>-0.2){g.fillStyle=Math.sin(t)<0?'#F6D46A':'#E2A82E';g.fillRect(Math.round(px)-1,Math.round(py)-1,3,3);}}
    const bx=hd[0]+4,by=hd[1]-12;
    ell(g,bx,by,6,8,'#E2A82E'); ell(g,bx+1,by,4,6,'#5a3b00'); g.fillStyle='#FFF0A0'; g.fillRect(Math.round(bx-5),Math.round(by-5),1,6);
  }
  drawArm(g,AF,C,0);
  if(ball){const h=pose==='throw'?AB[2]:mid(AF[1],AF[2],0.4);football(g,h[0],h[1]-(pose==='throw'?2:0));}
  if(kind==='trumpet'){
    g.fillStyle='#F2C14E';
    if(pose==='marchplay'){g.fillRect(Math.round(hd[0]+4),Math.round(hd[1]+2),11,2);g.fillRect(Math.round(hd[0]+14),Math.round(hd[1]-1),3,8);g.fillStyle='#FFF0A0';g.fillRect(Math.round(hd[0]+5),Math.round(hd[1]+2),8,1);}
    else{const h=AF[2];limb(g,h[0],h[1],h[0]+7,h[1]+5,2,'#F2C14E');g.fillRect(Math.round(h[0]+6),Math.round(h[1]+4),4,3);}
  }else if(kind==='drum'){
    g.fillStyle='#f4f4f4'; g.fillRect(Math.round(hip[0]+2),Math.round(hip[1]-9),12,9);
    g.fillStyle='#d8d8d8'; g.fillRect(Math.round(hip[0]+2),Math.round(hip[1]-6),12,1);
    g.fillStyle=C.trim; g.fillRect(Math.round(hip[0]+2),Math.round(hip[1]-10),12,2); g.fillRect(Math.round(hip[0]+2),Math.round(hip[1]-1),12,2);
    for(const H of [AF[2],AB[2]])limb(g,H[0],H[1],H[0]+5,H[1]-5,1,'#e8d8b0');
  }else if(kind==='major'){const h=AF[2];limb(g,h[0],h[1],h[0]+1,h[1]-18,1,'#d8d8d8');ell(g,h[0]+1,h[1]-19,2,2,'#F2C14E');}
  else if(kind==='dancer'){
    for(const [H,s] of [[AB[2],-0.25],[AF[2],0]]){ell(g,H[0],H[1],4,4,shade(C.pom,s));g.fillStyle='#fff';g.fillRect(Math.round(H[0]-2),Math.round(H[1]-1),1,1);g.fillRect(Math.round(H[0]+1),Math.round(H[1]+1),1,1);}
  }else if(kind==='coach'){const h=AF[2];g.fillStyle='#8a5a2b';g.fillRect(Math.round(h[0]-1),Math.round(h[1]-6),7,8);g.fillStyle='#fff';g.fillRect(Math.round(h[0]),Math.round(h[1]-4),5,5);}
}
const SPR=new Map();
function silhouette(src,col){const t=document.createElement('canvas');t.width=src.width;t.height=src.height;const g=t.getContext('2d');for(const [ox,oy] of [[-1,0],[1,0],[0,-1],[0,1]])g.drawImage(src,ox,oy);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,t.width,t.height);return t;}
function getSprite(kind,C,palKey,pose,fr,flip,outline,ball){
  const key=kind+'|'+palKey+'|'+pose+'|'+fr+'|'+(flip?1:0)+'|'+(outline||'')+'|'+(ball?1:0);
  let c=SPR.get(key); if(c)return c;
  if(pose==='down'){
    const base=getSprite(kind,C,palKey,'stand',0,false,null,false);
    c=document.createElement('canvas'); c.width=SPH; c.height=SPW; const g=c.getContext('2d');
    if(flip){g.translate(SPH,0);g.scale(-1,1);}
    g.translate(SPH/2,SPW/2); g.rotate(Math.PI/2); g.drawImage(base,-SPW/2,-SPH/2);
    SPR.set(key,c); return c;
  }
  const a=document.createElement('canvas'); a.width=SPW; a.height=SPH;
  drawRig(a.getContext('2d'),kind,C,pose,fr,ball);
  const b=document.createElement('canvas'); b.width=SPW; b.height=SPH; const bg=b.getContext('2d');
  bg.drawImage(silhouette(a,'#121212'),0,0); bg.drawImage(a,0,0);
  c=document.createElement('canvas'); c.width=SPW; c.height=SPH; const g=c.getContext('2d');
  if(flip){g.translate(SPW,0);g.scale(-1,1);}
  if(outline){g.drawImage(silhouette(b,outline),0,0);}
  g.drawImage(b,0,0);
  SPR.set(key,c); return c;
}
function palPlayer(T,side,sk,num){const s=SKINS[sk];return side==='home'
  ?{helmet:T.c1,stripe:light(T.c2),trim:light(T.c2),jersey:T.c1,pants:light(T.c2),socks:'#f2f2f2',shoe:'#1b1b1b',skin:s,sleeve:T.c1,fore:s,hand:'#ececec',num}
  :{helmet:T.c1,stripe:light(T.c2),trim:T.c1,jersey:'#f4f4f4',pants:T.c1,socks:'#f2f2f2',shoe:'#1b1b1b',skin:s,sleeve:'#f4f4f4',fore:s,hand:'#ececec',num};}
function palCrew(kind,T,sk){const s=SKINS[sk];
  if(BAND_KINDS[kind])return{jersey:T.c1,trim:light(T.c2),pants:'#f4f4f4',socks:'#f4f4f4',shoe:'#141414',skin:s,sleeve:T.c1,fore:T.c1,hand:'#ffffff',plume:light(T.c2)};
  if(kind==='coach')return{jersey:T.c1,trim:light(T.c2),pants:'#c9b48a',socks:'#c9b48a',shoe:'#3b2a1a',skin:s,sleeve:T.c1,fore:s,hand:s,cap:T.c1};
  return{jersey:light(T.c2),trim:T.c1,skirt:T.c1,pants:s,socks:'#f4f4f4',shoe:'#f4f4f4',skin:s,sleeve:s,fore:s,hand:s,pom:light(T.c2),hair:'#1a1410'};}
const blit=(c,sx,sy)=>ctx.drawImage(c,sx-OX,sy-OY);
function drawStar(x,y){
  const S=["....Y....","...YYY...","YYYYYYYYY",".YYYYYYY.","..YYYYY..",".YYY.YYY.","YY.....YY"];
  ctx.fillStyle='#000';for(let r=0;r<7;r++)for(let c=0;c<9;c++)if(S[r][c]==='Y')ctx.fillRect(x-4+c+1,y+r+1,1,1);
  for(let r=0;r<7;r++)for(let c=0;c<9;c++)if(S[r][c]==='Y'){ctx.fillStyle=r<2?'#fff6b0':'#ffd23a';ctx.fillRect(x-4+c,y+r,1,1);}
}

/* sideline crew: marching band (sousaphones, horns, drums), coaches, bench and dance team */
const SIDE=[];
for(let base=-6;base<126;base+=48){
  for(let i=0;i<7;i++)SIDE.push({kind:'tuba',x:base+1.4+i*2.2,row:1,sk:randInt(0,5),ph:i});
  for(let i=0;i<10;i++)SIDE.push({kind:i%4===2?'drum':'trumpet',x:base+0.6+i*1.6,row:0,sk:randInt(0,5),ph:i});
  SIDE.push({kind:'cooler',x:base+18.2,row:1}); SIDE.push({kind:'cooler',x:base+19.4,row:1});
  SIDE.push({kind:'coach',x:base+19,row:0,sk:randInt(0,5),ph:0});
  SIDE.push({kind:'bench',x:base+21,row:1,len:13});
  for(let i=0;i<8;i++)SIDE.push({kind:'player',x:base+21.6+i*1.6,row:i%2,sk:randInt(0,5),num:randInt(1,99),face:Math.random()<0.5?1:-1,ph:i});
  SIDE.push({kind:'coach',x:base+35.2,row:0,sk:randInt(0,5),ph:1});
  for(let i=0;i<6;i++)SIDE.push({kind:'dancer',x:base+37.4+i*1.6,row:0,sk:randInt(0,5),ph:i});
}
SIDE.sort((a,b)=>b.row-a.row);
function drawSideline(){
  const H=G.home,t=G.time,playing=G.bandT>0,cheer=G.cheerT>0;
  for(const p of SIDE){
    const sx=wx(p.x); if(sx<-40-(p.len||0)*PXX||sx>WW+40)continue;
    const sy=fieldTop-9-p.row*11;
    if(p.kind==='cooler'){ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(sx-7,sy,15,3);ctx.fillStyle='#e8711f';ctx.fillRect(sx-7,sy-14,14,14);ctx.fillStyle='#c65a12';ctx.fillRect(sx-7,sy-4,14,4);ctx.fillStyle='#f4f4f4';ctx.fillRect(sx-8,sy-17,16,4);continue;}
    if(p.kind==='bench'){const w=p.len*PXX;ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(sx,sy,w,3);ctx.fillStyle='#9aa0a8';ctx.fillRect(sx,sy-10,w,4);ctx.fillStyle='#6c727a';ctx.fillRect(sx,sy-6,w,2);for(let i=0;i<w;i+=40){ctx.fillRect(sx+i+4,sy-6,3,6);}continue;}
    let pose='stand',fr=0,kind=p.kind,C;
    if(kind==='trumpet'){pose=playing?'marchplay':'stand';fr=playing?Math.floor(t*4+p.ph)%2:0;}
    else if(kind==='tuba'){pose=playing?'march':'stand';fr=playing?Math.floor(t*4+p.ph)%2:0;}
    else if(kind==='drum'){pose=playing?'march':'stand';fr=playing?Math.floor(t*8+p.ph)%2:0;}
    else if(kind==='dancer'){pose=(cheer||playing)?'dance':'stand';fr=(cheer||playing)?Math.floor(t*4+p.ph)%4:0;}
    else if(kind==='coach')pose='idle';
    else if(kind==='player'){pose=cheer?'cheer':'stand';fr=cheer?Math.floor(t*5+p.ph)%2:0;}
    ctx.fillStyle='rgba(0,0,0,.25)'; ctx.fillRect(sx-8,sy+1,17,3);
    if(kind==='player')blit(getSprite('player',palPlayer(H,'home',p.sk,p.num),'h'+H.id+p.sk+'-'+p.num,pose,fr,p.face<0,null,false),sx,sy);
    else blit(getSprite(kind,palCrew(kind,H,p.sk),kind+H.id+p.sk,pose,fr,false,null,false),sx,sy);
  }
}

/* ================= FIELD (pre-rendered once per matchup and screen size) ================= */
const BIGD={0:['01110','10001','10001','10001','10001','10001','01110'],1:['00100','01100','00100','00100','00100','00100','01110'],2:['01110','10001','00001','00010','00100','01000','11111'],3:['11110','00001','00001','01110','00001','00001','11110'],4:['00010','00110','01010','10010','11111','00010','00010'],5:['11111','10000','11110','00001','00001','10001','01110']};
function bigNum(g,n,cx,cy,flip,dir){
  const s=String(n),pts=[],k=4,gx=[cx-33,cx+7];
  for(let d=0;d<2;d++){const gl=BIGD[s[d]];for(let r=0;r<7;r++){const sh=Math.round((6-r)*1.1);for(let c=0;c<5;c++)if(gl[r][c]==='1')pts.push([gx[d]+c*k+sh,cy-14+r*k,k,k]);}}
  if(dir){for(let i=0;i<5;i++){const x=dir<0?cx-44+i*2:cx+44-i*2;pts.push([x,cy-i*2,2,i*4+2]);}}
  const draw=(col,ox,oy)=>{g.fillStyle=col;for(const [x0,y0,w,h] of pts){let x=x0,y=y0;if(flip){x=2*cx-x0-w;y=2*cy-y0-h;}g.fillRect(x+ox,y+oy,w,h);}};
  draw('rgba(0,0,0,.18)',2,2); draw('rgba(244,248,238,.95)',0,0);
}
function buildField(){
  const H=G.home,A=G.away,key=[H.id,A.id,VW,VH,fontReady].join('|');
  if(key===fieldKey&&fieldCanvas)return; fieldKey=key;
  const W=130*PXX,c=fieldCanvas||document.createElement('canvas'); c.width=W; c.height=WH; fieldCanvas=c;
  const g=c.getContext('2d'), R=mulberry(7);
  const X=x=>Math.round((x+5)*PXX), Y=y=>Math.round(fieldTop+y*PXY), FT=Y(0), FB=Y(FW);
  const font=s=>`${s}px "Press Start 2P", monospace`;
  const SL0=STANDH+HUDH-6;
  g.clearRect(0,0,W,WH);
  g.fillStyle='#3a7a2d'; g.fillRect(0,SL0,W,WH-SL0);
  for(let i=0;i<W*WH*0.05;i++){g.fillStyle=R()<0.5?'#448a35':'#326c27';g.fillRect((R()*W)|0,SL0+((R()*(WH-SL0))|0),2,1);}
  g.fillStyle=shade(H.c1,0)+'33'; g.fillRect(X(30),SL0+6,X(90)-X(30),FT-SL0-14);
  g.fillStyle='rgba(255,214,77,.9)'; for(let x=X(25);x<X(95);x+=18)g.fillRect(x,SL0+10,10,2);
  // stands: tiered crowd in both schools' colors, aisles, and a front wall
  g.fillStyle='#1d1c26'; g.fillRect(0,0,W,SL0);
  for(let y=4,row=0;y<SL0-22;y+=9,row++){
    g.fillStyle='#2b2a36'; g.fillRect(0,y+7,W,2);
    for(let x=(row%2)*3;x<W;x+=6){
      if(((x/6)|0)%26===0){g.fillStyle='#3a3946';g.fillRect(x,y,6,9);continue;}
      const k=R(); if(k<0.06)continue;
      const shirt=k<0.42?H.c1:k<0.68?light(H.c2):k<0.84?A.c1:k<0.92?light(A.c2):'#ececec';
      g.fillStyle=shirt; g.fillRect(x,y+3,5,4);
      g.fillStyle=SKINS[(R()*6)|0]; g.fillRect(x+1,y,3,3);
      if(R()<0.12){g.fillStyle=shirt;g.fillRect(x,y-2,1,3);g.fillRect(x+4,y-2,1,3);}
    }
  }
  g.fillStyle=H.c1; g.fillRect(0,SL0-22,W,16); g.fillStyle=light(H.c2); g.fillRect(0,SL0-22,W,2); g.fillRect(0,SL0-8,W,2);
  g.font=font(8); g.textBaseline='middle'; g.textAlign='center';
  for(let x=X(0);x<W;x+=X(20)-X(0)){g.fillStyle='#fff';g.fillText((x/(X(20)-X(0))|0)%2?'HOMECOMING':'HBCU BOWL',x+60,SL0-14);}
  g.fillStyle='#14131b'; g.fillRect(0,SL0-6,W,6);
  // white border outside the sidelines
  g.fillStyle='#e9efe2'; g.fillRect(0,FT-8,W,5); g.fillRect(0,FB+4,W,5);
  // playing surface: checkerboard mowing
  const bands=6;
  for(let yd=0;yd<120;yd+=5)for(let b=0;b<bands;b++){
    const col=((yd/5)%2)?1:0, alt=b%2;
    g.fillStyle=col?(alt?'#53a23d':'#4f9c3a'):(alt?'#4a9536':'#468f33');
    const y0=FT+Math.round(b*FH/bands), y1=FT+Math.round((b+1)*FH/bands);
    g.fillRect(X(yd),y0,5*PXX,y1-y0);
  }
  for(let i=0;i<120*PXX*FH*0.07;i++){const r=R();g.fillStyle=r<0.4?'rgba(255,255,255,.07)':r<0.8?'rgba(0,0,0,.08)':'rgba(140,200,90,.12)';g.fillRect(X(0)+((R()*120*PXX)|0),FT+((R()*FH)|0),r<0.9?1:2,1);}
  // end zones
  for(const [x0,T,rot] of [[0,H,-1],[110,A,1]]){
    g.fillStyle=T.c1; g.fillRect(X(x0),FT,10*PXX,FH);
    g.save(); g.beginPath(); g.rect(X(x0),FT,10*PXX,FH); g.clip();
    g.fillStyle='rgba(0,0,0,.14)'; for(let d=-FH;d<10*PXX;d+=16){for(let yy=0;yy<FH;yy+=2)g.fillRect(X(x0)+d+yy,FT+yy,6,2);}
    g.restore();
    const name=T.name.toUpperCase(); let size=32; g.font=font(size); if(g.measureText(name).width>FH-30){size=16;}
    g.save(); g.translate(X(x0+5),Y(MIDY)); g.rotate(rot*Math.PI/2); g.font=font(size); g.textAlign='center'; g.textBaseline='middle';
    g.fillStyle='rgba(0,0,0,.4)'; g.fillText(name,3,3); g.fillStyle='#fff'; for(const [ox,oy] of [[-2,0],[2,0],[0,-2],[0,2]])g.fillText(name,ox,oy);
    g.fillStyle=light(T.c2)==='#E6E6E6'?shade(T.c1,0.35):light(T.c2); g.fillText(name,0,0); g.restore();
  }
  // lines
  g.fillStyle='#f1f6ec';
  for(let yd=0;yd<=120;yd+=5){const w=(yd===10||yd===110)?6:(yd===0||yd===120)?4:2;g.fillRect(X(yd)-(w>>1),FT,w,FH);}
  g.fillRect(X(0),FT-2,120*PXX,4); g.fillRect(X(0),FB-1,120*PXX,4);
  for(let yd=11;yd<110;yd++){if(yd%5===0)continue;const x=X(yd);g.fillRect(x,FT+2,2,6);g.fillRect(x,FB-7,2,6);g.fillRect(x,Y(HASH_T)-3,2,6);g.fillRect(x,Y(HASH_B)-3,2,6);}
  for(const yd of [13,107])g.fillRect(X(yd)-1,Y(MIDY)-3,2,6);
  // yard numbers: top row upside down, arrows point to the nearer goal
  for(let yd=20;yd<=100;yd+=10){const n=yd<=60?yd-10:110-yd,dir=yd<60?-1:yd>60?1:0;bigNum(g,n,X(yd),Y(FW-9),false,dir);bigNum(g,n,X(yd),Y(9),true,-dir);}
  // pylons
  for(const yd of [10,110])for(const yy of [0,FW]){g.fillStyle='#ff7a1a';g.fillRect(X(yd)-3,Y(yy)-8,6,10);g.fillStyle='#ffb070';g.fillRect(X(yd)-3,Y(yy)-8,2,10);}
  // midfield badge
  const mx=X(60),my=Y(MIDY);
  g.globalAlpha=0.9;
  ell(g,mx,my,66,58,light(H.c2)); ell(g,mx,my,60,52,H.c1); ell(g,mx,my,54,46,light(H.c2)); ell(g,mx,my,51,43,H.c1);
  for(const sx of [-36,36]){const S=["...Y...","..YYY..","YYYYYYY",".YYYYY.","YY...YY"];g.fillStyle='#ffd23a';for(let r=0;r<5;r++)for(let q=0;q<7;q++)if(S[r][q]==='Y')g.fillRect(mx+sx-7+q*2,my+14+r*2,2,2);}
  g.globalAlpha=1;
  g.textAlign='center'; g.textBaseline='middle';
  g.font=font(32); g.fillStyle='rgba(0,0,0,.35)'; g.fillText('HBCU',mx+3,my-7);
  g.fillStyle='#fff'; for(const [ox,oy] of [[-2,0],[2,0],[0,-2],[0,2]])g.fillText('HBCU',mx+ox,my-10+oy);
  g.fillStyle=light(H.c2)==='#E6E6E6'?'#ffffff':light(H.c2); g.fillText('HBCU',mx,my-10);
  g.font=font(16); g.fillStyle='#fff'; g.fillText('BOWL',mx,my+20);
  for(let i=0;i<900;i++){const a=R()*Math.PI*2,r=Math.sqrt(R())*64;g.fillStyle=R()<0.5?'rgba(255,255,255,.08)':'rgba(0,0,0,.1)';g.fillRect(Math.round(mx+Math.cos(a)*r),Math.round(my+Math.sin(a)*r*0.88),1,1);}
  // stadium-light falloff toward both sidelines
  const lg=g.createLinearGradient(0,FT,0,FB); lg.addColorStop(0,'rgba(0,0,0,.12)'); lg.addColorStop(0.5,'rgba(255,255,230,.05)'); lg.addColorStop(1,'rgba(0,0,0,.16)');
  g.fillStyle=lg; g.fillRect(0,FT,W,FH);
}

/* ================= EFFECTS ================= */
const PARTS=[], CONF=[];
function spawnTurf(e){if(PARTS.length>420)return;PARTS.push({x:e.x-Math.sign(e.vx||1)*0.25,y:e.y,z:0.02,vx:-e.vx*0.12+rand(-0.8,0.8),vy:rand(-0.8,0.8),vz:rand(1.5,3.2),t:0,life:rand(0.3,0.55),col:pick(['#3c8a2e','#5aa845','#6b4a2a','#2f6b25','#7a5a36']),s:2});}
function burst(x,y,n,cols,spd=3.5){for(let i=0;i<n;i++)PARTS.push({x,y,z:0.4,vx:rand(-spd,spd),vy:rand(-spd,spd)*0.6,vz:rand(2,5),t:0,life:rand(0.4,0.8),col:pick(cols),s:pick([2,3])});}
function confetti(){const cols=[G.home.c1,light(G.home.c2),'#ffd23a','#ffffff'];for(let i=0;i<220;i++)CONF.push({x:rand(0,VW),y:rand(-VH*0.8,-10),vx:rand(-30,30),vy:rand(90,170),t:0,life:rand(3,4.5),col:pick(cols),w:pick([4,5,6]),ph:rand(0,6)});}
function updateFx(dt){
  for(const p of PARTS){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vz-=16*dt;p.z+=p.vz*dt;if(p.z<0){p.z=0;p.vz*=-0.25;p.vx*=0.5;p.vy*=0.5;}}
  for(let i=PARTS.length-1;i>=0;i--)if(PARTS[i].t>PARTS[i].life)PARTS.splice(i,1);
  for(const p of CONF){p.t+=dt;p.x+=(p.vx+Math.sin(p.t*5+p.ph)*40)*dt;p.y+=p.vy*dt;}
  for(let i=CONF.length-1;i>=0;i--)if(CONF[i].t>CONF[i].life||CONF[i].y>VH+10)CONF.splice(i,1);
  if(G.phase==='live'){for(const e of G.ents){if(!e.down&&Math.hypot(e.vx,e.vy)>5.8&&Math.random()<dt*9)spawnTurf(e);}}
  if(G.flashT>0)G.flashT-=dt;
  if(G.catchRing)G.catchRing.t-=dt;
  if(G.ball&&G.ball.air){(G.ball.trail=G.ball.trail||[]).push([G.ball.x,G.ball.y,G.ball.z]);if(G.ball.trail.length>90)G.ball.trail.shift();}
}
function drawParts(){for(const p of PARTS){const a=1-p.t/p.life;ctx.globalAlpha=Math.max(0,a);ctx.fillStyle=p.col;ctx.fillRect(wx(p.x),wy(p.y)-Math.round(p.z*PXX),p.s,p.s);}ctx.globalAlpha=1;}
function drawConfetti(){for(const p of CONF){const w=p.w,h=Math.max(1,Math.round(Math.abs(Math.sin(p.t*8+p.ph))*w));ctx.fillStyle=p.col;ctx.fillRect(Math.round(p.x),Math.round(p.y),w,h);}}

/* ================= DRAWING ================= */
const ROLE_LBL={QB:'QB',FB:'FB',HB:'HB',RB:'RB',WB:'WB',W1:'WB',W2:'WB',TE:'TE',TE1:'TE',TE2:'TE',SE:'WR',X:'WR',Z:'WR',H:'WR',SL:'WR'};
function poseFor(e){
  if(e.down)return['down',0];
  if(e.diveT>0)return['dive',0];
  if((G.phase==='dead'||G.phase==='resolving')&&G.res&&G.res.type==='td'&&e===G.holder)return['cheer',Math.floor(G.time*6)%2];
  if(G.phase==='presnap'||(G.phase==='motion'&&Math.hypot(e.vx,e.vy)<0.5)){
    if(OL.includes(e.role)||e.role==='DL')return['stance',0];
    if(e.role==='LB'||e.role==='CB'||e.role==='S')return['ready',0];
    return['stand',0];
  }
  if(e===G.qb&&G.phase==='live'&&!G.carrier){if(G.aiming)return['throw',0];if(G.throwT!=null&&G.t-G.throwT<0.3)return['release',0];}
  const sp=Math.hypot(e.vx,e.vy);
  if(G.phase==='live'&&((e.team==='def'&&e.engFrame===G.frame)||(e.team==='off'&&e.blockT&&!e.blockT.down&&dist(e,e.blockT)<1.4)))return['block',Math.floor(G.time*8)%2];
  if(sp>0.5)return['run',Math.floor(e.anim*1.7)%8];
  return['stand',0];
}
function drawPlayer(e){
  const sx=wx(e.x), sy=wy(e.y);
  if(sx<-50||sx>WW+50)return;
  const side=e.team==='def'?'away':'home', T=side==='home'?G.home:G.away;
  let face=e.team==='def'?-1:1; if(Math.abs(e.vx)>0.6)face=e.vx>0?1:-1;
  const [pose,fr]=poseFor(e);
  ctx.fillStyle='rgba(0,0,0,.28)'; ctx.fillRect(sx-9,sy-1,19,4); ctx.fillRect(sx-7,sy-2,15,6);
  const live=G.phase==='presnap'||G.phase==='live'||G.phase==='dead';
  const outline=live&&e.team==='off'&&!e.down&&(e===G.carrier||e.star||(canThrow()&&e.mode==='route'))?'#ffe14d':null;
  const hasBall=e===G.holder&&!G.ball.air&&(G.phase==='live'||G.phase==='dead');
  const spr=getSprite('player',palPlayer(T,side,e.sk,e.num),side+T.id+e.sk+'-'+e.num,pose,fr,face<0,outline,hasBall&&pose!=='down');
  if(pose==='down')ctx.drawImage(spr,sx-SPH/2,sy-SPW+6); else blit(spr,sx,sy);
  if(e.down||!live||e.team!=='off')return;
  const top=sy-(pose==='stance'?36:pose==='run'?50:48);
  if(e.star)drawStar(sx,top-9);
  if(canThrow()){const i=G.routeRecs.indexOf(e);if(i>=0&&i<9)digit(i+1,sx+(e.star?9:-2),top-12,'#fff');}
  if(e.label&&G.phase!=='dead')txt(e.label,sx+16,sy-44,'#fff','left',true);
}
function drawLines(){
  if(!(G.phase==='presnap'||G.phase==='live'||G.phase==='dead'))return;
  const lx=G.phase==='presnap'?losX():G.losAtSnap, FT=wy(0);
  ctx.fillStyle='#2459e0'; ctx.fillRect(wx(lx)-2,FT,4,FH); ctx.fillStyle='#7fa8ff'; ctx.fillRect(wx(lx),FT,1,FH);
  const fd=10+(G.phase==='presnap'?G.ballOn+G.toGo:G.fdLine);
  if(fd<110){ctx.fillStyle='#f5cc1b';ctx.fillRect(wx(fd)-2,FT,4,FH);ctx.fillStyle='#fff3a0';ctx.fillRect(wx(fd),FT,1,FH);}
}
function poly(pts,col,end){
  const dark=shade(col.startsWith('#')?col:'#888888',-0.55);
  for(let i=0;i<pts.length-1;i++)line(wx(pts[i].x)+1,wy(pts[i].y)+1,wx(pts[i+1].x)+1,wy(pts[i+1].y)+1,dark,4);
  for(let i=0;i<pts.length-1;i++)line(wx(pts[i].x),wy(pts[i].y),wx(pts[i+1].x),wy(pts[i+1].y),col,4);
  const e=pts[pts.length-1],p=pts[pts.length-2];
  if(end==='dot'){ctx.fillStyle=dark;ctx.fillRect(wx(e.x)-4,wy(e.y)-3,10,8);ctx.fillStyle=col;ctx.fillRect(wx(e.x)-5,wy(e.y)-4,10,8);}
  else if(end==='arrow')arrowHead(wx(p.x),wy(p.y),wx(e.x),wy(e.y),col);
}
function drawRoutes(){
  const P=G.play; if(!P)return;
  const pre=G.phase==='presnap', livePass=G.phase==='live'&&canThrow();
  if(!pre&&!livePass)return;
  const f=G.flip, lx=pre?losX():G.losAtSnap, by=G.ballY;
  for(const e of G.ents){
    if(e.team!=='off'||OL.includes(e.role))continue;
    if(P.t==='pass'){
      let pts=null;
      if(pre&&P.r[e.role])pts=[{x:e.x,y:e.y},...P.r[e.role].map(([dx,dy])=>({x:e.x+dx,y:clamp(e.y+dy*f,0.8,FW-0.8)}))];
      else if(livePass&&e.mode==='route'&&e.route&&e.ri<e.route.length)pts=[{x:e.x,y:e.y},...e.route.slice(e.ri)];
      if(pts)poly(pts,'#3ee07a','arrow');
      if(pre&&e.role==='QB')poly([{x:e.x,y:e.y},{x:lx+P.qb[0],y:clamp(by+P.qb[1]*f,2,FW-2)}],'#ffffff','dot');
    }else if(pre){
      if(e.role===P.c){
        const a={x:lx+P.aim[0],y:clamp(by+P.aim[1]*f,2,FW-2)};
        const m=P.c==='QB'?null:P.mesh?{x:lx+P.mesh[0],y:by+P.mesh[1]*f}:{x:lx-2.2,y:by+Math.sign(P.aim[1]||1)*f*0.9};
        poly([{x:e.x,y:e.y},...(m?[m]:[]),a,{x:a.x+6,y:a.y}],'#ffc93a','arrow');
      }
      if(P.t==='option'&&e.role==='QB')poly([{x:e.x,y:e.y},{x:lx+P.keep[0],y:clamp(by+P.keep[1]*f,2,FW-2)}],'#ffb3e0','arrow');
    }
  }
}
function drawAim(){
  if(!G.aiming)return;
  const a=aimInfo(),q=G.qb,x1=wx(q.x)+4,y1=wy(q.y)-30,x2=wx(a.x),y2=wy(a.y);
  const col=a.r?(a.open==='OPEN'?'#3ee07a':a.open==='TIGHT'?'#ffd23a':'#ff5a5a'):'#5aa9ff';
  const n=Math.max(Math.abs(x2-x1),Math.abs(y2-y1))|0, off=(G.time*80)|0;
  for(let i=0;i<=n;i++){const tt=n?i/n:0,arc=Math.sin(tt*Math.PI)*Math.min(46,n*0.14);const x=Math.round(x1+(x2-x1)*tt),y=Math.round(y1+(y2-y1)*tt-arc);ctx.fillStyle=((i+off)%18)<11?'#5aa9ff':'#d6ebff';ctx.fillRect(x-2,y-2,4,4);}
  const bx=wx(q.x)+4,by=wy(q.y)-20; line(bx,by,bx+(ptr.x-ptr.sx),by+(ptr.y-ptr.sy),'#0d2a55',5); line(bx,by,bx+(ptr.x-ptr.sx),by+(ptr.y-ptr.sy),'#5aa9ff',3); ring(bx,by,9,9,'#5aa9ff',2);
  const pulse=2+Math.sin(G.time*8)*2;
  ring(x2,y2,20+pulse,8+pulse/2,'#0d2a55',3); ring(x2,y2,19+pulse,7+pulse/2,col,2); ring(x2,y2,7,3,'#ffffff',2);
  if(a.r){
    const rx=wx(a.r.x),ry=wy(a.r.y);
    ring(rx,ry+1,15,6,'#000',3); ring(rx,ry,14,5,col,2);
    txt(a.open,rx,ry-74,col,'center',true,16);
  }
}
function drawBall(){
  const b=G.ball; if(b.x<-50)return;
  if(G.holder&&!b.air&&G.phase!=='presnap')return;
  const sx=wx(b.x),sy=wy(b.y),sz=Math.round(b.z*PXX*0.55);
  if(b.air&&b.trail)b.trail.forEach(([x,y,z],i)=>{if(i%3)return;ctx.fillStyle='#000';ctx.fillRect(wx(x)-2,wy(y)-Math.round(z*PXX*0.55)-1,5,5);ctx.fillStyle='#ffffff';ctx.fillRect(wx(x)-1,wy(y)-Math.round(z*PXX*0.55),3,3);});
  const sw=Math.max(2,6-Math.round(sz/12));
  ctx.fillStyle='rgba(0,0,0,.35)'; ctx.fillRect(sx-sw,sy-1,sw*2,3);
  const spin=b.air&&(Math.floor(G.time*24)%2);
  ctx.fillStyle='#4a240a'; ctx.fillRect(sx-5,sy-6-sz,11,7);
  ctx.fillStyle='#7a3f17'; ctx.fillRect(sx-4,sy-6-sz,9,6); ctx.fillRect(sx-5,sy-5-sz,11,4);
  ctx.fillStyle='#a8622f'; ctx.fillRect(sx-3,sy-6-sz,6,1);
  if(!spin){ctx.fillStyle='#fff';ctx.fillRect(sx-2,sy-4-sz,5,1);ctx.fillRect(sx-1,sy-5-sz,1,3);ctx.fillRect(sx+1,sy-5-sz,1,3);}
}
function drawHalftimeBand(){
  const T=G.home,p=Math.min(1,G.htT/4),off=-46*(1-p),fr=Math.floor(G.time*4)%2;
  const items=[];
  for(let r=0;r<6;r++)for(let c=0;c<8;c++){
    const kind=r<2?'tuba':r===2?'drum':'trumpet';
    items.push({kind,x:60-7.7+c*2.2+off+(p>=1?Math.sin(G.time*2.5+r)*0.6:0),y:MIDY-12+r*4.5,sk:(r*8+c)%6,fr:(fr+c+r)%2});
  }
  items.push({kind:'major',x:60+11+off,y:MIDY,sk:2,fr});
  items.sort((a,b)=>a.y-b.y);
  for(const m of items){
    const pose=m.kind==='trumpet'?'marchplay':'march';
    ctx.fillStyle='rgba(0,0,0,.28)'; ctx.fillRect(wx(m.x)-8,wy(m.y)-1,17,4);
    blit(getSprite(m.kind,palCrew(m.kind,T,m.sk),m.kind+T.id+m.sk,pose,m.fr,false,null,false),wx(m.x),wy(m.y));
  }
}
function drawHUD(){
  if(G.phase==='title')return;
  const H=G.home,A=G.away;
  ctx.fillStyle='#000'; ctx.fillRect(0,0,VW,HUDH+ST); ctx.fillStyle='#262626'; ctx.fillRect(0,HUDH+ST-2,VW,2);
  ctx.save(); ctx.translate(0,ST);
  if(G.practice){
    const P=G.ps,st=`CMP ${P.cmp}/${P.att}  PASS ${P.pyd}  RUSH ${P.ryd}  TD ${P.td}  FG ${P.fg}/${P.fga}`;
    txt('PRACTICE',10+SL,6,'#ffd23a','left',false);
    ctx.font='16px "Press Start 2P", monospace';
    if(portrait){
      const px=VW-10-SR-16; ctx.fillStyle='#fff'; ctx.fillRect(px,5,6,16); ctx.fillRect(px+10,5,6,16);
      txt(st,VW/2,32,'#cfc8ac','center',false,8);
    }else{
      let sw=ctx.measureText(st).width,fs=16; if(sw>VW-SL-SR-230){fs=8;sw=sw/2;}
      txt(st,VW-10-SR,fs===16?6:10,'#fff','right',false,fs);
      const px=VW-10-SR-sw-26; ctx.fillStyle='#fff'; ctx.fillRect(px,5,6,17); ctx.fillRect(px+10,5,6,17);
    }
    ctx.restore(); return;
  }
  if(portrait){
    // upright: two rows. Scores at the edges, clock in the middle, down and distance underneath.
    const chip=(T,x,pos)=>{ctx.fillStyle=light(T.c2);ctx.fillRect(x,5,16,16);ctx.fillStyle=T.c1;ctx.fillRect(x+2,7,12,12);if(pos){ctx.fillStyle='#7a3f17';ctx.fillRect(x+4,11,8,4);ctx.fillStyle='#fff';ctx.fillRect(x+6,12,4,1);}};
    const L=10+SL,R=VW-10-SR;
    ctx.font='16px "Press Start 2P", monospace'; const hw=ctx.measureText(H.id).width, aw=ctx.measureText(A.id).width;
    chip(H,L,G.poss==='home'); txt(H.id,L+22,6,'#fff','left',false); txt(String(G.score[0]),L+32+hw,6,'#ffd23a','left',false);
    chip(A,R-16,G.poss==='away'); txt(A.id,R-22,6,'#fff','right',false);
    if(G.to)for(let k=0;k<2;k++){const n=G.to[k],x0=k?R-22-aw:L+22;for(let i=0;i<3;i++){ctx.fillStyle=i<n?'#ffd23a':'#3a3a3a';ctx.fillRect(x0+i*10,23,8,2);}} txt(String(G.score[1]),R-32-aw,6,'#ffd23a','right',false);
    const q=G.quarter===5?'OT':'Q'+G.quarter, c=`${q} ${fmtClock(G.clock)}`;
    ctx.font='16px "Press Start 2P", monospace'; const cw=ctx.measureText(c).width+16, cx=Math.round(VW/2-cw/2);
    txt(c,cx,6,'#fff','left',false);
    ctx.fillStyle='#fff'; ctx.fillRect(cx+cw-10,5,4,16); ctx.fillRect(cx+cw-3,5,4,16);
    if(['presnap','live','dead','resolving','motion'].includes(G.phase)){
      const dd=G.twoPt?'2-pt try':`${ordD(G.down)} & ${toGoTxt()}, ball on ${ballOnTxt()}`;
      txt(dd,VW/2,32,'#cfc8ac','center',false,8);
    }
    ctx.restore(); return;
  }
  if(!compact){
    let x=10+SL;
    for(const [T,sc,pos] of [[H,G.score[0],G.poss==='home'],[A,G.score[1],G.poss==='away']]){
      ctx.fillStyle=light(T.c2); ctx.fillRect(x,5,16,16); ctx.fillStyle=T.c1; ctx.fillRect(x+2,7,12,12);
      if(pos&&G.phase!=='title'){ctx.fillStyle='#7a3f17';ctx.fillRect(x+4,11,8,4);ctx.fillStyle='#fff';ctx.fillRect(x+6,12,4,1);}
      x+=24; txt(T.id,x,6,'#fff','left',false);
      if(G.to){const n=G.to[T===H?0:1];for(let i=0;i<3;i++){ctx.fillStyle=i<n?'#ffd23a':'#3a3a3a';ctx.fillRect(x+i*10,23,8,2);}}
      x+=T.id.length*16+12;
      txt(String(sc),x,6,'#ffd23a','left',false); x+=String(sc).length*16+30;
    }
  }else txt(`${H.id} ${G.score[0]} ${A.id} ${G.score[1]}`,10+SL,6,'#fff','left',false);
  const q=G.quarter===5?'OT':compact?'Q'+G.quarter:['','1st','2nd','3rd','4th'][G.quarter]+' Qtr';
  const center=`${q} ${fmtClock(G.clock)}`;
  ctx.font='16px "Press Start 2P", monospace';
  const cw=ctx.measureText(center).width, cx=Math.round((SL+VW-SR)/2-10);
  txt(center,cx,6,'#fff','center',false);
  const px=Math.round(cx+cw/2+12); ctx.fillStyle='#fff'; ctx.fillRect(px,5,6,17); ctx.fillRect(px+10,5,6,17);
  let right='';
  if(['presnap','live','dead','resolving'].includes(G.phase))right=G.twoPt?'2-pt try':compact?`${ordD(G.down)}&${toGoTxt()}`:`${ordD(G.down)} & ${toGoTxt()}`;
  txt(right,VW-10-SR,6,'#fff','right',false);
  ctx.restore();
}
function drawNameLabel(){
  if(!(G.phase==='live'||G.phase==='dead'))return;
  const e=G.carrier||G.holder||G.qb;
  if(!e||e.team!=='off'||!e.name)return;
  const sg=(steerMode==='stick'&&!portrait)?stickGeom():null;
  const x=sg?Math.round(sg.x+sg.R+14):10+SL,y=VH-BOTH+5-Math.max(0,SB-4),T=G.home;
  ctx.fillStyle='#000'; ctx.fillRect(x-2,y-2,30,30);
  ctx.fillStyle=SKINS[e.sk]; ctx.fillRect(x,y,26,26);
  ctx.fillStyle=T.c1; ctx.fillRect(x,y,26,9); ctx.fillRect(x,y,5,22);
  ctx.fillStyle=light(T.c2); ctx.fillRect(x+3,y,20,2);
  ctx.fillStyle='#111'; ctx.fillRect(x+11,y+12,2,3); ctx.fillRect(x+18,y+12,2,3);
  ctx.fillStyle='#c9c9c9'; ctx.fillRect(x+8,y+18,16,2); ctx.fillRect(x+23,y+9,2,15);
  txt(`${e.name} [${((G.play&&G.play.lbl)||{})[e.role]||((FORMS[G.form]||{}).lbl||{})[e.role]||ROLE_LBL[e.role]||e.role}]`,x+36,y+5,'#fff','left',true);
}
function floatText(s,at,col='#fff'){const n=G.floats.filter(f=>Math.abs(f.x-at.x)<4&&f.t<1).length;G.floats.push({s,x:at.x,y:at.y,t:0,col,oy:n*22});}
function renderSide(){
  buildField();
  camPx=Math.round(cam.x*PXX);
  ctx=wctx;
  ctx.save();
  if(G.shake>0&&!matchMedia('(prefers-reduced-motion: reduce)').matches)ctx.translate(Math.round(rand(-2,2)),Math.round(rand(-2,2)));
  ctx.drawImage(fieldCanvas,camPx+5*PXX,0,WW,WH,0,0,WW,WH);
  drawSideline(); drawLines(); drawRoutes(); drawCatchRing();
  if(G.phase==='halftime')drawHalftimeBand();
  for(const e of [...G.ents].sort((a,b)=>a.y-b.y))drawPlayer(e);
  drawParts(); drawBall(); drawAim();
  for(const f of G.floats)txt(f.s,wx(f.x),wy(f.y)-86-(f.oy||0)-Math.round(f.t*24),f.col);
  ctx.restore();
  const z=Math.max(ZMIN,cam.z), cw=VW/z, ch=VH/z;
  CROP={x:(WW-cw)/2,y:clamp(cam.y==null?STANDH:cam.y,0,WH-ch),z};
  ctx=bctx;
  bctx.imageSmoothingEnabled=false;
  bctx.drawImage(wbuf,CROP.x,CROP.y,cw,ch,0,0,VW,VH);
  drawOffscreen();
  drawConfetti();
  drawHUD(); drawNameLabel();
  if(G.flashT>0){ctx.fillStyle=`rgba(255,255,255,${Math.min(0.6,G.flashT*1.6)})`;ctx.fillRect(0,0,VW,VH);}
  ctx=wctx;
  vctx.imageSmoothingEnabled=false;
  vctx.drawImage(buf,0,0,view.width,view.height);
}
function drawOffscreen(){
  if(!canThrow())return;
  G.routeRecs.forEach((r,i)=>{
    if(i>8)return;
    const sx=(wx(r.x)-CROP.x)*CROP.z, sy=(wy(r.y)-24-CROP.y)*CROP.z;
    const inside=sx>12&&sx<VW-12&&sy>HUDH+12&&sy<VH-BOTH;
    if(inside)return;
    const ax=clamp(sx,26+SL,VW-26-SR), ay=clamp(sy,HUDH+ST+26,VH-BOTH-14-SB);
    const ang=Math.atan2(sy-ay,sx-ax);
    ctx.fillStyle='#000'; ctx.fillRect(ax-13,ay-13,26,26);
    ctx.fillStyle='#ffd23a'; ctx.fillRect(ax-11,ay-11,22,22);
    digit(i+1,ax-3,ay-5,'#fff');
    for(let k=0;k<7;k++){const w=6-k;for(let q=-w;q<=w;q++){const px=ax+Math.cos(ang)*(16+k)-Math.sin(ang)*q*0.8,py=ay+Math.sin(ang)*(16+k)+Math.cos(ang)*q*0.8;ctx.fillStyle='#ffd23a';ctx.fillRect(Math.round(px),Math.round(py),2,2);}}
  });
}
function drawCatchRing(){
  const c=G.catchRing; if(!c||c.t<=0)return;
  ctx.globalAlpha=Math.min(1,c.t*1.5); ring(wx(c.x),wy(c.y),16,7,'#000',3); ring(wx(c.x),wy(c.y),15,6,'#ffffff',2); ctx.globalAlpha=1;
}

/* ================= AUDIO ================= */
let AC=null,MG=null,NB=null,muted=false;
try{muted=localStorage.getItem('hbcuMute')==='1';}catch(e){}
function initAudio(){
  try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback';}catch(_){}
  if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=muted?0:0.55;MG.connect(AC.destination);
    NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}catch(e){AC=null;}}
  if(AC&&AC.state!=='running'){try{AC.resume();}catch(_){}}
  // iOS only starts sound after a tap: play one silent sample to wake the speaker
  if(AC&&!initAudio.woke){try{const b=AC.createBuffer(1,1,22050),s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start(0);initAudio.woke=true;}catch(_){}}
}
// a real tap (touchend / click) is what iPhones accept for starting sound; also wake it up after the app comes back
['touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,()=>initAudio(),{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&AC&&AC.state!=='running'){try{AC.resume();}catch(_){}}});
function env(g,t,a,peak,dur){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);}
function nz(t,dur,freq,q,peak,type='bandpass',a=0.004){if(!AC)return;const s=AC.createBufferSource();s.buffer=NB;s.loop=true;const f=AC.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q;const g=AC.createGain();env(g,t,a,peak,dur);s.connect(f);f.connect(g);g.connect(MG);s.start(t,Math.random()*0.5);s.stop(t+dur+0.05);}
function tn(t,freq,dur,type,peak,glide,lp){if(!AC)return;const o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(freq,t);if(glide)o.frequency.exponentialRampToValueAtTime(glide,t+dur);const g=AC.createGain();env(g,t,0.006,peak,dur);let n=o;if(lp){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;o.connect(f);n=f;}n.connect(g);g.connect(MG);o.start(t);o.stop(t+dur+0.05);}
const mtof=m=>440*Math.pow(2,(m-69)/12);
function sfx(k,v=1){
  if(!AC)return; const t=AC.currentTime;
  switch(k){
    case 'hut':tn(t,190,0.08,'square',0.12,0,900);tn(t+0.16,190,0.08,'square',0.12,0,900);break;
    case 'hit':nz(t,0.16,260,0.7,0.5*v);tn(t,95,0.18,'sine',0.5*v,45);break;
    case 'whistle':tn(t,2700,0.32,'sine',0.12);tn(t,2790,0.32,'sine',0.08);break;
    case 'throw':nz(t,0.22,2200,0.6,0.12,'bandpass',0.05);break;
    case 'catch':tn(t,660,0.06,'square',0.07,0,2000);break;
    case 'juke':tn(t,420,0.12,'triangle',0.15,880);break;
    case 'kick':nz(t,0.12,180,0.8,0.5);tn(t,110,0.16,'sine',0.5,50);break;
    case 'cheer':nz(t,2.6,900,0.35,0.22,'bandpass',0.5);nz(t+0.1,2.4,1600,0.5,0.1,'bandpass',0.6);break;
    case 'groan':nz(t,1.6,380,0.5,0.15,'bandpass',0.3);break;
    case 'click':tn(t,880,0.04,'square',0.05,0,2500);break;
  }
}
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
// Original drumline cadence with a tuba groove and horn stabs, seeded per song so each call sounds different.
function playCadence(song,dur){
  if(!AC)return;
  const r=mulberry(song.seed), st=60/song.bpm/4, t0=AC.currentTime+0.05, steps=Math.floor(dur/st);
  const root=40+Math.floor(r()*6), sc=[0,3,5,7,10,12];
  const bass=[],stabs=[],ghost=[];
  for(let i=0;i<32;i++){bass.push(i%8===0?0:(i%2===0&&r()<0.45)?sc[Math.floor(r()*sc.length)]:null);stabs.push(i%16===0||([3,6,10,14].includes(i%16)&&r()<0.35));}
  for(let i=0;i<16;i++)ghost.push(r()<0.25);
  const maj=r()<0.4;
  for(let i=0;i<steps;i++){
    const t=t0+i*st,s=i%16,s32=i%32;
    if(s===0||s===10||(s===7&&r()<0.3))tn(t,110,0.22,'sine',0.7,42);
    if(s===4||s===12){nz(t,0.16,1900,0.8,0.42);tn(t,210,0.07,'triangle',0.15);}
    else if(ghost[s])nz(t,0.06,2200,0.9,0.12);
    if(i%2===0)nz(t,0.035,8500,1,0.05,'highpass');
    if(i===0)nz(t,1.2,6500,0.4,0.18,'highpass');
    if(bass[s32]!=null)tn(t,mtof(root+bass[s32]),st*1.8,'sawtooth',0.22,0,520);
    if(stabs[s32]&&i>=16)(maj?[12,16,19]:[12,15,19]).forEach(c=>tn(t,mtof(root+12+c),st*1.4,'sawtooth',0.07,0,2400));
  }
}
let bandTO=null;
/* ---------- My Music: the player's own songs replace the built-in band songs ---------- */
const MUSIC=[], BUILT=[]; let musicIdx=-1, musicCur=null, musicEl=null, musicGain=null, musicSrc=null, musicTO=null, musicMem=false;
function mdb(){return new Promise((res,rej)=>{try{const r=indexedDB.open('hbcuMusic',1);r.onupgradeneeded=()=>r.result.createObjectStore('songs',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);}catch(e){rej(e);}});}
function idbReq(q){return new Promise((res,rej)=>{q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error);});}
async function loadMusic(){
  try{const db=await mdb();const all=await idbReq(db.transaction('songs').objectStore('songs').getAll());
    MUSIC.forEach(m=>{if(m.url.startsWith('blob:'))URL.revokeObjectURL(m.url);});MUSIC.length=0;
    all.sort((a,b)=>a.added-b.added).forEach(x=>MUSIC.push({id:x.id,title:x.title,url:URL.createObjectURL(x.blob),pos:0}));
  }catch(_){musicMem=true;}
  musicLbl();
}
const songTitle=f=>f.name.replace(/\.[^.]+$/,'').replace(/[_]+/g,' ').replace(/\s+/g,' ').trim().slice(0,60)||'My song';
async function addSongs(files){
  for(const f of files){
    if(!f.type.startsWith('audio/')&&!/\.(mp3|m4a|aac|wav|ogg|flac)$/i.test(f.name))continue;
    const rec={id:Date.now()+'-'+Math.random().toString(36).slice(2),title:songTitle(f),blob:f,added:Date.now()};
    try{if(musicMem)throw 0;const db=await mdb();const tx=db.transaction('songs','readwrite');tx.objectStore('songs').put(rec);await new Promise((r,j)=>{tx.oncomplete=r;tx.onerror=()=>j(tx.error);});}
    catch(_){musicMem=true;MUSIC.push({id:rec.id,title:rec.title,url:URL.createObjectURL(f),pos:0});}
  }
  if(!musicMem)await loadMusic(); else musicLbl();
}
async function removeSong(id){
  try{if(!musicMem){const db=await mdb();const tx=db.transaction('songs','readwrite');tx.objectStore('songs').delete(id);await new Promise(r=>{tx.oncomplete=r;tx.onerror=r;});return loadMusic();}}catch(_){}
  const i=MUSIC.findIndex(m=>m.id===id);if(i>=0)MUSIC.splice(i,1);musicLbl();
}
// songs shipped with the game for everyone: a songs.json next to index.html, e.g. [{"file":"music/song.mp3","title":"My Song"}]
fetch('songs.json').then(r=>r.ok?r.json():[]).then(a=>{if(Array.isArray(a))a.forEach(x=>{if(x&&x.file)BUILT.push({id:'b'+BUILT.length,title:x.title||x.file,url:x.file,pos:0});});musicLbl();}).catch(()=>{});
const myList=()=>MUSIC.length?MUSIC:BUILT;
function musicLbl(){const b=$('musicBtn');if(b)b.textContent=MUSIC.length?`MY MUSIC (${MUSIC.length})`:'MY MUSIC';}
function playMySong(m,dur){
  initAudio(); if(!AC)return;
  stopMySong(true);
  const a=new Audio(); a.src=m.url; a.preload='auto'; a.setAttribute('playsinline','');
  try{musicSrc=AC.createMediaElementSource(a);musicGain=AC.createGain();musicGain.gain.value=0.0001;musicSrc.connect(musicGain);musicGain.connect(MG);
    const t=AC.currentTime;musicGain.gain.exponentialRampToValueAtTime(0.95,t+0.7);}catch(_){musicSrc=null;musicGain=null;}
  // pick up where this song left off last time, like a station that keeps playing
  a.addEventListener('loadedmetadata',()=>{if(isFinite(a.duration)&&m.pos<a.duration-4)a.currentTime=m.pos;else m.pos=0;},{once:true});
  a.addEventListener('ended',()=>{m.pos=0;});
  a.play().catch(()=>{});
  musicEl=a; musicCur=m; clearTimeout(musicTO); musicTO=setTimeout(()=>stopMySong(false),dur*1000);
}
function stopMySong(fast){
  clearTimeout(musicTO); if(!musicEl)return;
  const a=musicEl,g=musicGain,src=musicSrc,m=musicCur; musicEl=null;musicGain=null;musicSrc=null;
  if(m&&isFinite(a.currentTime))m.pos=a.currentTime;
  const ms=fast?180:1300;
  if(g&&AC){const t=AC.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(Math.max(0.0001,g.gain.value),t);g.gain.exponentialRampToValueAtTime(0.0001,t+ms/1000);}
  setTimeout(()=>{a.pause();try{src&&src.disconnect();}catch(_){}},ms+40);
}
function nextSong(){
  const L=myList();
  if(L.length){musicIdx=(musicIdx+1)%L.length;const m=L[musicIdx];return{t:m.title,mine:m};}
  G.songIdx=(G.songIdx+1)%SONGS.length;return SONGS[G.songIdx];
}
function showMusic(){
  const L=MUSIC, pre=G.paused;
  const list=L.length?L.map((m,i)=>`<div class="mrowm"><span>${i+1}. ${m.title.replace(/[<>&]/g,'')}</span><button class="sbtn mdel" data-id="${m.id}">REMOVE</button></div>`).join(''):'<p class="mnone">No songs yet. Add songs from your phone (MP3 or M4A).</p>';
  modal('MY MUSIC',`<p>Your songs replace the band's songs: at kickoff, big plays, touchdowns and halftime, the band plays your music and the ticker shows the title.</p><div class="mlist">${list}</div><p class="dim">${musicMem?'Your songs will be kept until you close the game.':'Your songs stay saved on this device. They are never uploaded.'}</p>`,[
    {l:'ADD SONGS',fn:()=>$('songFile').click()},
    ...(L.length?[{l:'PLAY A SAMPLE',alt:true,fn:()=>{const s=nextSong();if(s.mine)playMySong(s.mine,6);}}]:[]),
    {l:'DONE',alt:true,fn:()=>{stopMySong(false);closeModal();}}]);
  document.querySelectorAll('.mdel').forEach(b=>b.onclick=async()=>{sfx('click');await removeSong(b.dataset.id);showMusic();});
}
function bandMoment(song,dur=6){
  song=song||nextSong(); G.bandT=dur;
  const b=$('bandBanner');
  const line=`<b>♪</b> The ${G.home.band} is playing “${String(song.t).replace(/[<>&]/g,'')}”`;
  b.innerHTML=`<span class="tk" style="animation-duration:${Math.max(7,dur)}s">${line}</span>`;
  b.classList.remove('hide'); requestAnimationFrame(()=>b.classList.add('on'));
  clearTimeout(bandTO); bandTO=setTimeout(()=>{b.classList.remove('on');setTimeout(()=>{if(!b.classList.contains('on'))b.classList.add('hide');},450);},dur*1000);
  if(song.mine)playMySong(song.mine,dur); else playCadence(song,dur);
}

/* ================= UI HELPERS ================= */
const ordQ=q=>['','1ST','2ND','3RD','4TH','OT'][q]||'';
const ordD=d=>['','1st','2nd','3rd','4th'][d];
const toGoTxt=()=>G.ballOn+G.toGo>=100?'Goal':String(G.toGo);
const ballOnTxt=()=>G.ballOn<50?`${G.home.id} ${G.ballOn}`:G.ballOn===50?'50':`${G.away.id} ${100-G.ballOn}`;
function fmtClock(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function updateHUD(){}
let msgTO=null;
function fitText(el,maxW,minPx){el.style.fontSize='';el.style.whiteSpace='nowrap';let fs=parseFloat(getComputedStyle(el).fontSize)||16;let guard=40;while(el.scrollWidth>maxW&&fs>minPx&&guard--){fs=Math.max(minPx,Math.floor(fs*Math.min(0.95,maxW/el.scrollWidth)));el.style.fontSize=fs+'px';}if(el.scrollWidth>maxW){el.style.whiteSpace='normal';el.style.width=maxW+'px';}else el.style.width='';}
function flash(s,col){const m=$('msg');m.textContent=s;m.style.color=col||'';m.style.display='block';fitText(m,innerWidth*0.9,12);m.style.display='';m.classList.remove('pop');void m.offsetWidth;m.classList.add('pop');clearTimeout(msgTO);msgTO=setTimeout(()=>m.classList.remove('pop'),1500);}
const isTouch=matchMedia('(pointer:coarse)').matches;
const kbUI=!(navigator.maxTouchPoints>0||'ontouchstart' in window);
function setHint(s){const h=$('hint');if(!s){h.classList.add('hide');return;}h.textContent=s;h.classList.remove('hide');}
let rcvKey='';
function updateRcvPad(){
  const pad=$('rcvPad');
  const on=G.phase==='live'&&G.play&&G.play.t==='pass'&&G.holder===G.qb&&!G.ball.air&&!G.carrier&&!G.paused;
  if(!on){if(!pad.classList.contains('hide')){pad.classList.add('hide');rcvKey='';}return;}
  const recs=G.routeRecs.slice(0,5), ready=canThrow(), rpo=G.play.rpo&&!G.rpoDone;
  const key=recs.map(r=>r.role).join(',')+'|'+ready+'|'+rpo;
  if(key!==rcvKey){
    rcvKey=key;
    pad.innerHTML=recs.map((r,i)=>`<button data-i="${i}" style="background:radial-gradient(circle at 35% 28%,#ffffff 0,${RCOL[i]} 38%,${shade(RCOL[i],-0.35)} 100%)" ${ready?'':'disabled'}>${i+1}<small>${ROLE_LBL[r.role]||r.role}</small></button>`).join('')+
      (rpo?'<button class="act" id="giveBtn">GIVE</button>':'')+'<button class="act" id="runQB">RUN</button>';
    pad.querySelectorAll('button[data-i]').forEach(b=>b.onpointerdown=ev=>{ev.preventDefault();const r=G.routeRecs[+b.dataset.i];if(r&&canThrow()){leadThrow(r);updateRcvPad();}});
    const gb=$('giveBtn'); if(gb)gb.onpointerdown=ev=>{ev.preventDefault();rpoGive();};
    $('runQB').onpointerdown=ev=>{ev.preventDefault();scramble();};
    pad.classList.remove('hide');
  }
  // live openness dot in each button's corner
  pad.querySelectorAll('button[data-i]').forEach(b=>{const r=G.routeRecs[+b.dataset.i];if(r)b.style.borderColor=openness(r);});
}
function rcvBadge(i,x,y){
  const n=DIG[i+1],k=2,cx=x+4,cy=y+5;
  ctx.fillStyle='#000'; ctx.beginPath(); ctx.arc(cx,cy+1,10,0,Math.PI*2); ctx.fill();
  ctx.fillStyle=RCOL[i]||'#fff'; ctx.beginPath(); ctx.arc(cx,cy,8.5,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.45)'; ctx.beginPath(); ctx.arc(cx-3,cy-3.5,3,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#000'; for(let q=0;q<15;q++)if(n[q]==='1')ctx.fillRect(cx-3+(q%3)*k,cy-5+((q/3)|0)*k,k,k);
}
function showPads(mode){
  $('padL').classList.toggle('hide',mode!=='run'||steerMode==='stick');
  $('padR').classList.toggle('hide',!mode||mode==='pass');
  $('scrBtn').classList.toggle('hide',mode!=='pass');
  $('jukeBtn').classList.toggle('hide',mode!=='run');
  $('diveBtn').classList.toggle('hide',mode!=='run');
}
function updateControls(){
  if(G.phase!=='live'){showPads(null);setHint(null);return;}
  if(G.carrier){showPads('run');setHint(steerMode==='stick'?'Joystick steers. JUKE and DIVE on the right.':'Hold left or right of your runner to steer');}
  else if(G.play.t==='pass'&&G.holder===G.qb){showPads('pass');setHint(null);void(G.play.rpo&&!G.rpoDone?(kbUI?'RPO: press a receiver number to throw, or wait for the handoff':'RPO: tap a receiver quick, or wait and it is a handoff'):steerMode==='stick'?'Tap a receiver to throw. Joystick moves your QB.':'Tap a receiver to throw to him');}
  else{showPads(null);setHint(null);}
}
function modal(title,html,buttons,cls=''){
  const m=$('modal');m.className='show '+cls;
  const b=$('mbox');b.innerHTML=`<h2>${title}</h2>${html||''}<div class="mbtns"></div>`;
  const w=b.querySelector('.mbtns');
  buttons.forEach(o=>{const bt=document.createElement('button');bt.className='pbtn'+(o.alt?' alt':'');bt.textContent=o.l;if(o.dis)bt.disabled=true;bt.onclick=()=>{sfx('click');o.fn();};w.appendChild(bt);});
  const first=w.querySelector('button:not([disabled])');if(first)first.focus({preventScroll:true});
}
function closeModal(){$('modal').className='';G.kicking=null;}

/* ================= FLOW ================= */
const gameName=()=>G.season&&G.gameTitle?G.gameTitle:classicName(G.home,G.away);
function startGame(resume){
  G.practice=false;
  initAudio(); G.gen++; SPR.clear(); PARTS.length=0; CONF.length=0;
  $('title').classList.add('hide'); $('season').classList.add('hide');
  if(!G.season)G.homecoming=false;
  Object.assign(G,{to:[3,3],pending:0,tmw:{},paused:false,score:[0,0],quarter:1,clock:QLEN,ot:false,twoPt:false,hurry:false,form:'wingt',lastPlay:null,ents:[],floats:[],holder:null,carrier:null,poss:'home',songIdx:-1,qbst:newStat()});
  G.phase='modal'; updateHUD();
  if(resume){
    Object.assign(G,{score:resume.score.slice(),quarter:resume.quarter,clock:resume.clock,ot:!!resume.ot,twoPt:!!resume.twoPt,hurry:!!resume.hurry,form:(FORMS[resume.form]?resume.form:'wingt'),to:resume.to||[3,3],pending:resume.pending||0,tmw:resume.tmw||{}});
    if(resume.qbst)G.qbst=Object.assign(newStat(),resume.qbst);
    G.ballOn=resume.ballOn;G.down=resume.down;G.toGo=resume.toGo;G.ballY=resume.ballY||MIDY;
    flash('RESUMING '+gameName().toUpperCase()); later(1.4,()=>presnap());
    return;
  }
  bandMoment(nextSong(),5); G.cheerT=3;
  showMatchCard();
  if(G.homecoming){later(1.2,()=>confetti());}
  later(3.2,()=>{hideMatchCard();flash('KICKOFF');later(1.1,()=>ourDrive(kickReturn()));});
}
function showMatchCard(){
  const H=G.home,A=G.away,mc=$('matchCard'),esc=t=>String(t).replace(/[<>&]/g,'');
  const rec=T=>{if(G.season&&typeof S!=='undefined'&&S&&S.tbl&&S.tbl[T.id]){const r=S.tbl[T.id];return `${r.w}-${r.l}${r.t?'-'+r.t:''}`;}return `OFF ${T.off}  DEF ${T.def}`;};
  const blk=T=>{const fg=String(T.c1).toUpperCase()==='#FFFFFF'?'#111':'#fff';return `<div class="tm" style="border-color:${light(T.c2)};background:${T.c1};color:${fg}"><b>${esc(T.name).toUpperCase()}</b><i>${esc(T.mascot).toUpperCase()}</i><em>${rec(T)}</em></div>`;};
  mc.innerHTML=`<div class="gn">${esc(gameName()).toUpperCase()}</div><div class="row">${blk(A)}<div class="at">@</div>${blk(H)}</div>${G.homecoming?'<div class="hc">HOMECOMING</div>':''}`;
  mc.classList.remove('out');mc.style.display='block';
  fitText(mc.querySelector('.gn'),Math.min(innerWidth*0.9,560),8);
  mc.querySelectorAll('.tm b').forEach(b=>fitText(b,b.parentElement.clientWidth-12,7));
  requestAnimationFrame(()=>mc.classList.add('on'));
}
function hideMatchCard(){const mc=$('matchCard');mc.classList.add('out');mc.classList.remove('on');setTimeout(()=>{if(!mc.classList.contains('on'))mc.style.display='none';},400);}
const kickReturn=()=>Math.random()<0.45?25:randInt(15,38);

function ourDrive(start){
  if(G.clock<=0&&!periodRollover())return;
  G.poss='home'; G.tempo=0; G.ballOn=start; G.down=1; G.toGo=Math.min(10,100-start); G.ballY=MIDY; G.twoPt=false;
  G.pending=0; const diff=G.score[0]-G.score[1];
  if(G.quarter===4&&G.clock<=150&&diff<=0&&diff>=-8)flash(diff===0?'DRIVE FOR THE WIN':diff>=-3?'FIELD GOAL TIES IT':'GAME ON THE LINE','#ffe14d');
  else if(G.quarter===2&&G.clock<=120)flash('TWO-MINUTE DRILL','#ffe14d');
  else flash(`${G.home.name.toUpperCase()} BALL`);
  presnap();
}
// returns true if play can continue after the clock hit zero
/* ---------- practice: pick any play, rep it from any spot, no clock ---------- */
const PSPOTS=[[25,'OWN 25'],[50,'MIDFIELD'],[80,'RED ZONE'],[97,'GOAL LINE']];
function startPractice(){
  initAudio(); G.gen++; SPR.clear(); PARTS.length=0; CONF.length=0;
  $('title').classList.add('hide'); $('season').classList.add('hide');
  Object.assign(G,{practice:true,season:false,homecoming:false,to:[0,0],pending:0,tmw:{},paused:false,score:[0,0],quarter:1,clock:QLEN,ot:false,twoPt:false,hurry:false,form:'wingt',lastPlay:null,ents:[],floats:[],holder:null,carrier:null,poss:'home',songIdx:-1,
    pSpot:0,pIdx:0,ps:{att:0,cmp:0,pyd:0,car:0,ryd:0,td:0,int:0,fg:0,fga:0}});
  G.play=FORMS.wingt.plays[0]; flash('PRACTICE'); practiceReset();
}
function practiceSummary(){
  const P=G.ps; G.phase='modal'; $('presnap').classList.add('hide'); updateSit();
  const sv=loadLocal(), next=sv&&!sv.done&&sv.games[sv.week];
  modal('PRACTICE OVER',`<p>Passing: ${P.cmp} of ${P.att} for ${P.pyd} yards${P.int?`, ${P.int} INT`:''}</p><p>Rushing: ${P.car} carries for ${P.ryd} yards</p><p>Touchdowns: ${P.td}  |  Field goals: ${P.fg} of ${P.fga}</p><p>Ready? ${G.home.name} vs ${G.away.name}: ${classicName(G.home,G.away)}.</p>`,
    [{l:'PLAY THE GAME',fn:()=>{closeModal();G.practice=false;G.season=false;startGame();}},
     ...(next?[{l:`SEASON: ${sv.team} vs ${next.opp}`,alt:true,fn:()=>{closeModal();G.practice=false;S=sv;showSeason();}}]:[]),
     {l:'KEEP PRACTICING',alt:true,fn:()=>{closeModal();G.practice=true;practiceReset();}},
     {l:'MAIN MENU',alt:true,fn:()=>{closeModal();toTitle();}}]);
}
function practiceReset(){
  const sp=PSPOTS[G.pSpot][0]; G.ballOn=sp; G.down=1; G.toGo=Math.min(10,100-sp); G.ballY=MIDY; G.twoPt=false; G.pending=0;
  presnap(true);
}
function practicePick(d){
  if(G.phase!=='presnap')return; sfx('click');
  const pl=FORMS[G.form].plays; G.pIdx=(G.pIdx+d+pl.length)%pl.length; G.play=pl[G.pIdx]; G.motionDone=false; buildFormation(); renderPresnap();
}
function practiceResolve(){
  const r=G.res,P=G.ps,thrown=G.throwT!=null;
  const g=r.type==='td'?100-G.ballOn:(r.type==='inc'||r.type==='int')?0:Math.round(r.x-10)-G.ballOn;
  if(thrown){P.att++;if(r.type!=='inc'&&r.type!=='int'){P.cmp++;P.pyd+=g;}if(r.type==='int')P.int++;}
  else{P.car++;P.ryd+=g;}
  if(r.type==='td'){P.td++;flash('TOUCHDOWN!');bandMoment(null,5);}
  else if(r.type==='int'){flash('INTERCEPTED','#ff6b6b');sfx('groan');}
  else if(r.type==='inc')flash('INCOMPLETE');
  else if(g>=20){flash(`BIG PLAY: ${g} YARDS`,'#ffe14d');G.cheerT=2;sfx('cheer');}
  later(r.type==='td'?2.2:1.2,practiceReset);
}
/* ---------- game clock: timeouts, two-minute warning, running clock between snaps ---------- */
const lateHalf=()=>((G.quarter===2||G.quarter===4)&&G.clock<=120)||G.quarter===5;
// burn game time; stops at the two-minute warning. Returns true if the warning hit.
function burn(sec){
  const q=G.quarter; G.tmw=G.tmw||{};
  if((q===2||q===4)&&!G.tmw[q]&&G.clock>120&&G.clock-sec<=120){G.clock=120;G.tmw[q]=true;G.pending=0;flash('TWO-MINUTE WARNING','#ffe14d');sfx('whistle');updateHUD();return true;}
  G.clock=Math.max(0,G.clock-sec); return false;
}
// time left to run before the next snap (the clock is running). Charged at the snap, or ticked live in the last two minutes.
function chargePending(){
  const p=G.pending||0; G.pending=0; if(p<=0)return true;
  burn(p); updateHUD();
  if(G.clock>0)return true;
  if(G.quarter===1||G.quarter===3){periodRollover();return true;}
  timeExpired(); return false;
}
function timeExpired(){
  G.clock=0; G.pending=0; G.phase='modal'; $('presnap').classList.add('hide'); updateSit(); updateHUD();
  flash(G.quarter===2?'END OF THE HALF':'TIME EXPIRES'); sfx('whistle');
  later(1.4,()=>periodRollover());
}
function tickClock(dt){
  if(G.practice)return;
  if(G.phase!=='presnap'||!(G.pending>0)||!lateHalf()||$('modal').classList.contains('show'))return;
  const t=Math.min(G.pending,dt*7); G.pending-=t;
  if(burn(t))return;
  if(G.clock<=0)timeExpired();
}
function callTimeout(){
  if(G.phase!=='presnap'||!(G.to&&G.to[0]>0))return;
  if(!(G.pending>0)){flash('CLOCK IS ALREADY STOPPED');return;}
  G.to[0]--; G.pending=0; sfx('whistle'); flash(`TIMEOUT ${G.home.id}  (${G.to[0]} LEFT)`,'#ffe14d'); updateHUD(); updateSit();
}
function spikeBall(){
  if(G.phase!=='presnap'||!(G.pending>0)||G.down>=4)return;
  const hurry=Math.min(G.pending,6); G.pending=0; burn(hurry+1); updateHUD();
  if(G.clock<=0){timeExpired();return;}
  G.down++; sfx('whistle'); flash('SPIKE. CLOCK STOPPED','#ffe14d'); presnap(true);
}
function kneelDown(){
  if(G.phase!=='presnap'||G.down>=4)return;
  if(!chargePending())return;
  burn(2); G.ballOn=Math.max(1,G.ballOn-1); G.down++; G.toGo=Math.min(G.toGo+1,100-G.ballOn); G.tempo=0;
  flash('VICTORY FORMATION'); G.pending=lateHalf()?40:35; updateHUD();
  if(G.clock<=0){timeExpired();return;}
  presnap();
}
const fgDist=()=>100-G.ballOn+17;
function fgAttempt(){
  const fg=fgDist(); if(fg>60)return;
  if(!chargePending())return;
  $('presnap').classList.add('hide'); G.phase='modal'; updateSit();
  kickMeter(fg,ok=>{
    if(G.practice){G.ps.fga++;if(ok){G.ps.fg++;flash('FIELD GOAL GOOD');confetti();}else{flash('NO GOOD','#ff6b6b');sfx('groan');}later(1.4,practiceReset);return;}
    burn(5); updateHUD();
    if(ok){addScore(0,3);flash(G.clock<=0&&(G.quarter===4||G.quarter===5)&&G.score[0]>G.score[1]?'WALK-OFF FIELD GOAL':'FIELD GOAL GOOD');bandMoment();confetti();if(G.ot)return later(2,finalScreen);later(2,kickoffToOpp);}
    else{flash('NO GOOD','#ff6b6b');sfx('groan');later(1.6,()=>oppDrive(clamp(100-(G.ballOn-7),20,99)));}
  });
}
// situation row above the play-call bar: score and clock context plus the clock-management buttons
let sitKey='';
function updateSit(){
  const bar=$('sitBar'); if(!bar)return;
  const on=G.phase==='presnap'&&!G.paused&&!$('modal').classList.contains('show')&&!$('presnap').classList.contains('hide');
  const diff=G.score[0]-G.score[1], late=lateHalf(), q4=G.quarter>=4;
  const to=G.to?G.to[0]:0, run=G.pending>0;
  const showTO=on&&to>0&&run, showSpike=on&&late&&run&&G.down<4, showKneel=on&&late&&G.down<4&&(G.quarter===2||diff>0);
  const showFG=on&&G.down<4&&fgDist()<=60&&(G.practice||late||(G.quarter===4&&G.clock<=300));
  let txt='';
  if(on&&(late||(q4&&G.clock<=300))){
    const lead=diff>0?`UP ${diff}`:diff<0?`DOWN ${-diff}`:'TIED';
    txt=`${G.quarter===2?'END OF HALF':G.quarter===5?'OVERTIME':lead} · ${to} TO · CLOCK ${run?'RUNNING':'STOPPED'}`;
  }
  const key=[on,txt,showTO,showSpike,showKneel,showFG,to].join('|');
  if(key!==sitKey){
    sitKey=key;
    $('sitTxt').textContent=txt; $('sitTxt').classList.toggle('hide',!txt);
    $('toBtn').classList.toggle('hide',!showTO); $('toBtn').textContent=`TIMEOUT (${to})`;
    $('spikeBtn').classList.toggle('hide',!showSpike);
    $('kneelBtn').classList.toggle('hide',!showKneel);
    $('fgBtn').classList.toggle('hide',!showFG); $('fgBtn').textContent=`FIELD GOAL ${fgDist()}`;
    bar.classList.toggle('hide',!(txt||showTO||showSpike||showKneel||showFG));
  }
  if(!bar.classList.contains('hide')){bar.style.transform='translateX(-50%)';const vis=[...bar.children].filter(e=>!e.classList.contains('hide'));vis.forEach((e,i)=>e.style.borderLeft=i===0?'0':'');const bw=bar.scrollWidth,mw=innerWidth*0.94;if(bw>mw)bar.style.transform=`translateX(-50%) scale(${(mw/bw).toFixed(3)})`;let t=0;for(const id of ['bandBanner','readyBtn']){const e=$(id);if(e&&!e.classList.contains('hide')){const b=e.getBoundingClientRect();if(b.height)t=Math.max(t,b.bottom);}}
    if(!t){const r=view.getBoundingClientRect();t=r.top+(HUDH+ST)*(r.width/VW);}bar.style.bottom='auto';bar.style.top=Math.round(t+6)+'px';}
}
function periodRollover(){
  if(G.quarter===1||G.quarter===3){G.quarter++;G.clock=QLEN;flash('END OF '+ordQ(G.quarter-1));updateHUD();return true;}
  if(G.quarter===2){halftime();return false;}
  endRegulation();return false;
}

function callPlay(){
  const F=FORMS[G.form];
  if(G.form==='mine'&&F.plays.length){G.pIdx=clamp(G.pIdx||0,0,F.plays.length-1);return F.plays[G.pIdx];}
  let pr=0.45; if(G.toGo>=8)pr=0.65; if(G.toGo<=2)pr=0.25; if(G.down>=3&&G.toGo>=7)pr=1; else if(G.down>=3&&G.toGo<=2)pr=0; if(G.ballOn>=95&&G.toGo<7)pr=0.35; if(G.twoPt)pr=0.5;
  const diff=G.score[0]-G.score[1];
  if(G.quarter===2&&G.clock<=120)pr=Math.max(pr,0.75);
  if(G.quarter>=4&&G.clock<=120)pr=diff<=0?0.85:0.12;
  else if(G.quarter>=4&&G.clock<=300&&diff<-8)pr=Math.max(pr,0.75);
  const pass=Math.random()<pr;
  let pool=F.plays.filter(p=>pass?p.t==='pass':p.t!=='pass');
  if(!pool.length)pool=F.plays.slice();
  const alt=pool.filter(p=>p!==G.lastPlay); if(alt.length)pool=alt;
  const p=pick(pool); G.lastPlay=p; return p;
}

function mkEnt(team,role,x,y,spd){return{team,role,x,y,vx:0,vy:0,spd,anim:Math.random()*10,stun:0,engFrame:-1,engStart:0,lastEng:-9,freeUntil:0,shed:2,blockT:null,route:null,ri:0,elig:false,down:false,sk:randInt(0,5),mode:'idle',jukeT:0,jukeCD:0,jukeDir:1,diveT:0,slowT:0,autoT:null,assign:null,zone:null,tx:x,ty:y,react:6,ballReact:0,num:team==='off'?(rosterFor(G.home)._n[role]||randInt(1,99)):randInt(...(NUMR[role]||[1,99]))};}
function buildFormation(){
  const F=FORMS[G.form],lx=losX(),by=G.ballY,f=G.flip,ents=[];
  const hr=G.home.off/80, dr=G.away.def/80*(1-Math.min(0.09,0.018*(G.tempo||0)));
  const OLY=(G.play&&G.play.ol)||F.ol;
  OL.forEach((r,i)=>ents.push(mkEnt('off',r,lx-0.6,clamp(by+(OLY?OLY[i]:(i-2)*1.25*(F.split||1))*f,1,FW-1),5.0)));
  for(const [r,[dx,dy]] of Object.entries((G.play&&G.play.pos)||F.pos)){const e=mkEnt('off',r,lx+dx,clamp(by+dy*f,1.5,FW-1.5),((F.spd&&F.spd[r])||SPD[r])*hr);e.elig=r!=='QB';e.name=rosterFor(G.home)[r];e.star=(STARS[G.form]||['QB']).includes(r);if(e.star){const p=e.name.split('.');e.label=p[0]+'.'+p[1][0];}ents.push(e);if(r==='QB'){G.qb=e;if(G.season&&S&&S.c&&!S.c.over){e.num=S.c.num;e.name=qbShort();if(e.star)e.label=e.name;}}}
  // the front lines up on the offensive line: pinched against tight splits, wider against wide ones, shaded toward an unbalanced side
  const oly=ents.filter(e=>OL.includes(e.role)).map(e=>e.y),omin=Math.min(...oly),omax=Math.max(...oly),omid=(omin+omax)/2,osc=clamp((omax-omin)/5,0.7,1.5);
  [-3.4,-1.1,1.1,3.4].forEach(dy=>ents.push(mkEnt('def','DL',lx+1.4,clamp(omid+dy*osc,1,FW-1),6.3*dr)));
  [-4,0,4].forEach(dy=>ents.push(mkEnt('def','LB',lx+4.5,by+dy,7.3*dr)));
  const recs=ents.filter(e=>e.elig);
  const top=recs.filter(e=>e.y<by).sort((a,b)=>a.y-b.y)[0], bot=recs.filter(e=>e.y>by).sort((a,b)=>b.y-a.y)[0];
  ents.push(mkEnt('def','CB',lx+(top&&by-top.y>7?6:4),top&&by-top.y>7?top.y:by-8,8.2*dr));
  ents.push(mkEnt('def','CB',lx+(bot&&bot.y-by>7?6:4),bot&&bot.y-by>7?bot.y:by+8,8.2*dr));
  ents.push(mkEnt('def','S',lx+12,by-8,8.0*dr)); ents.push(mkEnt('def','S',lx+12,by+8,8.0*dr));
  // trips or a stack to one side: rotate a safety down over it and walk the linebacker out
  for(const sg of [-1,1]){
    const wide=recs.filter(e=>(e.y-by)*sg>9);
    if(wide.length>=3){
      const sy=wide.reduce((a,e)=>a+e.y,0)/wide.length;
      const sf=ents.filter(d=>d.role==='S').sort((a,b)=>Math.abs(a.y-sy)-Math.abs(b.y-sy))[0];
      const lb=ents.filter(d=>d.role==='LB').sort((a,b)=>Math.abs(a.y-sy)-Math.abs(b.y-sy))[0];
      if(sf){sf.x=lx+7;sf.y=clamp(sy-sg*1.5,1.5,FW-1.5);}
      if(lb){lb.x=lx+4.5;lb.y=clamp(by+(sy-by)*0.55,1.5,FW-1.5);}
    }
  }
  G.ents=ents;
}
function presnap(keepPlay){
  if(!keepPlay)G.play=callPlay();
  G.flip=Math.random()<0.5?1:-1; buildFormation();
  G.phase='presnap'; G.holder=null; G.carrier=null; G.aiming=false; G.motionDone=false;
  G.ball={air:false,x:losX(),y:G.ballY,z:0}; G.poss='home';
  renderPresnap(); updateHUD(); updateControls(); seasonCheckpoint();
}
function isPassPlay(q){return q.t==='pass';}
function audibleTarget(){
  const P=G.play,pl=FORMS[G.form].plays;
  if(G.audTo===P&&G.audFrom&&pl.includes(G.audFrom))return G.audFrom;
  const want=!isPassPlay(P),key=o=>JSON.stringify(o||null);let best=null,bs=1e9;
  for(const q of pl){if(q===P||isPassPlay(q)!==want)continue;
    const sc=(key(q.pos)===key(P.pos)?0:4)+(key(q.ol)===key(P.ol)?0:2)+(q.mo?1:0)+(q.pull?0.2:0);
    let fit=0;if(!want&&G.toGo>=7&&/draw|counter|trap|reverse|jet|power|toss/i.test(q.n))fit=-1.5;if(want&&G.toGo<=2&&(/screen|arrow|flat|boot|quick|slant|swing/i.test(q.n)||Math.max(0,...Object.values(q.r||{}).map(r=>Math.max(...r.map(p=>p[0]))))<=8))fit=-1.5;
    if(sc+fit<bs){bs=sc+fit;best=q;}}
  return best;
}
function updateAudible(){
  const b=$('audBtn'); if(G.audTo!==G.play){G.audTo=null;G.audFrom=null;}
  const t=(G.phase==='presnap'&&G.poss==='home')?audibleTarget():null;
  if(!t){b.classList.add('hide');placeAudible();return;}
  const tag=$('audTag'); tag.textContent=isPassPlay(t)?'PASS':t.t==='option'?'OPTION':'RUN';
  tag.style.background=isPassPlay(t)?'#7fd3ff':t.t==='option'?'#ff9ad5':'#ffb24d';
  $('audName').textContent=t.n.toUpperCase(); b.classList.remove('hide'); placeAudible();
}
function placeAudible(){
  const b=$('audBtn'),ps=$('presnap'),si=G.safeCss||{l:0,r:0,b:0},audOn=!b.classList.contains('hide');
  if(!portrait&&!ps.classList.contains('hide')){
    // sideways: joystick | play bar | Audible, all on one bottom row
    const st=steerMode==='stick'?(stickCache||(stickGeom(),stickCache)):null;
    const left=st?Math.round(st.cx+st.R*1.25+10):Math.max(12,si.l+10), rm=Math.max(12,si.r+10);
    const bot=st?Math.round(innerHeight-(st.cy+st.R)):Math.max(10,si.b+8);
    let right=rm;
    if(audOn){b.style.right=rm+'px';b.style.bottom='auto';const bw=b.getBoundingClientRect().width||150;right=rm+bw+8;}
    Object.assign(ps.style,{left:left+'px',right:right+'px',transform:'none',width:'auto',maxWidth:'none',bottom:bot+'px'});
    document.body.classList.toggle('narrowbar',false);document.body.classList.add('pstrip');
    const pst=$('playStrip');$('psTag').textContent=$('callTag').textContent;$('psTag').style.background=$('callTag').style.background||getComputedStyle($('callTag')).backgroundColor;
    $('psName').textContent=$('callName').textContent;$('psDesc').textContent=$('callDesc').textContent;pst.classList.remove('hide');
    {const pr=ps.getBoundingClientRect();pst.style.left=Math.round(pr.left)+'px';pst.style.width=Math.round(pr.width)+'px';pst.style.top='auto';pst.style.bottom=Math.round(innerHeight-pr.top)+'px';
     const nm=$('psName');nm.style.fontSize='';let fs=13;while(nm.scrollWidth>nm.clientWidth+1&&fs>9){fs--;nm.style.fontSize=fs+'px';}}
    if(audOn){const pr=ps.getBoundingClientRect(),bh=b.getBoundingClientRect().height;b.style.top=Math.round(pr.top+(pr.height-bh)/2)+'px';}
    return;
  }
  Object.assign(ps.style,{left:'',right:'',transform:'',width:'',maxWidth:'',bottom:''});b.style.top='';$('playStrip').classList.add('hide');document.body.classList.remove('pstrip');
  if(!audOn||ps.classList.contains('hide'))return;
  const r=ps.getBoundingClientRect(); b.style.right=Math.max(8,innerWidth-r.right)+'px'; b.style.bottom=(innerHeight-r.top+8)+'px';
}
function doAudible(){
  if(G.phase!=='presnap')return; const t=audibleTarget(); if(!t)return;
  const from=G.audTo===G.play?null:G.play; sfx('click');
  if(from){G.audFrom=from;G.audTo=t;}else{G.audFrom=G.play;G.audTo=t;}
  G.play=t; if(G.practice)G.pIdx=FORMS[G.form].plays.indexOf(t); G.motionDone=false; buildFormation(); renderPresnap(); flash('AUDIBLE!');
}
function renderPresnap(){
  const P=G.play;
  $('fName').textContent=FORMS[G.form].name.toUpperCase();
  $('fSub').textContent=G.twoPt?'Two-point try':`Ball on ${ballOnTxt()}`;
  const tag=$('callTag'); tag.textContent=P.rpo?'RPO':P.rp?'RUN-PASS':P.t==='pass'?'PASS':P.t==='option'?'OPTION':'RUN';
  tag.style.background=P.rpo||P.rp?'#b4f07a':P.t==='pass'?'#7fd3ff':P.t==='option'?'#ff9ad5':'#ffb24d';
  $('tempoBtn').textContent=G.hurry?'TEMPO: ON':'TEMPO';
  const pr=!!G.practice,pk=pr||G.form==='mine'; $('tempoBtn').classList.toggle('hide',pr); $('spotBtn').classList.toggle('hide',!pr); $('pPrev').classList.toggle('hide',!pk); $('pNext').classList.toggle('hide',!pk);
  if(pr){const pl=FORMS[G.form].plays;G.pIdx=Math.max(0,pl.indexOf(P));$('spotBtn').textContent=PSPOTS[G.pSpot][1];$('fSub').textContent=`Play ${G.pIdx+1} of ${pl.length}`;} $('tempoBtn').classList.toggle('on',!!G.hurry);
  $('callName').textContent=P.n.toUpperCase(); $('callDesc').textContent=P.d+(steerMode==='stick'?' Press the joystick to snap.':' Tap the field to snap.');
  $('snapBtn').classList.toggle('hide',steerMode==='stick');
  $('presnap').classList.remove('hide');
  updateAudible();
}
function setFormation(k){
  if(G.phase!=='presnap')return; sfx('click');
  G.form=k; G.play=G.practice?FORMS[k].plays[0]:callPlay(); G.pIdx=0; G.flip=Math.random()<0.5?1:-1; G.motionDone=false; buildFormation(); renderPresnap();
}
function startMotion(){
  const P=G.play,lx=losX(),by=G.ballY,f=G.flip; G.motion=[];
  for(const [r,[dx,dy]] of Object.entries(P.mo)){const e=G.ents.find(o=>o.team==='off'&&o.role===r);if(e)G.motion.push({e,x:lx+dx,y:clamp(by+dy*f,1.5,FW-1.5)});}
  G.phase='motion'; G.motionT=0; $('presnap').classList.add('hide'); sfx('click'); floatText('MOTION',G.motion[0]?G.motion[0].e:G.qb,'#ffe14d');
}
function updateMotion(dt){
  G.motionT+=dt; let done=true;
  for(const m of G.motion){if(!moveTo(m.e,m.x,m.y,m.e.spd*0.85,dt))done=false;}
  if(done||G.motionT>2.2){G.motionDone=true;G.phase='presnap';snap();}
}
function snap(){
  if(G.phase!=='presnap')return; initAudio();
  if(!chargePending())return;
  if(G.play.mo&&!G.motionDone){startMotion();return;}
  $('presnap').classList.add('hide');
  const P=G.play,lx=losX(),by=G.ballY,f=G.flip,F=FORMS[G.form];
  G.tempo=G.hurry?(G.tempo||0)+1:0;
  G.qbStickT=null;
  Object.assign(G,{phase:'live',t:0,frame:0,scrambled:false,handoffT:null,passTarget:null,aiming:false,holder:G.qb,carrier:null,pTh:false,pCatch:false,fdLine:G.ballOn+G.toGo,losAtSnap:lx,runner:null,throwT:null,possT:null,aimLock:null});
  G.ball={air:false,x:lx,y:by,z:0};
  const offs=G.ents.filter(e=>e.team==='off'),defs=G.ents.filter(e=>e.team==='def');
  for(const e of offs){
    if(OL.includes(e.role)){e.mode='block';const pl=P.pull&&P.pull[e.role];e.pullTo=pl?{x:lx+pl[0],y:clamp(by+pl[1]*f,1,FW-1)}:null;continue;}
    if(e.role==='QB'){e.mode='qb';continue;}
    if(P.t==='pass'&&P.r[e.role]){e.mode='route';e.r0={x:e.x,y:e.y};e.route=P.r[e.role].map(([dx,dy])=>({x:e.x+dx,y:clamp(e.y+dy*f,0.8,FW-0.8)}));e.ri=0;}
    else if(P.t!=='pass'&&e.role===P.c)e.mode='runner';
    else e.mode='block';
  }
  G.routeRecs=offs.filter(e=>e.mode==='route');
  if(P.t==='pass')G.qbSpot={x:lx+P.qb[0],y:clamp(by+P.qb[1]*f,2,FW-2)};
  else{
    const side=Math.sign(P.aim[1]||1)*f;
    if(P.c==='QB'){G.carrier=G.qb;G.qb.mode='carrier';G.qb.autoT={x:lx+P.aim[0],y:clamp(by+P.aim[1]*f,2,FW-2)};G.handoffT=0;}
    else{
      G.runner=offs.find(e=>e.role===P.c);
      G.mesh=P.mesh?{x:lx+P.mesh[0],y:by+P.mesh[1]*f}:F.gun?{x:G.qb.x+0.2,y:G.qb.y+side*0.9}:{x:lx-2.6,y:by+side*0.9};
      G.qbSpot=F.gun?{x:G.qb.x,y:G.qb.y}:{x:lx-2.4,y:by+side*0.3};
    }
  }
  G.fakeE=null; G.rpoDone=false;
  const fkRole=P.fake||(P.rpo&&P.rpo.c);
  if(fkRole){
    const fe=offs.find(e=>e.role===fkRole);
    if(fe&&fe.mode!=='route'&&fe!==G.runner&&fe!==G.carrier){
      const fa=P.fa||(P.rpo&&P.rpo.aim),side=Math.sign((fa||[0,1])[1]||1)*f;
      fe.mode='fake'; fe.fm=false; G.fakeE=fe; G.fakeUntil=P.rpo?P.rpo.t+0.15:P.t==='pass'?1.25:1.0;
      G.fakeMesh=F.gun?{x:G.qb.x+0.3,y:G.qb.y+side*0.9}:{x:lx-2.4,y:by+side*0.8};
      G.fakeAim={x:lx+(fa?fa[0]:3),y:clamp(by+(fa?fa[1]:6)*f,1.5,FW-1.5)};
    }
  }
  const dl=defs.filter(d=>d.role==='DL'), ol=offs.filter(e=>OL.includes(e.role));
  for(const d of dl){let best=null,bd=1e9;for(const o of ol){if(o.blockT)continue;const dd=dist(o,d);if(dd<bd){bd=dd;best=o;}}if(best)best.blockT=d;}
  const ratio=G.away.def/G.home.off;
  for(const d of defs){d.shed=(P.t==='pass'?rand(3.2,5.4):rand(1.3,2.8))*ratio;d.mode=d.role==='DL'?'rush':'zone';d.react=rand(3,5.5);d.zone={x:d.x+5,y:d.y};d.bite=!!G.fakeE&&d.role!=='DL'&&Math.random()<(d.role==='LB'?0.5:0.18);}
  const recs=offs.filter(e=>e.elig).sort((a,b)=>Math.abs(b.y-by)-Math.abs(a.y-by));
  const cov=defs.filter(d=>d.role!=='DL'), used=new Set();
  for(const r of recs){let best=null,bd=1e9;for(const d of cov){if(used.has(d))continue;const dd=Math.abs(d.y-r.y)+Math.abs(d.x-r.x)*0.3;if(dd<bd){bd=dd;best=d;}}if(best){used.add(best);best.assign=r;best.mode='cover';}}
  for(const d of cov)if(!used.has(d)&&d.role==='LB'&&Math.random()<0.08){d.mode='rush';d.shed=1.2;}
  sfx('hut'); updateHUD(); updateControls();
}

/* ================= PLAY SIM ================= */
function moveTo(e,tx,ty,spd,dt){
  const dx=tx-e.x,dy=ty-e.y,d=Math.hypot(dx,dy);
  if(d<0.05||spd<=0){e.vx=e.vy=0;return d<0.05;}
  const step=Math.min(d,spd*dt);
  e.vx=dx/d*spd;e.vy=dy/d*spd;e.x+=dx/d*step;e.y+=dy/d*step;e.anim+=dt*spd;
  return step>=d;
}
function updateLive(dt){
  G.t+=dt; G.frame++;
  for(const e of G.ents){if(e.stun>0)e.stun-=dt;}
  rpoCheck();
  for(const e of G.ents)if(e.team==='off'&&G.phase==='live')offAI(e,dt);
  for(const e of G.ents)if(e.team==='def'&&G.phase==='live')defAI(e,dt);
  if(G.phase!=='live')return;
  updateBall(dt);
  if(G.phase==='live')contact();
}
function offAI(e,dt){
  if(e===G.carrier)return carrierMove(e,dt);
  if(e.role==='QB')return qbAI(e,dt);
  if(e.mode==='runner')return runnerAI(e,dt);
  if(e.mode==='fake')return fakeAI(e,dt);
  if(e.mode==='route'){
    if(G.ball.air&&G.passTarget===e){moveTo(e,G.ball.tx,G.ball.ty,e.spd,dt);return;}
    if(G.carrier)e.mode='block';
    else{
      if(e.ri<e.route.length){const w=e.route[e.ri];if(moveTo(e,w.x,w.y,e.spd,dt))e.ri++;}
      else{if(e.exitT==null)e.exitT=G.t;const d=routeExit(e);if(d&&G.t-e.exitT<1.5&&e.x<118&&e.y>1.2&&e.y<FW-1.2)moveTo(e,e.x+d[0]*3,e.y+d[1]*3,e.spd*0.92,dt);else moveTo(e,e.x,e.y,0,dt);}
      return;
    }
  }
  blockAI(e,dt);
}
function qbAI(e,dt){
  const P=G.play;
  if(P.t==='pass'){
    if(G.holder!==e){moveTo(e,e.x,e.y,0,dt);return;}
    if(steerMode==='stick'&&STICK.on&&Math.hypot(STICK.jx,STICK.jy)>0.15&&G.t>0.15){
      // joystick moves the QB in the pocket: up = step up, down = drift back, sideways = slide or roll out
      const sp=4.6; e.vx=-STICK.jy*sp; e.vy=STICK.jx*sp;
      e.x+=e.vx*dt; e.y=clamp(e.y+e.vy*dt,1,FW-1); e.anim+=dt*sp;
      G.qbSpot={x:e.x,y:e.y}; G.qbStickT=G.t;
      if(e.x>G.losAtSnap+0.3){scramble();floatText('SCRAMBLE',e,'#ffe14d');}
      return;
    }
    moveTo(e,G.qbSpot.x,G.qbSpot.y,5.5,dt);return;
  }
  if(G.handoffT===null)moveTo(e,G.qbSpot.x,G.qbSpot.y,6,dt);
  else{const side=Math.sign(P.aim[1]||1)*G.flip;moveTo(e,G.losAtSnap-4,clamp(G.ballY-side*6,2,FW-2),4,dt);}
}
function runnerAI(e,dt){
  const delay=G.play.delay||0;
  if(G.t<delay){moveTo(e,e.x,e.y,0,dt);return;}
  moveTo(e,G.mesh.x,G.mesh.y,e.spd*0.85,dt);
  if((dist(e,G.mesh)<0.8&&G.t>0.25+delay)||G.t>1.1+delay)handoff(e);
}
function fakeAI(e,dt){
  if(G.t>G.fakeUntil||G.ball.air){e.mode='block';return blockAI(e,dt);}
  if(!e.fm&&(moveTo(e,G.fakeMesh.x,G.fakeMesh.y,e.spd*0.9,dt)||G.t>0.55)){e.fm=true;floatText('FAKE',e,'#ffb3e0');}
  if(e.fm)moveTo(e,G.fakeAim.x,G.fakeAim.y,e.spd*(G.play.rpo?0.6:1),dt);
}
// RPO: if the QB hasn't thrown by the read time, the ball goes to the back
function rpoCheck(){
  const P=G.play; if(!P.rpo||G.rpoDone||G.holder!==G.qb||G.ball.air||G.carrier||G.aiming||!G.fakeE)return;
  if(G.t<P.rpo.t)return;
  rpoGive();
}
function rpoGive(){
  const P=G.play; if(!P.rpo||G.rpoDone||G.holder!==G.qb||G.ball.air||G.carrier||!G.fakeE)return;
  G.rpoDone=true; const e=G.fakeE; G.fakeE=null;
  e.mode='carrier'; e.autoT={x:G.losAtSnap+P.rpo.aim[0],y:clamp(G.ballY+P.rpo.aim[1]*G.flip,2,FW-2)};
  G.holder=e; G.carrier=e; G.handoffT=G.t; floatText('GIVE',e,'#ff9ad5'); updateControls();
}
function handoff(e){
  const P=G.play; G.handoffT=G.t; let c=e;
  if(P.t==='option'&&Math.random()<0.45){c=G.qb;c.autoT={x:G.losAtSnap+P.keep[0],y:clamp(G.ballY+P.keep[1]*G.flip,2,FW-2)};floatText('QB KEEPS',c,'#ff9ad5');}
  else if(P.t==='option')floatText('GIVE',e,'#ff9ad5');
  if(c===e)e.autoT={x:G.losAtSnap+P.aim[0],y:clamp(G.ballY+P.aim[1]*G.flip,2,FW-2)};
  e.mode=c===e?'carrier':'block'; c.mode='carrier';
  G.holder=c; G.carrier=c; updateControls();
}
function findBlockTarget(e){
  let best=null,bd=1e9;
  for(const d of G.ents){
    if(d.team!=='def'||d.down||G.t<d.freeUntil)continue;
    const dd=dist(e,d); if(dd>7)continue;
    let taken=0; for(const o of G.ents)if(o!==e&&o.blockT===d)taken++;
    const s=dd+taken*4-(d.x>e.x?0.5:0);
    if(s<bd){bd=s;best=d;}
  }
  return best;
}
function blockAI(e,dt){
  if(e.stun>0){moveTo(e,e.x,e.y,0,dt);return;}
  if(e.pullTo&&G.t<0.8){moveTo(e,e.pullTo.x,e.pullTo.y,e.spd*1.15,dt);e.blockT=null;return;}
  const prot=G.holder||G.qb;
  let t=e.blockT;
  if(!t||t.down||dist(e,t)>9||G.t<t.freeUntil)t=e.blockT=findBlockTarget(e);
  if(!t){if(G.carrier&&G.carrier!==e)moveTo(e,G.carrier.x+3,G.carrier.y+(e.y-G.carrier.y)*0.5,e.spd*0.8,dt);else moveTo(e,e.x,e.y,0,dt);return;}
  const dx=prot.x-t.x,dy=prot.y-t.y,d=Math.hypot(dx,dy)||1;
  moveTo(e,t.x+dx/d*0.9,t.y+dy/d*0.9,e.spd,dt);
  if(dist(e,t)<1.3){
    if(G.t-t.lastEng>0.3)t.engStart=G.t;
    t.engFrame=G.frame; t.lastEng=G.t; t.engBy=e;
  }
}
// pursuit angle: run to where the ball carrier will be, not where he is
function intercept(d,h,spd){
  const rx=h.x-d.x,ry=h.y-d.y,vx=h.vx||0,vy=h.vy||0;
  const A=vx*vx+vy*vy-spd*spd,B=2*(rx*vx+ry*vy),C=rx*rx+ry*ry;
  let t=null;
  if(Math.abs(A)<1e-6){if(B<0)t=-C/B;}
  else{const D=B*B-4*A*C;if(D>=0){const s1=(-B-Math.sqrt(D))/(2*A),s2=(-B+Math.sqrt(D))/(2*A);t=[s1,s2].filter(v=>v>0).sort((a,b)=>a-b)[0]??null;}}
  if(t==null)t=Math.min(Math.hypot(rx,ry)/spd,1);
  t=Math.min(t,2.5);
  return{x:h.x+vx*t,y:clamp(h.y+vy*t,0,FW)};
}
function defAI(e,dt){
  if(e.down)return;
  if(G.t<0.12){e.vx=e.vy=0;return;}
  if(e.stun>0){moveTo(e,e.x+0.5,e.y,1,dt);return;}
  let engaged=false;
  if(e.engFrame===G.frame){
    if(G.t-e.engStart<e.shed)engaged=true;
    else{e.freeUntil=G.t+1.3;if(e.engBy)e.engBy.stun=0.35;}
  }
  const P=G.play,isRun=P.t!=='pass';
  const runRead=isRun&&(G.handoffT!==null?G.t>G.handoffT+(e.role==='DL'?0.1:0.35):(!P.delay&&G.t>0.8));
  let tx,ty,spd=e.spd;
  const b=G.ball;
  if(e.bite&&G.fakeE&&G.t<G.fakeUntil+0.2&&!b.air&&!(G.carrier&&dist(e,G.carrier)<4)){tx=G.fakeE.x+1;ty=G.fakeE.y;}
  else if(b.air&&G.t>=e.ballReact){
    const dl=Math.hypot(e.x-b.tx,e.y-b.ty);
    if(e.assign===G.passTarget||dl<9){tx=b.tx;ty=b.ty;}
    else if(e.assign){tx=e.assign.x+1;ty=e.assign.y;}
    else{tx=b.tx;ty=b.ty;spd*=0.7;}
  }else if(G.carrier||runRead||e.mode==='rush'||b.air&&!e.assign){
    const h=G.carrier||G.holder||G.qb;
    if(dist(e,h)<3)spd*=1.07;
    const ip=intercept(e,h,spd); tx=ip.x; ty=ip.y;
  }else if(e.mode==='cover'&&e.assign){
    const r=e.assign,k=1-Math.exp(-dt*e.react);
    e.tx+=(r.x+r.vx*0.3+1.0-e.tx)*k; e.ty+=(r.y+r.vy*0.3-e.ty)*k;
    tx=e.tx;ty=e.ty;
  }else{
    let near=null,nd=6;
    for(const o of G.ents)if(o.team==='off'&&o.elig){const dd=Math.hypot(o.x-e.zone.x,o.y-e.zone.y);if(dd<nd){nd=dd;near=o;}}
    tx=near?(e.zone.x+near.x)/2:e.zone.x; ty=near?(e.zone.y+near.y)/2:e.zone.y; spd*=0.9;
  }
  if(engaged)spd=isRun?0.2:0.7;
  moveTo(e,tx,ty,spd,dt);
  if(engaged&&isRun)e.x+=0.9*dt;
}
function carrierMove(e,dt){
  e.jukeCD-=dt; e.slowT-=dt;
  if(e.diveT>0){
    e.diveT-=dt; e.vx=e.spd*1.15; e.vy=0; e.x+=e.vx*dt;
    if(e.diveT<=0){if(e.x>=110)return endPlay('td',e.x);e.down=true;endPlay('tackle',e.x+0.3);}
    return;
  }
  const input=keys.up||keys.down||(STICK.on&&Math.hypot(STICK.jx,STICK.jy)>0.15)||(steerMode!=='stick'&&ptr.down&&!G.aiming);
  if(e.autoT&&!input){if(moveTo(e,e.autoT.x,e.autoT.y,e.spd*0.95,dt))e.autoT=null;return;}
  e.autoT=null;
  if(G.possT==null)G.possT=G.t;
  const spd=e.spd*(e.slowT>0?0.55:1)*Math.max(0.88,1-0.025*(G.t-G.possT));
  if(e.jukeT>0){e.jukeT-=dt;e.vy=e.jukeDir*spd*0.95;e.vx=spd*0.35;}
  else{
    if(STICK.on&&steerMode==='stick'){
      // joystick: left/right cuts across the field, pull back to slow down and let blocks set up
      e.vy=STICK.jx*spd*0.92;
      const slow=STICK.jy>0.3?Math.max(0.22,1-STICK.jy*0.85):1;
      e.vx=Math.sqrt(Math.max(0,spd*spd-e.vy*e.vy))*slow;
    }else{
      let v=0;
      if(keys.up)v=-1;else if(keys.down)v=1;
      else if(ptr.down&&steerMode!=='stick')v=steer3(e);
      e.vy=v*spd*0.8; e.vx=Math.sqrt(Math.max(0,spd*spd-e.vy*e.vy));
    }
  }
  e.x+=e.vx*dt; e.y+=e.vy*dt; e.anim+=dt*spd;
}
function doJuke(){
  const c=G.carrier; if(!c||G.phase!=='live'||c.jukeCD>0||c.diveT>0)return;
  let nd=null,dd=1e9; for(const d of G.ents)if(d.team==='def'&&!d.down){const x=dist(d,c);if(x<dd){dd=x;nd=d;}}
  c.jukeT=0.38; c.jukeCD=1.1; c.jukeDir=nd?(nd.y>c.y?-1:1):(Math.random()<0.5?-1:1);
  if(c.y<4)c.jukeDir=1; if(c.y>FW-4)c.jukeDir=-1;
  c.autoT=null; sfx('juke');
}
function doDive(){const c=G.carrier;if(!c||G.phase!=='live'||c.diveT>0)return;c.diveT=0.32;c.autoT=null;sfx('juke');}
function scramble(){
  if(!canThrow()&&!(G.phase==='live'&&G.play.t==='pass'&&G.holder===G.qb&&!G.ball.air))return;
  G.carrier=G.qb; G.qb.mode='carrier'; G.scrambled=true; G.aiming=false; updateControls();
}
function canThrow(){return G.phase==='live'&&G.play&&G.play.t==='pass'&&G.holder===G.qb&&!G.carrier&&!G.ball.air&&G.t>0.25;}
// where a receiver will be after T seconds, following the rest of his route
function routeExit(e){
  const R=e.route; if(!R||!R.length)return null;
  const a=R.length>1?R[R.length-2]:e.r0, b=R[R.length-1];
  const dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy)||1;
  return dx/L<0.5?null:[dx/L,dy/L];
}
function projectRecv(r,T){
  let x=r.x,y=r.y,left=r.spd*T,i=r.ri;const pts=(r.mode==='route'&&r.route)?r.route:[];
  while(left>0&&i<pts.length){const w=pts[i],d=Math.hypot(w.x-x,w.y-y);if(d>=left){x+=(w.x-x)/d*left;y+=(w.y-y)/d*left;left=0;break;}x=w.x;y=w.y;left-=d;i++;}
  if(left>0&&r.route&&i>=r.route.length){const d=routeExit(r);const rem=Math.max(0,1.5-(r.exitT!=null?G.t-r.exitT:0)),go=Math.min(left,r.spd*rem)*0.92;if(d){x=clamp(x+d[0]*go,0,118);y=clamp(y+d[1]*go,1.2,FW-1.2);}}
  return{x,y};
}
const BALLSPD=28;
const flightT=(q,p)=>Math.max(0.28,Math.hypot(p.x-q.x,p.y-q.y)/BALLSPD);
// Slingshot aim: the line on screen is the drag mirrored and scaled, so the ball goes where you see it point.
function aimInfo(){
  return aimInfo3();
  const q=G.qb,K=AIMK;
  const tx=wx(q.x)+(ptr.sx-ptr.x)*K, ty=wy(q.y)+(ptr.sy-ptr.y)*K;
  const raw={x:(tx+camPx)/PXX,y:clamp((ty-fieldTop)/PXY,-3,FW+3)};
  let best=null,bd=8,bp=null;
  for(const r of G.routeRecs){
    let p=projectRecv(r,flightT(q,raw)); p=projectRecv(r,flightT(q,p));
    const d=Math.hypot(p.x-raw.x,(p.y-raw.y)*0.8)-(r===G.aimLock?2.5:0);
    if(d<bd){bd=d;best=r;bp=p;}
  }
  if(!best)return{x:raw.x,y:raw.y,r:null,open:null};
  G.aimLock=best;
  const land={x:bp.x+0.4,y:bp.y};
  const T=flightT(q,land), tR=Math.max(T,Math.hypot(best.x-land.x,best.y-land.y)/best.spd);
  let m=Infinity;for(const d of G.ents)if(d.team==='def'&&!d.down)m=Math.min(m,0.3+Math.hypot(d.x-land.x,d.y-land.y)/d.spd-tR);
  return{x:land.x,y:land.y,r:best,open:m>0.25?'OPEN':m>-0.15?'TIGHT':'COVERED'};
}
function aimTarget(){return aimInfo();}
function throwTo(tx,ty,rcv){
  const q=G.qb; let dx=tx-q.x,dy=ty-q.y,d=Math.hypot(dx,dy);
  if(d<2)return;
  if(d>62){tx=q.x+dx/d*62;ty=q.y+dy/d*62;d=62;}
  const T=Math.max(0.28,d/BALLSPD);
  G.ball={air:true,sx:q.x+0.3,sy:q.y,tx,ty,T,t:0,x:q.x,y:q.y,z:1,h:0.8+d*0.09};
  G.holder=null; G.pTh=true;
  let best=null,bd=6;
  for(const o of G.ents)if(o.team==='off'&&o.elig){const reach=Math.hypot(o.x-tx,o.y-ty)-o.spd*T;if(reach<bd){bd=reach;best=o;}}
  for(const d of G.ents)if(d.team==='def')d.ballReact=G.t+rand(0.3,0.6);
  if(rcv)best=rcv;
  G.ball.arrive=new Map();
  G.throwT=G.t; G.passTarget=best; G.aiming=false; sfx('throw'); updateControls();
}
function leadThrow(r){
  const q=G.qb; let p=projectRecv(r,0.4);
  for(let k=0;k<4;k++)p=projectRecv(r,flightT(q,p));
  if(G.qbStickT!=null&&G.t-G.qbStickT<0.2){const e=0.6+Math.hypot(p.x-q.x,p.y-q.y)*0.03;p={x:p.x+rand(-e,e),y:p.y+rand(-e,e)};}
  throwTo(p.x,p.y,r);
}
function updateBall(dt){
  const b=G.ball;
  if(b.air){b.t+=dt;if(b.arrive)for(const e of G.ents)if(!e.down&&!b.arrive.has(e)&&Math.hypot(e.x-b.tx,e.y-b.ty)<0.9)b.arrive.set(e,b.t);const p=Math.min(1,b.t/b.T);b.x=b.sx+(b.tx-b.sx)*p;b.y=b.sy+(b.ty-b.sy)*p;b.z=4*b.h*p*(1-p)+(1-p);if(p>=1)resolveCatch();return;}
  const h=G.holder; if(h){b.x=h.x;b.y=h.y;b.z=0.9;}
}
function resolveCatch(){
  const b=G.ball; b.air=false; const L={x:b.tx,y:b.ty};
  if(L.y<0||L.y>FW||L.x>120)return endPlay('inc',L.x);
  const arr=b.arrive||new Map();
  let r=G.passTarget; if(r&&dist(r,L)>1.8)r=null;
  if(!r){let rd=1.4;for(const o of G.ents)if(o.team==='off'&&o.elig){const d=dist(o,L);if(d<rd){rd=d;r=o;}}}
  const tR=r?(arr.has(r)?arr.get(r):b.T):Infinity;
  let df=null,tD=Infinity;
  for(const [e,t] of arr)if(e.team==='def'&&!e.down&&e.stun<=0&&t<tD){tD=t;df=e;}
  let pInt=0,pCatch=0;
  if(!r){pInt=df?0.35:0;}
  else if(!df){pCatch=0.96;}
  else{const lead=tR-tD; // > 0: the defender got there first
    if(lead>0.4){pInt=0.18;pCatch=0.4;}
    else if(lead>-0.1){pInt=0.05;pCatch=0.72;}
    else{pInt=0.03;pCatch=0.82;}}
  if(df&&Math.random()<pInt){G.holder=df;return endPlay('int',df.x);}
  if(r&&Math.random()<pCatch){
    G.holder=r;G.carrier=r;G.pCatch=true;r.mode='carrier';r.autoT=null;r.slowT=0.35;G.possT=G.t;G.catchRing={x:L.x,y:L.y,t:1.2};floatText('Caught!',r,'#ffffff');sfx('catch');burst(r.x,r.y,8,['#ffffff','#ffd23a'],2);
    if(r.x>=110)return endPlay('td',r.x);
    updateControls();return;
  }
  G.catchRing={x:L.x,y:L.y,t:1};
  if(r&&df)floatText('BROKEN UP',r,'#ff9a9a');
  endPlay('inc',L.x);
}
function contact(){
  const h=G.holder; if(!h||G.ball.air)return;
  if(h===G.carrier&&h.x>=110)return endPlay('td',h.x);
  if(h.y<0.2||h.y>FW-0.2)return endPlay('oob',h.x);
  for(const d of G.ents){
    if(d.team!=='def'||d.stun>0||d.down)continue;
    const dd=dist(d,h); if(dd>0.7)continue;
    if(d.engFrame===G.frame&&G.t-d.engStart<d.shed&&dd>0.5)continue;
    if(h===G.qb&&!G.carrier&&G.play.t==='pass'){d.down=true;return endPlay('sack',h.x);}
    if(h.jukeT>0){d.stun=0.8;floatText('JUKED',h,'#ffe14d');continue;}
    const brk=(h.role==='QB'?0.1:['FB','HB','RB','W1','W2','WB'].includes(h.role)?0.2:0.14)+(G.home.off-G.away.def)*0.005;
    if(Math.random()<brk){d.stun=0.7;h.slowT=0.3;sfx('hit',0.5);floatText('BROKE IT',h,'#ffe14d');continue;}
    d.down=true; return endPlay('tackle',h.x+0.4);
  }
}
function endPlay(type,x){
  if(G.phase!=='live')return;
  G.phase='dead'; G.deadT=type==='td'?1.6:G.hurry?0.8:1.3; G.res={type,x}; G.aiming=false;
  const h=G.holder;
  if(h&&(type==='tackle'||type==='sack')){h.down=true;G.shake=0.18;sfx('hit',1);burst(h.x,h.y,18,['#d9c9a3','#5aa845','#ffffff','#3c8a2e']);}
  if(type==='td'){confetti();G.flashT=0.35;if(h)burst(h.x,h.y,24,['#ffd23a','#ffffff',light(G.home.c2)],5);}
  if(type==='int'&&h)burst(h.x,h.y,14,['#ff6b6b','#ffffff']);
  if(type!=='td')setTimeout(()=>sfx('whistle'),200);
  for(const e of G.ents){e.vx=e.vy=0;}
  updateControls();
  G.floats.length=0;
  if(type==='inc')floatText('INCOMPLETE',{x:G.ball.x,y:G.ball.y},'#ffffff');
  else if(type==='int')floatText('PICKED OFF',h,'#ff6b6b');
  else if(type==='sack')floatText('SACKED',h,'#ff6b6b');
  else if(type!=='td'){const g=Math.round(x-G.losAtSnap);floatText((g>0?'+':'')+g+' YDS',h,g>0?'#7CFF7C':'#ff6b6b');}
}

/* ================= RESULTS ================= */
function resolvePlay(){
  if(G.practice)return practiceResolve();
  const r=G.res; qbStatPlay(r);
  G.pending=0; let warned=false;
  const inb=r.type==='tackle'||r.type==='sack';
  if(!G.twoPt)warned=burn(clamp(Math.round(G.t),3,10));
  updateHUD();
  if(G.twoPt){
    G.twoPt=false;
    if(r.type==='td'){addScore(0,2);flash('TWO-POINT GOOD');bandMoment();}else flash('NO GOOD');
    return later(1.8,kickoffToOpp);
  }
  if(r.type==='td'){
    addScore(0,6); flash('TOUCHDOWN!'); bandMoment(null,7);
    if(G.ot)return later(2.6,finalScreen);
    return later(2.6,patModal);
  }
  if(r.type==='int'){
    flash('INTERCEPTED','#ff6b6b'); sfx('groan');
    let theirs=r.x>=110?20:clamp(100-Math.round(r.x-10)+randInt(0,18),1,100);
    if(theirs>=100){later(1.6,()=>{addScore(1,7);flash('PICK SIX','#ff6b6b');if(G.ot)return later(1.8,finalScreen);later(1.8,()=>ourDrive(kickReturn()));});return;}
    return later(1.8,()=>oppDrive(theirs));
  }
  const holderY=G.holder?G.holder.y:G.ballY;
  let newOn=r.type==='inc'?G.ballOn:Math.round(r.x-10);
  if(newOn<=0){addScore(1,2);flash('SAFETY','#ff6b6b');if(G.ot)return later(1.8,finalScreen);return later(1.8,()=>oppDrive(randInt(30,45)));}
  newOn=Math.min(newOn,99);
  const gained=newOn-G.ballOn;
  if(r.type!=='inc')G.ballY=clamp(holderY,HASH_T,HASH_B);
  G.ballOn=newOn;
  if(newOn>=G.fdLine){
    G.down=1;G.toGo=Math.min(10,100-newOn);
    flash('FIRST DOWN','#ffe14d');
    if(gained>=20){bandMoment();G.cheerT=2.5;sfx('cheer');}
  }else{
    G.down++;G.toGo=G.fdLine-newOn;
    if(G.down>4){flash('TURNOVER ON DOWNS','#ff6b6b');sfx('groan');return later(1.8,()=>oppDrive(100-newOn));}
  }
  // clock keeps running after an in-bounds play. Late in a half it stops when the runner gets out of bounds, and briefly on a first down.
  if(inb&&!warned&&G.clock>0){
    const oob=holderY<1.6||holderY>FW-1.6, fd=G.down===1;
    let p=G.hurry?rand(8,14):rand(22,32);
    if(lateHalf()){if(oob)p=0;else if(fd)p=rand(4,7);}
    G.pending=Math.round(p);
    if(lateHalf()&&oob)later(0.4,()=>flash('OUT OF BOUNDS','#ffe14d'));
  }
  updateHUD();
  later(0.9,nextSnap);
}
function nextSnap(){
  if(G.clock<=0&&!periodRollover())return;
  if(G.down===4)return fourthDown();
  presnap();
}
function addScore(side,pts){G.score[side]+=pts;updateHUD();if(side===0){G.cheerT=4;sfx('cheer');}else sfx('groan');}
function patModal(){
  G.phase='modal';
  modal('EXTRA POINT','<p>Kick it, or line up and go for two from the 3.</p>',[
    {l:'KICK PAT',fn:()=>kickMeter(20,ok=>{if(ok){addScore(0,1);flash('PAT GOOD');}else flash('NO GOOD');later(1.4,kickoffToOpp);},true)},
    {l:'GO FOR 2',alt:true,fn:()=>{closeModal();G.twoPt=true;G.ballOn=97;G.ballY=MIDY;G.down=1;G.toGo=3;presnap();}},
  ]);
}
function fourthDown(){
  G.play=callPlay(); G.flip=Math.random()<0.5?1:-1; buildFormation(); G.phase='modal';
  G.ball={air:false,x:losX(),y:G.ballY,z:0}; updateHUD();
  const fg=100-G.ballOn+17;
  const sit=(lateHalf()||(G.quarter===4&&G.clock<=300))?`<p>${fmtClock(G.clock)} left${G.pending>0?', clock running':''}. ${G.score[0]===G.score[1]?'Tied':G.score[0]>G.score[1]?`Up ${G.score[0]-G.score[1]}`:`Down ${G.score[1]-G.score[0]}`}. ${G.to?G.to[0]:0} timeouts.</p>`:'';
  modal(`4TH & ${toGoTxt().toUpperCase()}`,`<p>Ball on ${ballOnTxt()}. ${fg<=60?`A field goal would be ${fg} yards.`:'Too far for a field goal.'}</p>${sit}`,[
    {l:'GO FOR IT',fn:()=>{closeModal();presnap(true);}},
    {l:'PUNT',alt:true,fn:punt},
    {l:`FIELD GOAL`,alt:true,dis:fg>60,fn:()=>{closeModal();fgAttempt();}},
    ...((G.pending>0&&G.to&&G.to[0]>0)?[{l:`TIMEOUT (${G.to[0]})`,alt:true,fn:()=>{G.to[0]--;G.pending=0;sfx('whistle');flash(`TIMEOUT ${G.home.id}`,'#ffe14d');updateHUD();fourthDown();}}]:[]),
  ]);
}
function punt(){
  closeModal(); if(!chargePending())return; sfx('kick');
  const net=randInt(33,47), land=G.ballOn+net, theirs=land>=100?20:Math.max(1,100-land);
  flash(land>=100?'PUNT: TOUCHBACK':`PUNT: ${net} YDS`);
  G.clock=Math.max(0,G.clock-randInt(8,12)); updateHUD();
  later(1.6,()=>oppDrive(theirs));
}
/* ================= KICK ANIMATION =================
   After the kick meter: the ball flies at the uprights, through (GOOD) or wide / short / off the upright (NO GOOD). Tap to skip. */
function kickAnim(o,done){
  const ov=document.createElement('canvas');ov.id='kickAnim';
  ov.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:60;image-rendering:pixelated;touch-action:none';
  document.body.appendChild(ov);
  const dpr=Math.min(2,window.devicePixelRatio||1),SBX=(typeof screenBox==='function')?screenBox():{sw:innerWidth,sh:innerHeight};
  const W=ov.width=Math.round(SBX.sw*dpr),HF=ov.height=Math.round(SBX.sh*dpr),g=ov.getContext('2d');
  // keep the whole scene below the notch / Dynamic Island and above the home bar
  const sf=G.safeCss||{t:0,b:0},TOP=Math.round((sf.t||0)*dpr),BOT=Math.round((sf.b||0)*dpr),H=HF-TOP-BOT;
  const U=Math.min(W,H)/100, cx=W/2, T=G.home, A=G.away;
  // how it misses: wide left/right by which side of the gold the marker stopped, off the upright when just outside, short on long kicks
  const off=o.pos-0.5, edge=Math.abs(off)-o.w/2;
  // the miss follows the marker: just outside the gold hits the upright, a long kick stopped near the gold falls short, anything else goes wide
  let kind=o.ok?'good':(edge<0.05?'doink':(o.dist>=45&&edge<0.2?'short':'wide'));
  const side=off<0?-1:1;
  const horizon=H*0.5, baseY=horizon, barY=horizon-H*0.11, postW=Math.min(W*0.3,H*0.36), upH=H*0.22;
  const lx=cx-postW/2, rx=cx+postW/2;
  const sx=cx, sy=H*0.86; const trail=[];
  let tx=cx+(o.ok?(off*postW*0.7):0), ty=barY-upH*0.45;
  if(kind==='wide')tx=cx+side*(postW/2+postW*(0.18+Math.min(0.5,edge*2.5)));
  if(kind==='doink'){tx=side<0?lx:rx;ty=barY-upH*0.35;}
  if(kind==='short'){ty=barY+H*0.05;tx=cx+off*postW*0.6;}
  const dur=1500,PRE=0.55,t0=performance.now()+PRE*1000;let fin=false,txt='',txtT=0,shakeT=0;
  const label=kind==='good'?(o.pat?'EXTRA POINT IS GOOD':'IT IS GOOD!'):kind==='wide'?(side<0?'NO GOOD: WIDE LEFT':'NO GOOD: WIDE RIGHT'):kind==='doink'?'NO GOOD: OFF THE UPRIGHT':'NO GOOD: SHORT';
  const end=()=>{if(fin)return;fin=true;ov.remove();done();};
  ov.addEventListener('pointerdown',e=>{e.preventDefault();end();});
  const px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
  const pxo=(x,y,w,h,c)=>{const o=Math.max(2,U*0.45);px(x-o,y-o,w+2*o,h+2*o,'#111');px(x,y,w,h,c);};
  function scene(){
    g.fillStyle='#2c6a25';g.fillRect(0,horizon,W,H-horizon);
    const sky=g.createLinearGradient(0,0,0,horizon);sky.addColorStop(0,'#05070f');sky.addColorStop(1,'#16203a');g.fillStyle=sky;g.fillRect(0,0,W,horizon);
    // crowd band in both teams' colors
    const cb=U*1.6;for(let y=H*0.14;y<horizon-U*1.2;y+=cb)for(let x=0;x<W;x+=cb){const r=(Math.sin(x*12.9898+y*78.233)*43758.5)%1;const c=r<0.25?T.c1:r<0.45?T.c2:r<0.6?A.c1:r<0.7?A.c2:'#2a2f3a';px(x,y,cb-1,cb-1,c);}
    px(0,horizon-U*1.2,W,U*1.2,'#0d0d0d');
    // lights
    for(const lx2 of [W*0.12,W*0.88]){g.fillStyle='rgba(255,250,210,.9)';g.fillRect(lx2-U*3,H*0.06,U*6,U*1.5);const gl=g.createRadialGradient(lx2,H*0.07,0,lx2,H*0.07,U*14);gl.addColorStop(0,'rgba(255,250,210,.35)');gl.addColorStop(1,'rgba(255,250,210,0)');g.fillStyle=gl;g.fillRect(lx2-U*14,0,U*28,U*28);}
    // field in perspective
    const fw0=Math.max(W*0.22,postW*1.3);g.fillStyle='#3f8a33';g.beginPath();g.moveTo(cx-fw0,horizon);g.lineTo(cx+fw0,horizon);g.lineTo(cx+fw0*4,H);g.lineTo(cx-fw0*4,H);g.closePath();g.fill();
    g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=Math.max(1,U*0.25);
    for(let i=1;i<7;i++){const f=Math.pow(i/7,1.8),y=horizon+(H-horizon)*f,hw=fw0*(1+3*f);g.beginPath();g.moveTo(cx-hw,y);g.lineTo(cx+hw,y);g.stroke();}
    // end zone paint and goal line
    const ez=(H-horizon)*0.06;g.fillStyle=T.c1;g.globalAlpha=0.75;g.beginPath();g.moveTo(cx-fw0,horizon);g.lineTo(cx+fw0,horizon);g.lineTo(cx+fw0*(1+3*ez/(H-horizon)),horizon+ez);g.lineTo(cx-fw0*(1+3*ez/(H-horizon)),horizon+ez);g.closePath();g.fill();g.globalAlpha=1;
  }
  function posts(front){
    const pw=Math.max(3,U*1.1);
    if(!front){pxo(cx-pw/2,barY,pw,baseY-barY,'#e8b923');px(cx-U*2,baseY-U,U*4,U,'#9a7a12');pxo(lx,barY-pw/2,postW,pw,'#f5cc1b');}
    else{pxo(lx-pw/2,barY-upH,pw,upH,'#f5cc1b');pxo(rx-pw/2,barY-upH,pw,upH,'#f5cc1b');px(lx-pw/2,barY-upH-U*1.5,pw,U*1.5,'#ff4d2e');px(rx-pw/2,barY-upH-U*1.5,pw,U*1.5,'#ff4d2e');}
  }
  const KART={
   stand:["....HHHH....","...HHMMHH...","...HHHHHH...","...HHHHHH...","....SSSS....","..JJJJJJJJ..",".AJJNNNNJJA.",".AJJNNNNJJA.",".FJJJJJJJJF.","..JJJJJJJJ..","...PPPPPP...","...PP..PP...","...PP..PP...","...WW..WW...","..KKK..KKK.."],
   run:["....HHHH....","...HHMMHH...","...HHHHHH...","...HHHHHH...","....SSSS....","..JJJJJJJJA.",".AJJNNNNJJA.",".AJJNNNNJJF.",".FJJJJJJJJ..","..JJJJJJJJ..","...PPPPPP...","...PP..PP...","..PP...PP...","..WW...WW...",".KKK....KK.."],
   plant:[".....HHHH....","....HHMMHH...","....HHHHHH...","....HHHHHH...",".....SSSS....","...JJJJJJJJ..",".AAJJNNNNJJAA",".F.JJNNNNJJ.F","...JJJJJJJJ..","...JJJJJJJJ..","....PPPPPP...","....PP..PP...","...PP....PP..","...WW.....WW.","..KKK.....KK."],
   kick:[".....HHHH.....","....HHMMHH....","....HHHHHH....","....HHHHHH....",".....SSSS.....","...JJJJJJJJ...","AAAJJNNNNJJAAA","F..JJNNNNJJ..F","...JJJJJJJJ...","...JJJJJJJJ...","....PPPPPPPP..","....PP...PPPP.","....PP....WWK.","....WW........","...KKK........"],
   follow:[".....HHHH......","....HHMMHH...KK","....HHHHHH..WW.","....HHHHHH.PP..",".....SSSS.PPP..","AAAJJJJJJJJP...","F..JJNNNNJJ....","...JJNNNNJJ....","...JJJJJJJJ....","...JJJJJJJJ....","....PPPPPP.....","....PP.........","....PP.........","....WW.........","...KKK........."],
   hold:["......HHHH....",".....HHMMHH...",".....HHHHHH...",".....HHHHHH...","......SSSS....","....JJJJJJJJ..","...JJJNNNNJJA.","..AJJJNNNNJJA.",".FAJJJJJJJJJF.","F...JJJJJJJJ..","....PPPPPPPPP.","....PP....PPPP","...WWPP...KKKK","...KKKK.......",""]};
  const KCOL=(()=>{const C=palPlayer(T,'home',1,0);return{H:C.helmet,M:C.stripe,S:C.skin,J:C.jersey,N:C.stripe,A:C.sleeve,F:C.skin,P:C.pants,W:C.socks,K:C.shoe};})();
  const artCache={};
  function art(name){if(artCache[name])return artCache[name];const R=KART[name].filter(r=>r.length),w=Math.max(...R.map(r=>r.length)),h=R.length,c=document.createElement('canvas');c.width=w+2;c.height=h+2;const gg=c.getContext('2d');
    const on=(x,y)=>y>=0&&y<h&&x>=0&&x<w&&R[y][x]&&R[y][x]!=='.';gg.fillStyle='#111';
    for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++)if(!on(x,y)&&(on(x+1,y)||on(x-1,y)||on(x,y+1)||on(x,y-1)))gg.fillRect(x+1,y+1,1,1);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const ch=R[y][x];if(ch&&ch!=='.'){gg.fillStyle=KCOL[ch]||'#f0f';gg.fillRect(x+1,y+1,1,1);}}
    return artCache[name]=c;}
  function drawArt(name,x,footY,sc){const c=art(name);g.imageSmoothingEnabled=false;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x,footY,c.width*sc*0.45,sc*1.3,0,0,Math.PI*2);g.fill();g.drawImage(c,Math.round(x-c.width*sc/2),Math.round(footY-c.height*sc),Math.round(c.width*sc),Math.round(c.height*sc));}
  function kicker(tk){
    // tk: seconds since the snap. Holder catches and spots the ball; kicker steps in, plants, swings, follows through.
    const sc=Math.max(3,U*1.15),ballX=cx,ballY=sy;
    drawArt('hold',ballX+sc*10,ballY+sc*1.5,sc*0.95);
    const step=clamp(tk/PRE,0,1),kx=ballX-sc*16+step*sc*9,ky=sy+sc*8-step*sc*5;
    const pose=tk<PRE*0.45?(Math.floor(tk*8)%2?'run':'stand'):tk<PRE*0.85?'plant':tk<PRE+0.12?'kick':'follow';
    drawArt(pose,kx,ky,sc);
  }
  function ball(x,y,sc,rot){
    const r=Math.max(U*1.7,U*4.2*sc);g.save();g.translate(x,y);g.rotate(rot);g.fillStyle='#7a3e12';g.beginPath();g.ellipse(0,0,r,r*0.62,0,0,Math.PI*2);g.fill();
    g.fillStyle='#fff';g.fillRect(-r*0.35,-Math.max(1,r*0.06),r*0.7,Math.max(1,r*0.12));g.strokeStyle='#2a1406';g.lineWidth=Math.max(1,r*0.1);g.stroke();g.restore();
  }
  (function frame(now){
    if(fin)return;
    const t=clamp((now-t0)/dur,0,1),tk=(now-t0)/1000+PRE;
    g.setTransform(1,0,0,1,0,0);g.fillStyle='#05070f';g.fillRect(0,0,W,TOP+1);g.fillStyle='#2c6a25';g.fillRect(0,HF-BOT-1,W,BOT+1);g.setTransform(1,0,0,1,0,TOP);
    scene();posts(false);
    let bx,by,sc,shy;
    if(kind==='doink'&&t>0.82){
      const u=(t-0.82)/0.18;bx=tx+(side<0?-1:1)*u*postW*0.25;by=ty+u*u*H*0.25-u*H*0.05;sc=0.32;
    }else if(kind==='short'){
      const u=t;bx=sx+(tx-sx)*u;by=sy+(ty-sy)*u-Math.sin(Math.PI*u)*H*0.38;sc=1-0.68*u;
    }else{
      const u=kind==='doink'?t/0.82:t;bx=sx+(tx-sx)*u;by=sy+(ty-sy)*u-Math.sin(Math.PI*Math.min(1,u)*0.92)*H*0.2;sc=1-0.7*Math.min(1,u);
    }
    // a wobble on the way up, the way a real kick drifts
    const wob=Math.sin(t*Math.PI*3)*U*2.2*Math.sin(Math.PI*Math.min(1,t)),wobDir=kind==='wide'?side:0;
    bx+=wob*(0.5+wobDir*0.5);
    // the upright hit shakes the posts for a moment
    if(kind==='doink'&&t>0.82&&!shakeT)shakeT=now;
    const shk=shakeT&&now-shakeT<260?Math.sin((now-shakeT)*0.18)*U*0.9*(1-(now-shakeT)/260):0;
    bx+=shk;by+=shk*0.4;
    // shadow on the field
    shy=sy+(baseY-sy)*Math.min(1,t);g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(bx,shy,U*2*sc,U*0.6*sc,0,0,Math.PI*2);g.fill();
    trail.push([bx,by]);if(trail.length>16)trail.shift();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=Math.max(1,U*0.6*sc);g.beginPath();trail.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();
    const behind=t>0.86&&kind!=='short';
    if(behind)ball(bx,by,sc,t*18);
    posts(true);
    if(!behind)ball(bx,by,sc,t*18);
    kicker(tk);
    if(t>=1||(kind==='doink'&&t>0.82)){
      if(!txtT){txtT=now;sfx(kind==='good'?'cheer':'groan');}
      const a=Math.min(1,(now-txtT)/200);g.globalAlpha=a;
      let fs=Math.round(U*5.5);g.font=`${fs}px "Press Start 2P", monospace`;while(fs>8&&g.measureText(label).width+fs*2>W*0.9){fs--;g.font=`${fs}px "Press Start 2P", monospace`;}g.textAlign='center';g.textBaseline='middle';
      const tw=g.measureText(label).width;g.fillStyle='rgba(0,0,0,.82)';g.fillRect(cx-tw/2-fs,H*0.08-fs,tw+fs*2,fs*2);g.strokeStyle=kind==='good'?'#ffe14d':'#ff6b6b';g.lineWidth=Math.max(2,U*0.4);g.strokeRect(cx-tw/2-fs,H*0.08-fs,tw+fs*2,fs*2);g.fillStyle=kind==='good'?'#ffe14d':'#ff6b6b';g.fillText(label,cx,H*0.08);
      g.globalAlpha=1;
      if(now-txtT>1000)return end();
    }
    requestAnimationFrame(frame);
  })(t0);
}
function kickMeter(distYd,cb,pat){
  G.phase='modal';
  const w=clamp(0.42-(distYd-20)*0.0085,0.07,0.42), speed=0.7+distYd*0.018;
  const b=$('mbox'); $('modal').className='show';
  b.innerHTML=`<h2>${distYd}-YARD KICK</h2><p>Tap KICK when the marker is inside the gold.</p><div class="meter"><div class="zone" style="left:${(0.5-w/2)*100}%;width:${w*100}%"></div><div class="mark" id="mark"></div></div><div class="result" id="kres">&nbsp;</div><div class="mbtns"><button class="pbtn" id="kickGo">KICK</button></div>`;
  const t0=performance.now(); let done=false,pos=0;
  const mark=$('mark');
  const go=()=>{if(done)return;done=true;G.kicking=null;sfx('kick');const ok=Math.abs(pos-0.5)<=w/2;$('kickGo').disabled=true;setTimeout(()=>{closeModal();G.phase='modal';kickAnim({ok,pos,w,dist:distYd,pat:!!pat},()=>cb(ok));},120);};
  G.kicking=go;
  (function anim(now){if(done)return;const ph=Math.max(0,(now-t0)/1000*speed)%2;pos=ph<1?ph:2-ph;mark.style.left=(pos*100)+'%';requestAnimationFrame(anim);})(t0);
  $('kickGo').addEventListener('pointerdown',e=>{e.preventDefault();go();}); $('kickGo').onclick=go; $('kickGo').focus({preventScroll:true});
}
function kickoffToOpp(){oppDrive(Math.random()<0.5?25:randInt(18,38));}

/* ================= OPPONENT DRIVES ================= */
function oppDrive(start){
  closeModal();
  if(G.clock<=0&&!periodRollover())return;
  G.phase='modal'; G.poss='away'; G.holder=null; G.carrier=null; G.ents=[]; G.ball.x=-100;
  $('presnap').classList.add('hide'); updateControls(); updateHUD();
  showOppDrive(simDrive(start));
}
function simDrive(start){
  const A=G.away,H=G.home,edge=(A.off-H.def)*0.012;
  const pTD=clamp(0.28+edge+(start-25)*0.005,0.1,0.6),pFG=0.17,pTO=0.12,pDN=0.04;
  const roll=Math.random();
  let res=roll<pTD?'TD':roll<pTD+pFG?'FG':roll<pTD+pFG+pTO?(Math.random()<0.6?'INT':'FUM'):roll<pTD+pFG+pTO+pDN?'DOWNS':'PUNT';
  let target=res==='TD'?100:res==='FG'?randInt(58,80):res==='PUNT'?Math.min(start+randInt(0,14),72):Math.min(start+randInt(4,40),95);
  if(target<start)target=start;
  const plays=[]; let pos=start,n=0;
  while(pos<target&&n<14){let g=Math.random()<0.13?randInt(17,42):randInt(1,12);g=Math.min(g,target-pos);pos+=g;n++;plays.push({g,pos});}
  if(res==='PUNT'||res==='DOWNS')plays.push({g:0,pos,inc:true});
  const lines=[]; let halfOver=false; pos=start;
  const spot=p=>p<50?`${A.id} ${p}`:p===50?'midfield':`${H.id} ${100-p}`;
  const spend=sec=>{
    const q=G.quarter; G.tmw=G.tmw||{};
    if((q===2||q===4)&&!G.tmw[q]&&G.clock>120&&G.clock-sec<=120){G.clock=120;G.tmw[q]=true;lines.push({txt:'Two-minute warning',q:1});return true;}
    if(G.clock>sec){G.clock-=sec;return true;}
    if(G.quarter===1||G.quarter===3){const left=sec-G.clock;G.quarter++;G.clock=QLEN-left;lines.push({txt:`End of the ${ordQ(G.quarter-1).toLowerCase()} quarter`,q:1});return true;}
    G.clock=0;return false;
  };
  for(const p of plays){
    let sec=p.inc?6:randInt(25,38);
    if(lateHalf()&&!p.inc&&G.quarter!==5){
      const theyLead=G.score[1]-G.score[0];
      if(G.quarter===4&&theyLead>=0){sec=randInt(36,42);if(G.to[0]>0){G.to[0]--;sec=6;lines.push({txt:`${H.id} calls timeout to save the clock (${G.to[0]} left)`,q:1});}}
      else if(G.to[1]>0&&Math.random()<0.45){G.to[1]--;sec=6;lines.push({txt:`${A.id} calls timeout (${G.to[1]} left)`,q:1});}
      else sec=randInt(8,16);
    }
    if(!spend(sec)){halfOver=true;break;}
    let t;
    if(p.inc)t=pick(['Pass falls incomplete','Stuffed at the line','Defense swarms. No gain']);
    else if(p.g>=17)t=pick([`Deep shot completed for ${p.g}`,`Breaks loose for ${p.g}`,`Big play! ${p.g} yards`]);
    else t=pick([`Run for ${p.g}`,`QB hits the slot for ${p.g}`,`Screen pass, ${p.g} yards`,`Pounds it ahead for ${p.g}`,`Quick out for ${p.g}`]);
    if(p.pos>=100)t+=' and into the end zone'; else if(!p.inc)t+=`, to the ${spot(p.pos)}`;
    lines.push({txt:t,pos:p.pos}); pos=p.pos;
  }
  let points=0,ourStart=25,result;
  if(halfOver){
    if((res==='TD'||res==='FG')&&pos>=62&&Math.random()<0.75){points=3;result=`Clock runs down. ${A.name} kicks a ${100-pos+17}-yard field goal.`;}
    else result='Clock runs out on the drive.';
  }else if(res==='TD'){const pat=Math.random()<0.95;points=6+(pat?1:0);result=`TOUCHDOWN ${A.name.toUpperCase()}${pat?'':'. Extra point missed'}`;ourStart=kickReturn();}
  else if(res==='FG'){const d=100-pos+17;if(Math.random()<0.85){points=3;result=`${d}-yard field goal is good`;ourStart=kickReturn();}else{result=`${d}-yard field goal is NO GOOD`;ourStart=clamp(100-pos+7,20,80);}}
  else if(res==='PUNT'){const land=pos+randInt(34,46);ourStart=land>=100?20:100-land;result=`${A.name} punts. Your ball at ${ourStart<50?G.home.id+' '+ourStart:G.away.id+' '+(100-ourStart)}`;}
  else if(res==='INT'){ourStart=clamp(100-pos,1,99);result=`INTERCEPTED by the ${H.mascot}!`;}
  else if(res==='FUM'){ourStart=clamp(100-pos,1,99);result=`FUMBLE! ${H.mascot} recover!`;}
  else{ourStart=clamp(100-pos,1,99);result='Stopped on 4th down!';}
  return{lines,result,points,ourStart,halfOver,start,good:points===0};
}
function showOppDrive(sim){
  const A=G.away,H=G.home;
  $('modal').className='show';
  const b=$('mbox');
  b.innerHTML=`<h2>${A.name.toUpperCase()} ON OFFENSE</h2>
   <div class="drivebar"><div class="ez" style="left:0;background:${H.c1}"></div><div class="ez" style="right:0;background:${A.c1}"></div><div class="dbball" id="dbball"></div></div>
   <div class="dlog" id="dlog"></div><div class="result" id="dres">&nbsp;</div>
   <div class="mbtns" id="dbtns"><button class="pbtn alt" id="skipD">SKIP</button></div>`;
  const setBall=p=>{$('dbball').style.left=(8+(100-p)*0.84)+'%';};
  setBall(sim.start);
  let i=0,timer=null,done=false;
  const add=L=>{const lg=$('dlog');if(!lg){if(L.pos!=null&&$('dbball'))setBall(Math.min(L.pos,100));return;}const d=document.createElement('div');d.textContent=L.txt;if(L.q)d.className='q';lg.appendChild(d);lg.scrollTop=1e6;if(L.pos!=null&&$('dbball'))setBall(Math.min(L.pos,100));};
  const finish=()=>{
    if(done)return;done=true;clearTimeout(timer);
    while(i<sim.lines.length)add(sim.lines[i++]);
    if(!$('dres')){const b2=$('mbox');$('modal').className='show';b2.innerHTML=`<h2>${A.name.toUpperCase()} ON OFFENSE</h2><div class="dlog" id="dlog"></div><div class="result" id="dres">&nbsp;</div><div class="mbtns" id="dbtns"></div>`;}
    $('dres').textContent=sim.result;
    if(sim.points>0){G.score[1]+=sim.points;sfx('groan');}else{G.cheerT=3;sfx('cheer');}
    updateHUD();
    $('dbtns').innerHTML='';
    const bt=document.createElement('button');bt.className='pbtn';bt.textContent='TAKE THE FIELD';
    bt.onclick=()=>{sfx('click');closeModal();
      if(G.ot&&sim.points>0)return finalScreen();
      if(sim.halfOver){return G.quarter===2?halftime():endRegulation();}
      ourDrive(sim.ourStart);};
    $('dbtns').appendChild(bt); bt.focus({preventScroll:true});
  };
  const step=()=>{if(done)return;if(i<sim.lines.length){add(sim.lines[i++]);timer=setTimeout(step,430);}else finish();};
  $('skipD').onclick=()=>{sfx('click');finish();};
  timer=setTimeout(step,350);
}

/* ================= HALFTIME / END ================= */
function halftime(){
  G.phase='halftime'; G.htT=0; G.ents=[]; G.holder=null; G.carrier=null; G.ball.x=-100; G.poss='away';
  G.quarter=3; G.clock=QLEN; G.to=[3,3]; G.pending=0; updateHUD(); updateControls(); $('presnap').classList.add('hide');
  const s=nextSong(); bandMoment(s,14); G.cheerT=6;
  modal('HALFTIME',`<p>${G.home.name} ${G.score[0]}, ${G.away.name} ${G.score[1]}</p><p class="band">The ${G.home.band} takes the field with “${String(s.t).replace(/[<>&]/g,'')}”${s.mine?'':', arranged for marching band'}.</p>`,
    [{l:'START 2ND HALF',fn:()=>{closeModal();G.phase='modal';later(0.2,kickoffToOpp);}}],'low');
}
function endRegulation(){
  if(!G.ot&&G.score[0]===G.score[1]){
    G.ot=true;G.quarter=5;G.clock=QLEN;G.to=[1,1];G.pending=0;G.phase='modal';updateHUD();
    modal('OVERTIME','<p>Next score wins. You get the ball first.</p>',[{l:"LET'S GO",fn:()=>{closeModal();ourDrive(25);}}]);
    return;
  }
  finalScreen();
}
function finalScreen(){
  G.phase='final'; G.ents=[]; G.holder=null; G.ball.x=-100; updateControls(); $('presnap').classList.add('hide'); updateHUD();
  const [h,a]=G.score, win=h>a, tie=h===a;
  if(win){bandMoment(nextSong(),10);G.cheerT=8;}
  const cn=gameName(), inSeason=G.season, bowl=inSeason&&curGame()&&curGame().kind==='bowl';
  if(inSeason)seasonFinal();
  if(bowl&&win){confetti();later(1.5,confetti);}
  modal(bowl&&win?`${G.home.name.toUpperCase()}: BLACK COLLEGE NATIONAL CHAMPIONS`:win?`${G.home.name.toUpperCase()} WINS THE ${cn.replace(/^the /i,'').toUpperCase()}`:tie?'IT ENDS IN A TIE':`${G.away.name.toUpperCase()} TAKES IT`,
    `<p>${G.home.name} ${h}, ${G.away.name} ${a}</p>${inSeason&&S.c&&G.qbst?`<p>${escH(S.c.name)}: ${passTxt(G.qbst)}; ${rushTxt(G.qbst)}</p>`:''}<p>${inSeason?`Season record: ${S.tbl[S.team].w}-${S.tbl[S.team].l}. Progress saved.`:win?'Bragging rights until next year.':'Run it back next year.'}</p>`,
    [inSeason?{l:'BACK TO SEASON',fn:()=>{closeModal();showSeason();}}:{l:'PLAY AGAIN',fn:()=>{closeModal();toTitle();}}]);
}
function toTitle(){
  stopMySong(true);
  G.practice=false; G.gen++; G.phase='title'; G.ents=[]; G.holder=null; G.ball.x=-100;
  ['presnap','bandBanner','hint'].forEach(id=>$(id).classList.add('hide')); showPads(null);
  $('title').classList.remove('hide');
}

/* ================= INPUT ================= */
function toV(e){const r=view.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*VW,y:(e.clientY-r.top)/r.height*VH};}
const toW=v=>({x:v.x,y:v.y});
view.addEventListener('pointerdown',e=>{
  e.preventDefault(); initAudio();
  if(G.paused)return;
  const v=toV(e);
  if(v.y<HUDH+ST+8&&['presnap','live','dead'].includes(G.phase)){pauseGame();return;}
  if(stickShown()&&!STICK.on){
    const g=stickGeom();
    if(Math.hypot(v.x-g.x,v.y-g.y)<=g.R*1.45){
      Object.assign(STICK,{on:true,id:e.pointerId,bx:g.x,by:g.y,R:g.R});
      stickMove(v); try{view.setPointerCapture(e.pointerId);}catch(_){}
      if(G.phase==='presnap'&&!$('modal').classList.contains('show'))snap();
      return;
    }
  }
  if(G.phase==='presnap'){if(steerMode!=='stick')snap();return;}
  if(canThrow()){const r=tapRecv3(v.x,v.y);if(r){leadThrow(r);return;}}

  const w=toW(v);
  Object.assign(ptr,{down:true,id:e.pointerId,sx:w.x,sy:w.y,x:w.x,y:w.y,t0:performance.now(),moved:false});
  try{view.setPointerCapture(e.pointerId);}catch(_){}
});
view.addEventListener('pointermove',e=>{
  if(STICK.on&&e.pointerId===STICK.id){stickMove(toV(e));return;}
  if(!ptr.down||e.pointerId!==ptr.id)return;
  const w=toW(toV(e)); ptr.x=w.x; ptr.y=w.y;
  if(Math.hypot(ptr.x-ptr.sx,ptr.y-ptr.sy)>7)ptr.moved=true;
  G.aiming=false;
});
view.addEventListener('mousemove',()=>{view.style.cursor=G.phase==='presnap'?'pointer':canThrow()?'crosshair':'default';});
function ptrUp(e){
  if(STICK.on&&e.pointerId===STICK.id){Object.assign(STICK,{on:false,id:null,jx:0,jy:0});return;}
  if(!ptr.down||e.pointerId!==ptr.id)return;
  ptr.down=false;
  const quick=performance.now()-ptr.t0<300;
  G.aiming=false;
  if(!ptr.moved&&quick&&G.carrier)doJuke();
}
view.addEventListener('contextmenu',e=>e.preventDefault());
view.addEventListener('pointerup',ptrUp); view.addEventListener('pointercancel',ptrUp);

document.querySelectorAll('#padL button').forEach(b=>{
  const k=b.dataset.k;
  b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true;});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>{keys[k]=false;}));
});
$('jukeBtn').addEventListener('pointerdown',e=>{e.preventDefault();doJuke();});
// keyboard (computers): Space/Enter snap, arrows pick formation before the snap and steer after, 1-9 throw, S scramble, Space juke, Shift dive, Esc pause
addEventListener('keydown',e=>{
  const k=e.key;
  if(G.kicking&&(k===' '||k==='Enter')){e.preventDefault();G.kicking();return;}
  if(!$('title').classList.contains('hide')||!$('season').classList.contains('hide'))return;
  if(k==='Escape'||k==='p'||k==='P'){if(G.paused){closeModal();G.paused=false;}else pauseGame();return;}
  if(G.paused||$('modal').classList.contains('show'))return;
  const L=k==='ArrowLeft'||k==='a'||k==='A',R=k==='ArrowRight'||k==='d'||k==='D';
  if(G.phase==='presnap'){
    if(k===' '||k==='Enter'){e.preventDefault();initAudio();snap();}
    else if(L){e.preventDefault();$('fPrev').click();}
    else if(R){e.preventDefault();$('fNext').click();}
    else if(k==='t'||k==='T')$('tempoBtn').click();
    else if(k==='x'||k==='X')callTimeout();
    else if((k==='v'||k==='V')&&!$('spikeBtn').classList.contains('hide'))spikeBall();
    else if((k==='k'||k==='K')&&!$('kneelBtn').classList.contains('hide'))kneelDown();
    else if((k==='g'||k==='G')&&!$('fgBtn').classList.contains('hide'))fgAttempt();
    return;
  }
  if(G.phase!=='live')return;
  if(/^[1-9]$/.test(k)&&canThrow()){const r=G.routeRecs[+k-1];if(r){e.preventDefault();leadThrow(r);}return;}
  if(L){e.preventDefault();keys.up=true;}
  else if(R){e.preventDefault();keys.down=true;}
  else if(k===' '){e.preventDefault();if(G.carrier)doJuke();}
  else if(k==='Shift'){if(G.carrier)doDive();}
  else if(k==='s'||k==='S')scramble();
});
addEventListener('keyup',e=>{const k=e.key;if(k==='ArrowLeft'||k==='a'||k==='A')keys.up=false;if(k==='ArrowRight'||k==='d'||k==='D')keys.down=false;});
addEventListener('blur',()=>{keys.up=keys.down=false;});
$('diveBtn').addEventListener('pointerdown',e=>{e.preventDefault();doDive();});
$('scrBtn').addEventListener('pointerdown',e=>{e.preventDefault();scramble();});
$('snapBtn').onclick=snap;
$('audBtn').onclick=doAudible; new MutationObserver(()=>{if($('presnap').classList.contains('hide')){$('audBtn').classList.add('hide');$('playStrip').classList.add('hide');}}).observe($('presnap'),{attributes:true,attributeFilter:['class']}); addEventListener('resize',()=>setTimeout(placeAudible,60));
/* ================= PLAY DESIGNER =================
   Draw your own plays from overhead, like a coach's diagram. Saved plays live in the MY PLAYS formation. */
FORMS.mine={name:'My Plays',gun:true,pos:{QB:[-4,0]},plays:[]};
const MYP_KEY='hbcuMyPlays';
const D_OL={LT:[-0.6,-2.5],LG:[-0.6,-1.25],C:[-0.6,0],RG:[-0.6,1.25],RT:[-0.6,2.5]};
const D_TAG={LT:'T',LG:'G',C:'C',RG:'G',RT:'T',QB:'QB',FB:'F',HB:'H',RB:'RB',TB:'RB',TE:'Y',TE1:'Y',TE2:'U',X:'X',Z:'Z',H:'H',SL:'S',SE:'X',WB:'W',W1:'W',W2:'W',Y:'Y'};
let DS=null,dTool='route',dHist=[],dDrag=null,dEditIdx=-1;
function myPlaysLoad(){try{return JSON.parse(localStorage.getItem(MYP_KEY)||'[]')||[];}catch(_){return[];}}
function myPlaysStore(a){try{localStorage.setItem(MYP_KEY,JSON.stringify(a));}catch(_){}}
function buildMyPlay(S){
  const pos={},r={},P={n:S.name,t:S.t,my:true,ol:[-2.5,-1.25,0,1.25,2.5],pos,d:'Your play, drawn in the Play Designer.'};
  for(const [k,v] of Object.entries(S.pos))pos[k]=[+v[0].toFixed(2),+v[1].toFixed(2)];
  if(Object.keys(S.mo).length){P.mo={};for(const [k,v] of Object.entries(S.mo))P.mo[k]=[+v[0].toFixed(2),+v[1].toFixed(2)];}
  if(Object.keys(S.pull).length){P.pull={};for(const [k,v] of Object.entries(S.pull))P.pull[k]=[+v[0].toFixed(2),+v[1].toFixed(2)];}
  const qb=S.pos.QB;
  if(S.t==='pass'){
    for(const [k,pts] of Object.entries(S.r)){if(!pts.length||!S.pos[k])continue;const st=S.mo[k]||S.pos[k];r[k]=pts.map(p=>[+(p[0]-st[0]).toFixed(2),+(p[1]-st[1]).toFixed(2)]);}
    P.r=r; P.qb=[+Math.min(qb[0]-2,-5.5).toFixed(2),qb[1]];
    const who=Object.keys(r).map(k=>D_TAG[k]||k).join(', '); P.d='Your play: routes for '+who+'.';
  }else{
    P.c=S.c; P.aim=[+S.aim[0].toFixed(2),+S.aim[1].toFixed(2)];
    if(S.c!=='QB'){const side=Math.sign(S.aim[1]-qb[1])||1;P.mesh=[+Math.min(qb[0]-0.8,-1.8).toFixed(2),+(qb[1]+side*0.8).toFixed(2)];}
    P.d='Your run: '+(D_TAG[S.c]||S.c)+' carries it.'+(Object.keys(S.pull).length?' Linemen pull to lead.':'');
  }
  return P;
}
function myPlaysInject(){
  const list=myPlaysLoad(); FORMS.mine.plays=list.map(x=>{const P=buildMyPlay(x.s);return P;});
  if(FORMS.mine.plays.length)FORMS.mine.pos=FORMS.mine.plays[0].pos;
  const i=FORM_KEYS.indexOf('mine');
  if(FORMS.mine.plays.length&&i<0)FORM_KEYS.push('mine');
  if(!FORMS.mine.plays.length&&i>=0){FORM_KEYS.splice(i,1);if(typeof G!=='undefined'&&G.form==='mine')G.form=FORM_KEYS[0];}
}
myPlaysInject();
function dNew(fk){
  const F=FORMS[fk],pos={};
  for(const [k,v] of Object.entries(F.pos))pos[k]=[v[0],v[1]];
  return{form:fk,t:'pass',name:'',pos,r:{},mo:{},pull:{},c:null,aim:null};
}
function dSnap(){dHist.push(JSON.stringify(DS));if(dHist.length>60)dHist.shift();}
const dForms=()=>FORM_KEYS.filter(k=>k!=='mine');
function openDesigner(state,idx){
  dEditIdx=idx==null?-1:idx; DS=state||dNew(dForms()[0]); dHist=[];
  $('designer').classList.remove('hide'); $('dPanel').classList.add('hide');
  dSetTool(DS.t==='run'?'ball':'route'); dSync(); dResize();
}
function closeDesigner(){$('designer').classList.add('hide');}
function dSync(){
  $('dForm').textContent=FORMS[DS.form].name.toUpperCase(); $('dType').textContent=DS.t==='pass'?'PASS':'RUN';
  $('dName').value=DS.name||'';
  document.querySelector('#dTools [data-t="ball"]').style.display=DS.t==='run'?'':'none';
  document.querySelector('#dTools [data-t="route"]').style.display=DS.t==='pass'?'':'none';
  if(DS.t==='pass'&&dTool==='ball')dSetTool('route'); if(DS.t==='run'&&dTool==='route')dSetTool('ball');
  dDraw();
}
const D_HINTS={move:'Drag any player to line him up where you want.',route:'Drag from a receiver to draw his route. Drag again to redraw it.',motion:'Drag a player to where his motion ends before the snap.',ball:'Drag from the ball carrier to where the run goes.',pull:'Drag a lineman to where he pulls.',erase:'Tap a player to clear his route, motion or pull.'};
function dSetTool(t){dTool=t;document.querySelectorAll('#dTools [data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===t));$('dHint').textContent=(D_HINTS[t]||'')+(innerHeight>innerWidth*1.1?' Turn your phone sideways for a bigger field.':'');}
// view: lateral across the screen, downfield up the screen
let dV={k:10,x0:0,y0:0,W:0,H:0};
function dResize(){
  const c=$('dCan'),r=c.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);
  c.width=Math.max(10,r.width*dpr);c.height=Math.max(10,r.height*dpr);
  const W=c.width,H=c.height,tall=H>W*1.1,k=tall?Math.min(W/32,H/30):Math.min(W/44,H/26);
  dV={k,W,H,dpr,x0:W/2,y0:tall?Math.min(H-9*k,H*0.66):H-8.5*k};
  dDraw();
}
const dS=(d,l)=>({x:dV.x0+l*dV.k,y:dV.y0-d*dV.k});
const dW=(x,y)=>({d:(dV.y0-y)/dV.k,l:(x-dV.x0)/dV.k});
function dDefense(){
  const out=[],L=Object.values(DS.pos).map(p=>p[1]).filter((_,i)=>true);
  [-3.4,-1.1,1.1,3.4].forEach((l,i)=>out.push([1.4,l,(i===0||i===3)?'E':'T']));
  [-4,0,4].forEach((l,i)=>out.push([4.5,l,['W','M','S'][i]]));
  const lo=Math.min(...L,-8),hi=Math.max(...L,8);
  out.push([lo<-7?6:4,lo<-7?lo:-8,'CB']);out.push([hi>7?6:4,hi>7?hi:8,'CB']);
  out.push([12,-8,'SS']);out.push([12,8,'FS']);
  return out;
}
function dArrow(g,a,b,col,w){g.strokeStyle=col;g.fillStyle=col;g.lineWidth=w;const ang=Math.atan2(b.y-a.y,b.x-a.x),s=w*3.2;
  g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x-s*Math.cos(ang-0.45),b.y-s*Math.sin(ang-0.45));g.lineTo(b.x-s*Math.cos(ang+0.45),b.y-s*Math.sin(ang+0.45));g.closePath();g.fill();}
function dDraw(){
  const c=$('dCan'),g=c.getContext('2d'),{k,W,H}=dV; if(!DS)return;
  g.fillStyle='#3a7d2c';g.fillRect(0,0,W,H);
  for(let i=0;i<W;i+=k*1.2){g.fillStyle=(Math.floor(i/(k*1.2))%2)?'rgba(255,255,255,.025)':'rgba(0,0,0,.03)';}
  // yard lines every 5, hashes
  g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=Math.max(1,k*0.12);
  for(let d=-10;d<=40;d+=5){const p=dS(d,0);g.beginPath();g.moveTo(0,p.y);g.lineTo(W,p.y);g.stroke();}
  g.fillStyle='rgba(255,255,255,.45)';
  for(let d=-10;d<=40;d++){const a=dS(d,-3.1),b=dS(d,3.1);g.fillRect(a.x-k*0.3,a.y-1,k*0.6,2);g.fillRect(b.x-k*0.3,b.y-1,k*0.6,2);}
  const sl=dS(0,-26.7),sr=dS(0,26.7);g.fillStyle='rgba(255,255,255,.8)';g.fillRect(sl.x-2,0,4,H);g.fillRect(sr.x-2,0,4,H);
  const lo=dS(0,0);g.fillStyle='#2459e0';g.fillRect(0,lo.y-2,W,4);
  const fd=dS(10,0);g.fillStyle='#f5cc1b';g.fillRect(0,fd.y-2,W,4);
  // ghost defense
  g.globalAlpha=0.45;for(const [d,l,t] of dDefense())dCircle(g,dS(d,l),t,'#f4f4f4','#222','#b22222',false);g.globalAlpha=1;
  const T=(typeof G!=='undefined'&&G.home)?G.home:{c1:'#1d5fd1',c2:'#F2B705'};
  // QB drop
  const qb=DS.pos.QB;
  if(DS.t==='pass'&&qb){const a=dS(qb[0],qb[1]),b=dS(Math.min(qb[0]-2,-5.5),qb[1]);g.setLineDash([k*0.3,k*0.3]);g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=Math.max(2,k*0.12);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();g.setLineDash([]);}
  // pulls
  for(const [k2,p] of Object.entries(DS.pull)){const a=dS(...D_OL[k2]),b=dS(p[0],p[1]);g.strokeStyle='#ff9a3c';g.lineWidth=Math.max(3,k*0.2);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(a.x,a.y+k*0.7);g.lineTo(b.x,a.y+k*0.7);g.lineTo(b.x,b.y);g.stroke();g.beginPath();g.moveTo(b.x-k*0.5,b.y);g.lineTo(b.x+k*0.5,b.y);g.stroke();}
  // motions
  for(const [r0,p] of Object.entries(DS.mo)){const s=DS.pos[r0];if(!s)continue;const a=dS(s[0],s[1]),b=dS(p[0],p[1]);
    g.strokeStyle='#fff';g.lineWidth=Math.max(2,k*0.12);g.beginPath();const n=Math.max(4,Math.round(Math.hypot(b.x-a.x,b.y-a.y)/(k*0.5)));
    for(let i=0;i<=n;i++){const t=i/n,x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t+(i%2?k*0.25:-k*0.25)*(i>0&&i<n?1:0);i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();
    g.globalAlpha=0.5;dCircle(g,b,D_TAG[r0]||r0,T.c1,light(T.c2),'#fff',false);g.globalAlpha=1;}
  // routes
  if(DS.t==='pass')for(const [r0,pts] of Object.entries(DS.r)){const st=DS.mo[r0]||DS.pos[r0];if(!st||!pts.length)continue;
    const ps=[dS(st[0],st[1]),...pts.map(p=>dS(p[0],p[1]))];g.strokeStyle='#ffe14d';g.lineWidth=Math.max(3,k*0.22);g.lineJoin='round';
    g.beginPath();ps.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke();dArrow(g,ps[ps.length-2],ps[ps.length-1],'#ffe14d',Math.max(3,k*0.22));}
  // run path
  if(DS.t==='run'&&DS.c&&DS.aim&&DS.pos[DS.c]){const st=DS.mo[DS.c]||DS.pos[DS.c],a=dS(st[0],st[1]),b=dS(DS.aim[0],DS.aim[1]);
    g.strokeStyle='#ff5a5a';g.lineWidth=Math.max(3,k*0.24);g.beginPath();g.moveTo(a.x,a.y);
    if(DS.c!=='QB'){const m=dS(qb[0]-0.6,qb[1]+Math.sign(DS.aim[1]-qb[1]||1)*0.8);g.lineTo(m.x,m.y);}
    g.lineTo(b.x,b.y);g.stroke();dArrow(g,a,b,'#ff5a5a',Math.max(3,k*0.24));}
  // the line
  for(const [r0,p] of Object.entries(D_OL))dCircle(g,dS(p[0],p[1]),D_TAG[r0],T.c1,light(T.c2),'#fff',r0==='C');
  for(const [r0,p] of Object.entries(DS.pos))dCircle(g,dS(p[0],p[1]),D_TAG[r0]||r0,T.c1,light(T.c2),'#fff',false,DS.t==='run'&&DS.c===r0);
  // drag preview
  if(dDrag&&dDrag.pts&&dDrag.pts.length){const st=dDrag.st,ps=[dS(st[0],st[1]),...dDrag.pts.map(p=>dS(p[0],p[1]))];g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=Math.max(2,k*0.16);g.setLineDash([k*0.4,k*0.25]);g.beginPath();ps.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke();g.setLineDash([]);}
}
function dCircle(g,p,tag,fill,rim,ink,square,hot){
  const r=Math.min(dV.k*0.6,Math.max(dV.k*0.55,7*(dV.dpr||1)));g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(p.x+2,p.y+3,r,0,Math.PI*2);g.fill();
  g.fillStyle=fill;g.strokeStyle=hot?'#ff5a5a':rim;g.lineWidth=Math.max(2,r*(hot?0.35:0.22));
  if(square){g.fillRect(p.x-r,p.y-r,2*r,2*r);g.strokeRect(p.x-r,p.y-r,2*r,2*r);}else{g.beginPath();g.arc(p.x,p.y,r,0,Math.PI*2);g.fill();g.stroke();}
  g.fillStyle=(String(fill).toUpperCase()==='#FFFFFF')?'#111':ink;g.font=`${Math.round(r*(tag.length>1?0.7:1))}px "Press Start 2P", monospace`;g.textAlign='center';g.textBaseline='middle';g.fillText(tag,p.x+1,p.y+1);
}
function dHit(x,y,ol){
  let best=null,bd=Math.max(22,dV.k*1.1);
  const all=ol?Object.entries(D_OL):Object.entries(DS.pos);
  for(const [r0,p] of all){const s=dS(p[0],p[1]),d=Math.hypot(s.x-x,s.y-y);if(d<bd){bd=d;best=r0;}}
  return best;
}
function dPt(ev){const c=$('dCan'),r=c.getBoundingClientRect(),sx=c.width/r.width;return{x:(ev.clientX-r.left)*sx,y:(ev.clientY-r.top)*sx};}
const dClampSpot=(w,behind)=>({d:clamp(behind?Math.min(w.d,-0.6):w.d,-9,38),l:clamp(w.l,-25.5,25.5)});
$('dCan').addEventListener('pointerdown',ev=>{
  if(!DS)return; ev.preventDefault(); $('dCan').setPointerCapture(ev.pointerId);
  const p=dPt(ev),role=dHit(p.x,p.y,dTool==='pull');
  if(!role){return;}
  if(dTool==='erase'){dSnap();delete DS.r[role];delete DS.mo[role];delete DS.pull[role];if(DS.c===role){DS.c=null;DS.aim=null;}sfx('click');dDraw();return;}
  if(dTool==='route'&&(role==='QB')){$('dHint').textContent='The QB throws. Draw routes for your receivers and backs.';return;}
  const st=dTool==='pull'?D_OL[role]:(DS.mo[role]||DS.pos[role]);
  dDrag={role,tool:dTool,st:[st[0],st[1]],pts:[],moved:false}; dSnap();
});
$('dCan').addEventListener('pointermove',ev=>{
  if(!dDrag)return; const p=dPt(ev),w=dW(p.x,p.y);
  if(dDrag.tool==='move'){const s=dClampSpot(w,true);DS.pos[dDrag.role]=[Math.round(s.d*10)/10,Math.round(s.l*10)/10];if(Object.keys(DS.r).includes(dDrag.role))delete DS.r[dDrag.role];dDrag.moved=true;dDraw();return;}
  const s=dClampSpot(w,dDrag.tool==='motion'),last=dDrag.pts[dDrag.pts.length-1]||dDrag.st;
  if(dDrag.tool==='route'){if(Math.hypot(s.d-last[0],s.l-last[1])>=1.2)dDrag.pts.push([s.d,s.l]);}
  else dDrag.pts=[[s.d,s.l]];
  dDrag.moved=true; dDraw();
});
function dEnd(ev){
  if(!dDrag)return; const g=dDrag; dDrag=null;
  if(!g.moved||(g.tool!=='move'&&!g.pts.length)){dHist.pop();dDraw();return;}
  if(g.tool==='route'){let pts=g.pts;if(ev){const w=dClampSpot(dW(...Object.values(dPt(ev))),false);const l=pts[pts.length-1];if(Math.hypot(w.d-l[0],w.l-l[1])>0.4)pts.push([w.d,w.l]);}
    pts=dSimplify([g.st,...pts]).slice(1); if(pts.length)DS.r[g.role]=pts;}
  else if(g.tool==='motion'){DS.mo[g.role]=g.pts[0];}
  else if(g.tool==='ball'){DS.c=g.role;DS.aim=g.pts[0];}
  else if(g.tool==='pull'){DS.pull[g.role]=g.pts[0];}
  sfx('click'); dDraw();
}
$('dCan').addEventListener('pointerup',dEnd); $('dCan').addEventListener('pointercancel',()=>dEnd(null));
// keep the corners of a hand-drawn route, drop the wobble
function dSimplify(pts){
  if(pts.length<3)return pts; const out=[pts[0]];
  for(let i=1;i<pts.length-1;i++){const a=out[out.length-1],b=pts[i],c=pts[i+1];
    const a1=Math.atan2(b[0]-a[0],b[1]-a[1]),a2=Math.atan2(c[0]-b[0],c[1]-b[1]);let da=Math.abs(a1-a2);if(da>Math.PI)da=2*Math.PI-da;
    if(da>0.35)out.push(b);}
  out.push(pts[pts.length-1]); return out.map(p=>[+p[0].toFixed(2),+p[1].toFixed(2)]);
}
document.querySelectorAll('#dTools [data-t]').forEach(b=>b.onclick=()=>{sfx('click');dSetTool(b.dataset.t);});
$('dUndo').onclick=()=>{if(!dHist.length)return;sfx('click');DS=JSON.parse(dHist.pop());dSync();};
$('dClear').onclick=()=>{sfx('click');dSnap();const n=dNew(DS.form);n.t=DS.t;n.name=DS.name;DS=n;dSync();};
$('dType').onclick=()=>{sfx('click');dSnap();DS.t=DS.t==='pass'?'run':'pass';dSync();dSetTool(DS.t==='run'?'ball':'route');};
const dFormStep=d=>{sfx('click');const L=dForms(),i=L.indexOf(DS.form);const n=dNew(L[(i+d+L.length)%L.length]);n.t=DS.t;n.name=DS.name;dSnap();DS=n;dSync();};
$('dFP').onclick=()=>dFormStep(-1); $('dFN').onclick=()=>dFormStep(1);
$('dName').oninput=()=>{DS.name=$('dName').value.toUpperCase().slice(0,22);};
$('dClose').onclick=()=>{sfx('click');closeDesigner();};
$('dSave').onclick=()=>{
  sfx('click'); const nm=($('dName').value||'').trim();
  if(DS.t==='pass'&&!Object.keys(DS.r).length){$('dHint').textContent='Draw at least one route before saving.';return;}
  if(DS.t==='run'&&!(DS.c&&DS.aim)){$('dHint').textContent='Pick a ball carrier: drag from a player to where the run goes.';return;}
  const list=myPlaysLoad(); DS.name=(nm||('MY PLAY '+(list.length+1))).toUpperCase();
  const entry={s:JSON.parse(JSON.stringify(DS))};
  if(dEditIdx>=0&&dEditIdx<list.length&&list[dEditIdx].s.name===DS.name)list[dEditIdx]=entry;else{list.push(entry);dEditIdx=list.length-1;}
  myPlaysStore(list); myPlaysInject(); dSync();
  $('dHint').textContent='Saved "'+DS.name+'" to MY PLAYS. Pick the MY PLAYS formation in a game to call it.';
};
function dShowList(){
  const list=myPlaysLoad(),P=$('dPanel');
  P.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b style="color:var(--gold)">MY PLAYS</b><button id="dNew">NEW PLAY</button><button id="dPX">CLOSE</button></div>'+
    (list.length?list.map((x,i)=>`<div class="row"><span>${x.s.name} <small style="opacity:.7">(${x.s.t.toUpperCase()}, from ${FORMS[x.s.form]?FORMS[x.s.form].name:''})</small></span><button data-e="${i}">EDIT</button><button data-x="${i}">DELETE</button></div>`).join('')
      :'<p>No plays yet. Draw one and tap SAVE. Saved plays show up in a game under the MY PLAYS formation, and the Audible button can switch to them.</p>');
  P.classList.remove('hide');
  $('dPX').onclick=()=>P.classList.add('hide');
  $('dNew').onclick=()=>{P.classList.add('hide');openDesigner(null);};
  P.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const i=+b.dataset.e;P.classList.add('hide');openDesigner(JSON.parse(JSON.stringify(myPlaysLoad()[i].s)),i);});
  P.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{const i=+b.dataset.x,l=myPlaysLoad();if(!confirm('Delete "'+l[i].s.name+'"? This can\'t be undone.'))return;l.splice(i,1);myPlaysStore(l);myPlaysInject();if(dEditIdx===i)dEditIdx=-1;else if(dEditIdx>i)dEditIdx--;dShowList();});
}
$('dList').onclick=()=>{sfx('click');dShowList();};
$('designBtn').onclick=()=>{sfx('click');openDesigner(null);};
addEventListener('resize',()=>{if(!$('designer').classList.contains('hide'))setTimeout(dResize,80);});
$('pPrev').onclick=()=>practicePick(-1); $('pNext').onclick=()=>practicePick(1);
$('spotBtn').onclick=()=>{if(G.phase!=='presnap')return;sfx('click');G.pSpot=(G.pSpot+1)%PSPOTS.length;practiceReset();};
$('readyBtn').onclick=()=>{if(!G.practice||G.phase!=='presnap')return;sfx('click');practiceSummary();};
$('practiceBtn').onclick=()=>{if(selIdx<0)return;sfx('click');startPractice();};
$('toBtn').onclick=()=>callTimeout(); $('spikeBtn').onclick=()=>spikeBall(); $('kneelBtn').onclick=()=>kneelDown(); $('fgBtn').onclick=()=>{sfx('click');fgAttempt();};
var zoomMode='fit'; try{zoomMode=localStorage.getItem('hbcuZoom')||'fit';}catch(_){}
var ZOOMS=['fit','close','wide'],ZLBL={fit:'ZOOM: FIT',close:'ZOOM: CLOSE',wide:'ZOOM: WIDE'};
const zoomLbl=()=>{$('zoomBtn').textContent=ZLBL[zoomMode]||'ZOOM';};zoomLbl();
$('zoomBtn').onclick=()=>{sfx('click');zoomMode=ZOOMS[(ZOOMS.indexOf(zoomMode)+1)%ZOOMS.length];try{localStorage.setItem('hbcuZoom',zoomMode);}catch(_){}zoomLbl();setTimeout(placeAudible,30);};
$('tempoBtn').onclick=()=>{sfx('click');G.hurry=!G.hurry;if(!G.hurry)G.tempo=0;renderPresnap();flash(G.hurry?'HURRY-UP':'HUDDLE UP');};
$('fPrev').onclick=()=>setFormation(FORM_KEYS[(FORM_KEYS.indexOf(G.form)+FORM_KEYS.length-1)%FORM_KEYS.length]);
$('fNext').onclick=()=>setFormation(FORM_KEYS[(FORM_KEYS.indexOf(G.form)+1)%FORM_KEYS.length]);

function pauseGame(){
  if(G.paused||!['presnap','live','dead'].includes(G.phase))return;
  G.paused=true; keys.up=keys.down=false; ptr.down=false; G.aiming=false;
  showPauseMenu();
}
function showPauseMenu(){
  modal('PAUSED',`<p>${G.home.name} ${G.score[0]}, ${G.away.name} ${G.score[1]}</p>`,[
    {l:'RESUME',fn:()=>{closeModal();G.paused=false;}},
    {l:'HOW TO PLAY',alt:true,fn:()=>{closeModal();openHow();}},
    {l:G.hurry?'HURRY-UP: ON':'HURRY-UP: OFF',alt:true,fn:()=>{G.hurry=!G.hurry;showPauseMenu();}},
    {l:'RUNNING: '+(steerMode==='stick'?'JOYSTICK':'HOLD BESIDE'),alt:true,fn:()=>{setSteer(steerMode==='stick'?'tap':'stick');showPauseMenu();}},
    {l:'CAMERA: '+(isOverhead()?'OVERHEAD':'CLASSIC'),alt:true,fn:()=>{setViewMode(isOverhead()?'classic':'overhead');showPauseMenu();}},
    {l:'OPEN RECEIVERS: '+openLabel(),alt:true,fn:()=>{const i=OPEN_MODES.findIndex(o=>o[0]===openMode);setOpenMode(OPEN_MODES[(i+1)%OPEN_MODES.length][0]);showPauseMenu();}},
    ...(fsOK?[{l:isFS()?'EXIT FULL SCREEN':'FULL SCREEN',alt:true,fn:()=>{toggleFS();setTimeout(showPauseMenu,300);}}]:[]),
    {l:muted?'SOUND: OFF':'SOUND: ON',alt:true,fn:()=>{initAudio();setMute(!muted);showPauseMenu();}},
    G.practice?{l:'READY TO PLAY',alt:true,fn:()=>{closeModal();G.paused=false;practiceSummary();}}:G.season?{l:'SAVE & EXIT TO SEASON',alt:true,fn:()=>{closeModal();G.paused=false;seasonCheckpoint();showSeason();}}:{l:'QUIT TO TITLE',alt:true,fn:()=>{closeModal();G.paused=false;toTitle();}},
  ]);
}


function setMute(m){muted=m;try{localStorage.setItem('hbcuMute',m?'1':'0');}catch(_){}if(MG)MG.gain.value=m?0:0.55;$('muteBtn').textContent=m?'SOUND OFF':'SOUND ON';}
$('muteBtn').onclick=()=>{initAudio();setMute(!muted);};
// full screen where the browser allows it (desktop Chrome, Android, iPad); hidden where it can't work
const fsOK=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);
const isFS=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
function toggleFS(){
  const d=document,el=d.documentElement;
  try{
    if(isFS()){(d.exitFullscreen||d.webkitExitFullscreen).call(d);return;}
    const r=el.requestFullscreen||el.webkitRequestFullscreen;
    const pr=r&&r.call(el,{navigationUI:'hide'});
    const refused=()=>{$('fsBtn').classList.add('hide');flash('FULL SCREEN NOT AVAILABLE HERE');};
    if(!r){refused();return;}
    if(pr&&pr.then)pr.catch(refused);
    else setTimeout(()=>{if(!isFS())refused();},400);
  }catch(_){$('fsBtn').classList.add('hide');}
}
function fsLabel(){$('fsBtn').textContent=isFS()?'EXIT FULL SCREEN':'FULL SCREEN';}
$('fsBtn').classList.toggle('hide',!fsOK);
$('fsBtn').onclick=()=>{sfx('click');toggleFS();};
document.addEventListener('fullscreenchange',()=>{fsLabel();resize();});
document.addEventListener('webkitfullscreenchange',()=>{fsLabel();resize();});
setMute(muted);

/* ================= TITLE ================= */
let selIdx=-1;
function buildTitle(){
  const g=$('teamGrid'); g.innerHTML='';
  for(const [conf,label] of [['SWAC','SWAC'],['MEAC','MEAC'],['OTHER','Other HBCUs']]){
    const h=document.createElement('div'); h.className='tconf'; h.textContent=label; g.appendChild(h);
    TEAMS.forEach((t,i)=>{
      if(t.conf!==conf)return;
      const b=document.createElement('button'); b.className='tbtn'; b.dataset.i=i;
      b.style.background=t.c1; b.style.color='#ffffff';b.style.textShadow='1px 1px 0 #000'; b.style.borderBottom=`4px solid ${t.c2}`;
      b.innerHTML=`${t.name.toUpperCase()}<br>${t.mascot.toUpperCase()}<span class="trate"><span>OFF ${t.off}</span><span>DEF ${t.def}</span></span>`;
      b.onclick=()=>{initAudio();sfx('click');selIdx=i;G.home=t;G.away=TEAMS.find(x=>x.id===t.rival);refreshTitle();};
      g.appendChild(b);
    });
  }
}
function refreshTitle(){
  const sv=typeof loadLocal==='function'?loadLocal():null;
  $('contBtn').classList.toggle('hide',!sv);
  if(sv){$('contBtn').textContent=sv.c?`CONTINUE ${sv.c.name.split(' ').pop().toUpperCase()} (${['','FR','SO','JR','SR'][Math.min(sv.c.yr,4)]}, ${sv.team})`:`CONTINUE ${sv.team} ${sv.year}`;}
  document.querySelectorAll('.tbtn').forEach(b=>b.classList.toggle('sel',+b.dataset.i===selIdx));
  if(selIdx<0){$('matchup').innerHTML='';return;}
  const H=G.home,A=G.away,row=(T,o)=>`<div class="mrow"><span class="mn">${T.name}</span><span class="mr${T.off>o.def?' up':''}">OFF ${T.off}</span><span class="mr${T.def>o.off?' up':''}">DEF ${T.def}</span></div>`;
  const ed=(H.off-A.def)-(A.off-H.def), edge=Math.abs(ed)<=1?'Even matchup':ed>0?`Edge: ${H.name}`:`Edge: ${A.name}`;
  $('matchup').innerHTML=`<b>${classicName(H,A)}</b>${row(H,A)}${row(A,H)}<div class="medge">${edge}</div>`;
  $('startBtn').disabled=false; $('oppBtn').disabled=false; $('seasonBtn').disabled=false; $('practiceBtn').disabled=false;
}
$('oppBtn').onclick=()=>{
  if(selIdx<0)return; sfx('click');
  let j=TEAMS.indexOf(G.away); do{j=(j+1)%TEAMS.length;}while(j===selIdx);
  G.away=TEAMS[j]; refreshTitle();
};
$('startBtn').onclick=()=>{G.season=false;startGame();};
$('seasonBtn').onclick=()=>{
  if(selIdx<0)return; sfx('click');
  const go=()=>askName((n,num)=>{const t=TEAMS[selIdx].id;S=newSeason(t,new Date().getFullYear());S.c=newCareer(n,num);S.c.schools=[t];saveLocal();refreshTitle();showSeason();});
  const old=loadLocal();
  if(old&&!(old.c?old.c.over:old.done))modal('START A NEW CAREER?',`<p>You have a ${old.year} ${team(old.team).name} ${old.c?`career with ${escH(old.c.name)}`:'season'} in progress. Starting a new one replaces it on this device. Download a save file first if you want to keep it.</p>`,[
    {l:'START NEW',fn:()=>{closeModal();go();}},{l:'SAVE FILE FIRST',alt:true,fn:()=>{S=old;downloadSave();}},{l:'CANCEL',alt:true,fn:closeModal}]);
  else go();
};
$('contBtn').onclick=()=>{const o=loadLocal();if(!o)return;sfx('click');S=o;showSeason();};
$('loadBtn').onclick=()=>{sfx('click');loadPrompt();};
buildTitle();
/* ---------- how to play ---------- */
let hPage=0; const hPages=[...document.querySelectorAll('#howto .hp')];
function showHow(p){
  hPage=p; hPages.forEach((el,i)=>el.classList.toggle('on',i===p));
  $('hDots').innerHTML=hPages.map((_,i)=>`<i class="${i===p?'on':''}"></i>`).join('');
  $('hPrev').disabled=p===0; $('hNext').textContent=p===hPages.length-1?"LET'S PLAY":'NEXT';
  document.querySelector('#howto .hpages').scrollTop=0;
}
function openHow(){$('howto').classList.remove('hide');showHow(0);}
function closeHow(){$('howto').classList.add('hide');try{localStorage.setItem('hbcuHowto','1');}catch(_){}if(G.paused&&['presnap','live','dead','motion'].includes(G.phase))showPauseMenu();}
$('hPrev').onclick=()=>{sfx('click');if(hPage>0)showHow(hPage-1);};
$('hNext').onclick=()=>{sfx('click');if(hPage<hPages.length-1)showHow(hPage+1);else closeHow();};
$('howBtn').onclick=()=>{initAudio();sfx('click');openHow();};
$('musicBtn').onclick=()=>{initAudio();sfx('click');showMusic();};
$('songFile').addEventListener('change',async e=>{const fs=[...(e.target.files||[])];e.target.value='';if(!fs.length)return;flash('ADDING SONGS');await addSongs(fs);showMusic();});
loadMusic();
const openBtnLbl=()=>{$('openBtn').textContent='OPEN: '+openLabel();};
$('openBtn').onclick=()=>{sfx('click');const i=OPEN_MODES.findIndex(o=>o[0]===openMode);setOpenMode(OPEN_MODES[(i+1)%OPEN_MODES.length][0]);openBtnLbl();flash('OPEN RECEIVERS: '+openLabel());};
openBtnLbl();
const viewBtnLbl=()=>{$('viewBtn').textContent='VIEW: '+(isOverhead()?'OVERHEAD':'CLASSIC');};
$('viewBtn').onclick=()=>{sfx('click');setViewMode(isOverhead()?'classic':'overhead');viewBtnLbl();flash(isOverhead()?'OVERHEAD VIEW':'CLASSIC VIEW');};
viewBtnLbl();
try{if(!localStorage.getItem('hbcuHowto')&&$('deskBlock').classList.contains('hide'))openHow();}catch(_){openHow();}
if(window.top===window)$('deskUrl').textContent=location.protocol.startsWith('http')?location.href:'';

/* ================= 3D CAMERA: behind the offense, looking downfield =================
   Sideways: elevated broadcast camera (college-game style). Upright: low camera over the QB's shoulder. */
const C3={x:0,y:MIDY,h:8,pitch:0.3,cs:1,sn:0,F:600,cx:450,cy:200,hz:0};
const SPY=24, QK=12, PADL=8, TX0=-12, TX1=132, AIM3=3;
function camSet(){C3.cs=Math.cos(C3.pitch);C3.sn=Math.sin(C3.pitch);C3.hz=C3.cy-C3.F*Math.tan(C3.pitch);}
function P3(x,y,z){
  const dx=x-C3.x,up=(z||0)-C3.h,d=dx*C3.cs-up*C3.sn;
  if(d<0.4)return null;
  const k=C3.F/d;
  return{sx:C3.cx+(y-C3.y)*k,sy:C3.cy-(dx*C3.sn+up*C3.cs)*k,k,d};
}
function U3(sx,sy){
  const a=(sx-C3.cx)/C3.F,b=(C3.cy-sy)/C3.F,dz=-C3.sn+b*C3.cs;
  if(dz>=-0.004)return null;
  const t=-C3.h/dz;
  return{x:C3.x+t*(C3.cs+b*C3.sn),y:C3.y+t*a};
}
/* camera presets: back = yards behind the focus, h = height, look = yards ahead the camera aims at, lat = how much it follows sideways */
const PRE_L={qb:{back:23,h:12.5,look:13,lat:0.35,off:0},chase:{back:19,h:10.5,look:13,lat:0.5,off:0},fly:{back:22,h:15,look:30,lat:0,off:0}};
const PRE_P={qb:{back:9,h:19,look:14,lat:0.65,off:0},chase:{back:8.5,h:18,look:13,lat:0.8,off:0},fly:{back:14,h:9,look:26,lat:0,off:0}};
const CAM3={fx:20,fy:MIDY,back:16,h:13,look:30,init:false};
function camTarget3(){
  const passPre=G.phase==='live'&&G.play&&G.play.t==='pass'&&G.holder===G.qb&&!G.carrier&&!G.ball.air;
  if(G.phase==='title'||G.phase==='final'||(G.phase==='modal'&&!G.ents.length))return{fx:20+(G.time*2.2)%75,fy:MIDY,mode:'fly'};
  if(G.phase==='halftime')return{fx:44,fy:MIDY,mode:'fly'};
  if(G.ball.air)return{fx:G.ball.x-(portrait?0:2),fy:G.ball.y,mode:'chase'};
  if((G.phase==='presnap'||G.phase==='motion')&&G.qb)return{fx:G.qb.x,fy:G.qb.y,mode:'qb'};
  if(passPre)return{fx:G.qb.x,fy:G.qb.y,mode:'qb'};
  if(G.holder&&G.phase!=='presnap')return{fx:G.holder.x,fy:G.holder.y,mode:'chase'};
  return{fx:losX()-4,fy:G.ballY,mode:'chase'};
}
function updateCam3(dt){
  const t=camTarget3(),P=(isOverhead()&&t.mode!=='fly'?(portrait?OVH_P:OVH_L):(portrait?PRE_P:PRE_L))[t.mode];
  CAM3.mode=t.mode;
  const k=CAM3.init?1-Math.exp(-dt*(t.mode==='chase'?4.5:3)):1; CAM3.init=true;
  if(t.mode==='fly'&&Math.abs(t.fx-CAM3.fx)>20)CAM3.fx=t.fx;
  CAM3.fx+=(t.fx-CAM3.fx)*k;
  const ty=clamp(MIDY+(t.fy-MIDY)*P.lat+P.off,4,FW-4);
  CAM3.fy+=(ty-CAM3.fy)*k;
  for(const q of ['back','h','look'])CAM3[q]+=(P[q]-CAM3[q])*k*0.8;
}
function applyCam3(){
  C3.F=(VW/2)/Math.tan((portrait?32:39)*Math.PI/180);
  C3.cx=VW/2; C3.cy=VH*(portrait?(isOverhead()&&CAM3.mode!=='fly'?0.47:0.65):0.5);
  C3.x=CAM3.fx-CAM3.back; C3.y=CAM3.fy; C3.h=CAM3.h;
  C3.pitch=Math.atan2(CAM3.h,CAM3.back+CAM3.look); camSet();
  frameCam3();
}
/* Before the snap: frame every player in the open part of the screen (between the scoreboard and the buttons). Zoom: FIT, CLOSE or WIDE. */
let freeCache=null,freeT=0;
function freeArea(){
  const now=performance.now(); if(freeCache&&now-freeT<250)return freeCache; freeT=now;
  const r=view.getBoundingClientRect(); if(!r.width)return null; const k=VW/r.width;
  const vis=id=>{const e=$(id);if(!e||e.classList.contains('hide'))return null;const b=e.getBoundingClientRect();return b.width>2&&b.height>2?b:null;};
  let top=HUDH+ST, bot=VH-SB;
  for(const id of ['bandBanner','sitBar','readyBtn']){const b=vis(id);if(b&&b.top<r.top+r.height*0.45)top=Math.max(top,(b.bottom-r.top)*k);}
  for(const id of ['presnap','playStrip','audBtn','sitBar','rcvPad','padR','padL','hint']){const b=vis(id);if(b&&b.top>r.top+r.height*0.45)bot=Math.min(bot,(b.top-r.top)*k);}
  if(typeof stickCache!=='undefined'&&stickCache&&stickShown()){const s=stickCache;bot=Math.min(bot,(s.cy-s.R*1.3-r.top)*k);}
  return freeCache={top,bot,left:SL,right:VW-SR};
}
function frameCam3(){
  const pre=CAM3.mode==='qb'&&(G.phase==='presnap'||G.phase==='motion')&&G.ents&&G.ents.length;
  const passPre=!pre&&CAM3.mode==='qb'&&G.phase==='live'&&G.qb&&G.ents&&G.ents.length;
  const chase=!pre&&!passPre&&(G.phase==='live'||G.phase==='dead')&&(G.holder||G.ball.air);
  let tf=1,tx=0,ty=0,ease=0.06;
  const zb={fit:1,close:1.22,wide:0.92}[zoomMode]||1;
  const P=G.play||{},deep=P.t==='pass'&&P.r&&Object.values(P.r).some(rt=>rt&&rt.length&&rt.some(pt=>pt[0]>=14));
  const A=(pre||passPre||chase)?freeArea():null;
  if(A){
    const m=Math.max(8,VW*0.025),T=A.top+m,B=A.bot-m,L=A.left+m,R=A.right-m,ov=false;
    if(pre||passPre){
      let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,n=0;
      for(const e of G.ents){
        if(passPre&&(e.team!=='off'||OL.includes(e.role)))continue;
        const sp=(pre&&typeof spreadPos==='function')?spreadPos(e):e,q=P3(sp.x,sp.y,0);if(!q)continue;
        const tagW=passPre?Math.max(1.4*q.k,VW*0.045):0,hw=Math.max(0.65*q.k,6)+tagW,hh=(ov?Math.max(0.65*q.k,6):2.1*q.k)+(passPre?(ov?2.2:1.4)*q.k+VW*0.02:0);
        x0=Math.min(x0,q.sx-hw);x1=Math.max(x1,q.sx+hw);y0=Math.min(y0,q.sy-hh);y1=Math.max(y1,q.sy+(ov?hh:4));n++;}
      if(n){
        const fit=Math.min((B-T)/Math.max(1,y1-y0),(R-L)/Math.max(1,x1-x0));
        tf=passPre?Math.min(fit,zb*(deep?0.92:1.05)):zoomMode==='close'?Math.min(fit,1.6):zoomMode==='wide'?Math.min(fit,1)*0.9:Math.min(fit,1.25);
        tf=clamp(tf,0.35,1.6);
        const sx0=C3.cx+(x0-C3.cx)*tf,sx1=C3.cx+(x1-C3.cx)*tf,sy0=C3.cy+(y0-C3.cy)*tf,sy1=C3.cy+(y1-C3.cy)*tf;
        if(tf>1.001){tx=(L+R)/2-(sx0+sx1)/2;ty=(T+B)/2-(sy0+sy1)/2;}
        else{tx=sx0<L?L-sx0:sx1>R?R-sx1:0;ty=sy0<T?T-sy0:sy1>B?B-sy1:0;}
      }
      ease=pre?0.13:0.06;
    }else{
      // during the play: keep the ball (or the ball carrier) in the open part of the screen, above the buttons
      const B0=G.ball,longBall=B0.air&&Math.hypot(B0.tx-B0.sx,B0.ty-B0.sy)>=15;
      // auto camera: a little closer on runs, ball cam on deep throws, your WIDE / FIT / CLOSE on top
      tf=clamp(zb*(longBall?1.15:(P.t==='run'||P.t==='option')&&G.carrier?1.1:1),0.7,1.45);
      const sc=tf;
      const f=B0.air?{x:B0.x,y:B0.y}:G.holder,q0=f&&P3(f.x,f.y,0),q=q0&&{sx:C3.cx+(q0.sx-C3.cx)*sc,sy:C3.cy+(q0.sy-C3.cy)*sc,k:q0.k*sc};
      if(q&&longBall){tx=clamp((L+R)/2-q.sx,-VW*0.25,VW*0.25);ty=clamp((T+(B-T)*0.42)-q.sy,-VH*0.12,VH*0.05);}
      else if(q){const hh=ov?Math.max(0.7*q.k,8):2.2*q.k,hw=Math.max(0.8*q.k,10),pad=ov?0:q.k*1.5;
        const top=q.sy-hh-pad,bot=q.sy+6,lft=q.sx-hw,rgt=q.sx+hw;
        const BB=B-(portrait?(B-T)*0.12:0);
        ty=bot>BB?BB-bot:top<T?T-top:0; tx=lft<L?L-lft:rgt>R?R-rgt:0;}
      ease=longBall?0.09:0.13;
    }
  }
  if(CAM3.zf==null){CAM3.zf=tf;CAM3.zx=tx;CAM3.zy=ty;}
  CAM3.zf+=(tf-CAM3.zf)*ease;CAM3.zx+=(tx-CAM3.zx)*ease;CAM3.zy+=(ty-CAM3.zy)*ease;
  if(Math.abs(CAM3.zf-1)>0.002||Math.abs(CAM3.zx)>0.5||Math.abs(CAM3.zy)>0.5){C3.F*=CAM3.zf;C3.cx+=CAM3.zx;C3.cy+=CAM3.zy;camSet();}
}


/* ---------- field texture (seen in perspective) ---------- */
let tex3=null,tex3Key='',crowdPat=null,crowdPatD=null;
function buildTex3(){
  const H=G.home,A=G.away,key=H.id+'|'+A.id+'|'+fontReady;
  if(key===tex3Key&&tex3)return; tex3Key=key;
  const W=Math.round((FW+2*PADL)*QK),HT=Math.round((TX1-TX0)*QK);
  const c=tex3||document.createElement('canvas'); c.width=W; c.height=HT; tex3=c;
  const g=c.getContext('2d'),R=mulberry(11);
  const X=y=>Math.round((y+PADL)*QK), Y=x=>Math.round((TX1-x)*QK);
  const font=s=>`${s}px "Press Start 2P", monospace`;
  g.fillStyle='#35722a'; g.fillRect(0,0,W,HT);
  for(let i=0;i<W*HT*0.03;i++){g.fillStyle=R()<0.5?'#3f8031':'#2f6624';g.fillRect((R()*W)|0,(R()*HT)|0,2,2);}
  // team area and coaching box on our sideline
  g.fillStyle=H.c1+'55'; g.fillRect(X(-7),Y(85),X(-2.4)-X(-7),Y(35)-Y(85));
  g.fillStyle='rgba(255,214,77,.9)'; for(let x=35;x<85;x+=1.5)g.fillRect(X(-2.2),Y(x),4,Math.round(0.8*QK));
  g.fillStyle='#eef3e8'; g.fillRect(X(-2),0,Math.round(0.9*QK),HT); g.fillRect(X(FW+1.1),0,Math.round(0.9*QK),HT);
  // mowing pattern
  for(let yd=0;yd<120;yd+=5)for(let b=0;b<6;b++){
    const col=((yd/5)%2)?1:0,alt=b%2;
    g.fillStyle=col?(alt?'#53a23d':'#4f9c3a'):(alt?'#4a9536':'#468f33');
    g.fillRect(X(b*FW/6),Y(yd+5),Math.ceil(FW*QK/6)+1,5*QK+1);
  }
  for(let i=0;i<FW*QK*120*QK*0.04;i++){g.fillStyle=R()<0.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.08)';g.fillRect(X(0)+((R()*FW*QK)|0),Y(120)+((R()*120*QK)|0),1,2);}
  // end zones: home at the near end, visitors at the far end
  for(const [x0,T] of [[0,H],[110,A]]){
    g.fillStyle=T.c1; g.fillRect(X(0),Y(x0+10),Math.round(FW*QK),10*QK);
    g.fillStyle='rgba(0,0,0,.14)'; for(let d=-10*QK;d<FW*QK;d+=20)for(let k=0;k<10*QK;k+=2)g.fillRect(X(0)+d+k,Y(x0+10)+k,8,2);
    const name=T.name.toUpperCase(); let size=72; g.font=font(size); while(g.measureText(name).width>FW*QK-60&&size>16){size-=8;g.font=font(size);}
    g.textAlign='center'; g.textBaseline='middle';
    const cx=X(FW/2),cy=Y(x0+5);
    g.save(); g.translate(cx,cy); g.scale(1,1.6);
    g.fillStyle='rgba(0,0,0,.4)'; g.fillText(name,4,3);
    g.fillStyle='#fff'; for(const [ox,oy] of [[-3,0],[3,0],[0,-3],[0,3]])g.fillText(name,ox,oy);
    g.fillStyle=light(T.c2)==='#E6E6E6'?shade(T.c1,0.35):light(T.c2); g.fillText(name,0,0);
    g.restore();
  }
  g.fillStyle='#f1f6ec';
  for(let yd=0;yd<=120;yd+=5){const w=(yd===10||yd===110)?8:(yd===0||yd===120)?6:4;g.fillRect(X(0),Y(yd)-(w>>1),Math.round(FW*QK),w);}
  g.fillRect(X(0)-3,Y(120),6,120*QK); g.fillRect(X(FW)-3,Y(120),6,120*QK);
  for(let yd=11;yd<110;yd++){if(yd%5===0)continue;const r=Y(yd)-2;for(const hy of [0.8,HASH_T,HASH_B,FW-0.8])g.fillRect(X(hy)-Math.round(0.4*QK),r,Math.round(0.8*QK),4);}
  for(const yd of [13,107])g.fillRect(X(MIDY)-5,Y(yd)-2,10,4);
  // yard numbers lie along the field like the real thing
  g.font=font(40); g.textAlign='center'; g.textBaseline='middle';
  for(let yd=20;yd<=100;yd+=10){
    const n=String(yd<=60?yd-10:110-yd);
    g.fillStyle='rgba(244,248,238,.92)';
    g.save(); g.translate(X(9),Y(yd)); g.rotate(Math.PI/2); g.fillText(n,0,0); g.restore();
    g.save(); g.translate(X(FW-9),Y(yd)); g.rotate(-Math.PI/2); g.fillText(n,0,0); g.restore();
  }
  for(const yd of [10,110])for(const yy of [0,FW]){g.fillStyle='#ff7a1a';g.fillRect(X(yy)-6,Y(yd)-6,12,12);}
  // midfield badge
  const mx=X(MIDY),my=Y(60);
  ell(g,mx,my,6.2*QK,5.4*QK,light(H.c2)); ell(g,mx,my,5.7*QK,4.9*QK,H.c1); ell(g,mx,my,5.2*QK,4.4*QK,light(H.c2)); ell(g,mx,my,4.95*QK,4.15*QK,H.c1);
  g.save(); g.translate(mx,my); g.scale(1,1.5);
  g.font=font(40); g.fillStyle='#fff'; g.fillText('HBCU',0,-12); g.font=font(20); g.fillText('BOWL',0,20);
  g.restore();
  // crowd texture for the stands
  const cc=document.createElement('canvas'); cc.width=96; cc.height=48; const q=cc.getContext('2d'); const r2=mulberry(5);
  q.fillStyle='#1b1a24'; q.fillRect(0,0,96,48);
  for(let y=0,row=0;y<48;y+=6,row++){q.fillStyle='#24232f';q.fillRect(0,y+5,96,1);
    for(let x=(row%2)*2;x<96;x+=4){const k=r2();if(k<0.07)continue;q.fillStyle=k<0.45?H.c1:k<0.7?light(H.c2):k<0.85?A.c1:'#e6e6e6';q.fillRect(x,y+2,3,3);q.fillStyle=SKINS[(r2()*6)|0];q.fillRect(x,y,3,2);}}
  crowdPat=bctx.createPattern(cc,'repeat');
  const cd=document.createElement('canvas'); cd.width=96; cd.height=48; const qd=cd.getContext('2d'); qd.drawImage(cc,0,0); qd.fillStyle='rgba(0,0,0,.35)'; qd.fillRect(0,0,96,48);
  crowdPatD=bctx.createPattern(cd,'repeat');
}
function drawSky3(){
  const hz=Math.max(0,C3.hz);
  const sky=ctx.createLinearGradient(0,0,0,hz+2); sky.addColorStop(0,'#060914'); sky.addColorStop(1,'#26324f');
  ctx.fillStyle=sky; ctx.fillRect(0,0,VW,hz+2);
  ctx.fillStyle='#2c5f24'; ctx.fillRect(0,Math.floor(hz),VW,VH-Math.floor(hz));
}
function drawGround3(){
  const top=Math.max(0,Math.ceil(C3.hz)+1);
  for(let r=top;r<VH;r++){
    const b=(C3.cy-(r+0.5))/C3.F,dz=-C3.sn+b*C3.cs; if(dz>=-0.001)continue;
    const t=-C3.h/dz,x=C3.x+t*(C3.cs+b*C3.sn);
    const tr=Math.floor((TX1-x)*QK); if(tr<0||tr>=tex3.height)continue;
    const k=C3.F/t,d0=C3.cx+(-PADL-C3.y)*k,d1=C3.cx+(FW+PADL-C3.y)*k;
    ctx.drawImage(tex3,0,tr,tex3.width,1,d0,r,d1-d0,1);
  }
  // light haze toward the far end
  const hz=Math.max(0,C3.hz),hg=ctx.createLinearGradient(0,hz,0,hz+(VH-hz)*0.3);
  hg.addColorStop(0,'rgba(30,40,70,.45)'); hg.addColorStop(1,'rgba(30,40,70,0)');
  ctx.fillStyle=hg; ctx.fillRect(0,hz,VW,(VH-hz)*0.3);
}
function poly3(pts,fill){
  const q=[];for(const p of pts){const s=P3(p[0],p[1],p[2]);if(!s)return false;q.push(s);}
  ctx.beginPath(); ctx.moveTo(q[0].sx,q[0].sy); for(let i=1;i<q.length;i++)ctx.lineTo(q[i].sx,q[i].sy); ctx.closePath();
  ctx.fillStyle=fill; ctx.fill(); return true;
}
function drawStands3(){
  const H=G.home,A=G.away,xn=Math.max(TX0-30,C3.x+1.5+60*C3.sn/Math.max(0.2,C3.cs)),xf=TX1+34,xu=TX1+48;
  const L=-PADL,R=FW+PADL,W=90;
  // far end: lower bowl, facade, upper deck
  poly3([[xu,L-W,30],[xu,R+W,30],[xu+40,R+W,64],[xu+40,L-W,64]],crowdPatD);
  poly3([[xf,L-W,24],[xf,R+W,24],[xu,R+W,30],[xu,L-W,30]],'#15141c');
  poly3([[xf-1,L-W,25],[xf-1,R+W,25],[xf-1,R+W,27.5],[xf-1,L-W,27.5]],H.c1);
  poly3([[TX1,L-W,0],[TX1,R+W,0],[xf,R+W,24],[xf,L-W,24]],crowdPatD);
  poly3([[TX1,L-W,0],[TX1,R+W,0],[TX1,R+W,1.5],[TX1,L-W,1.5]],H.c1);
  if(xn<xf){
    for(const sg of [-1,1]){
      const y0=sg<0?L:R,yo=d=>y0+sg*d;
      poly3([[xn,yo(48),30],[xu,yo(48),30],[xu,yo(88),64],[xn,yo(88),64]],crowdPat);
      poly3([[xn,yo(34),24],[xu,yo(34),24],[xu,yo(48),30],[xn,yo(48),30]],'#15141c');
      poly3([[xn,yo(34.5),25],[xu,yo(34.5),25],[xu,yo(34.5),27.5],[xn,yo(34.5),27.5]],sg<0?H.c1:A.c1);
      poly3([[xn,y0,1.4],[xf,y0,1.4],[xf,yo(34),24],[xn,yo(34),24]],crowdPat);
      poly3([[xn,y0,0],[xf,y0,0],[xf,y0,1.5],[xn,y0,1.5]],sg<0?H.c1:A.c1);
      poly3([[xn,y0,1.35],[xf,y0,1.35],[xf,y0,1.5],[xn,y0,1.5]],light(H.c2));
    }
  }
  // light towers
  for(const ly of [L-40,R+40]){const b=P3(xu+30,ly,40),t=P3(xu+30,ly,78);if(!b||!t)continue;const w=Math.max(2,t.k*1.2);ctx.fillStyle='#2a2a34';ctx.fillRect(Math.round(t.sx-w/8),Math.round(t.sy),Math.max(1,Math.round(w/4)),Math.round(b.sy-t.sy));ctx.fillStyle='#fffbe0';ctx.fillRect(Math.round(t.sx-w*3),Math.round(t.sy-w*1.4),Math.round(w*6),Math.round(w*1.6));const gl=ctx.createRadialGradient(t.sx,t.sy,0,t.sx,t.sy,w*14);gl.addColorStop(0,'rgba(255,250,210,.35)');gl.addColorStop(1,'rgba(255,250,210,0)');ctx.fillStyle=gl;ctx.fillRect(t.sx-w*14,t.sy-w*14,w*28,w*28);}
  // scoreboard above the far stands
  const a=P3(xu+30,MIDY-16,82),b=P3(xu+30,MIDY+16,68);
  if(a&&b&&b.sx-a.sx>24){
    const x=Math.round(a.sx),y=Math.round(a.sy),w=Math.round(b.sx-a.sx),h=Math.round(b.sy-a.sy);
    ctx.fillStyle='#333'; ctx.fillRect(x+w*0.45,y+h,w*0.1,Math.max(0,(P3(xu+30,MIDY,60)||{sy:y+h}).sy-y-h));
    ctx.fillStyle='#000'; ctx.fillRect(x-3,y-3,w+6,h+6); ctx.fillStyle='#0d1830'; ctx.fillRect(x,y,w,h);
    ctx.fillStyle=G.home.c1; ctx.fillRect(x,y,w,Math.max(2,h*0.18));
    if(w>110){const s=w>220?16:8;txt(`${G.home.id} ${G.score[0]}  ${G.away.id} ${G.score[1]}`,x+w/2,y+h*0.45,'#ffd23a','center',false,s);}
  }
  // goalposts
  for(const gx of [0,120]){
    const base=P3(gx,MIDY,0),cb=P3(gx,MIDY,3.3); if(!base||!cb)continue;
    const w=Math.max(2,Math.round(0.22*cb.k));
    ctx.strokeStyle='#e8c72a'; ctx.lineWidth=w; ctx.lineCap='butt';
    const l1=P3(gx,MIDY-3.1,3.3),l2=P3(gx,MIDY+3.1,3.3),u1=P3(gx,MIDY-3.1,10),u2=P3(gx,MIDY+3.1,10);
    ctx.beginPath(); ctx.moveTo(base.sx,base.sy); ctx.lineTo(cb.sx,cb.sy);
    if(l1&&l2){ctx.moveTo(l1.sx,l1.sy);ctx.lineTo(l2.sx,l2.sy);}
    if(l1&&u1){ctx.moveTo(l1.sx,l1.sy);ctx.lineTo(u1.sx,u1.sy);}
    if(l2&&u2){ctx.moveTo(l2.sx,l2.sy);ctx.lineTo(u2.sx,u2.sy);}
    ctx.stroke();
  }
}
/* thick line painted on the turf */
function gSeg(x1,y1,x2,y2,col,w){
  const L=Math.hypot(x2-x1,y2-y1)||1,n=Math.max(1,Math.ceil(L/2)),px=-(y2-y1)/L*w/2,py=(x2-x1)/L*w/2;
  for(let i=0;i<n;i++){
    const a=i/n,b=(i+1)/n,ax=x1+(x2-x1)*a,ay=y1+(y2-y1)*a,bx=x1+(x2-x1)*b,by=y1+(y2-y1)*b;
    poly3([[ax+px,ay+py,0],[bx+px,by+py,0],[bx-px,by-py,0],[ax-px,ay-py,0]],col);
  }
}
function gPoly(pts,col,end){
  for(let i=0;i<pts.length-1;i++)gSeg(pts[i].x,pts[i].y,pts[i+1].x,pts[i+1].y,col,0.4);
  const e=pts[pts.length-1],p=pts[pts.length-2]; if(!p)return;
  const L=Math.hypot(e.x-p.x,e.y-p.y)||1,ux=(e.x-p.x)/L,uy=(e.y-p.y)/L;
  if(end==='arrow')poly3([[e.x+ux*0.9,e.y+uy*0.9,0],[e.x-uy*0.8,e.y+ux*0.8,0],[e.x+uy*0.8,e.y-ux*0.8,0]],col);
  else if(end==='dot')poly3([[e.x-0.5,e.y-0.5,0],[e.x+0.5,e.y-0.5,0],[e.x+0.5,e.y+0.5,0],[e.x-0.5,e.y+0.5,0]],col);
}
function gRing(x,y,r,col,w){
  ctx.strokeStyle=col; ctx.lineWidth=w; ctx.beginPath(); let f=true;
  for(let i=0;i<=28;i++){const a=i/28*Math.PI*2,p=P3(x+Math.cos(a)*r,y+Math.sin(a)*r,0);if(!p){f=true;continue;}if(f){ctx.moveTo(p.sx,p.sy);f=false;}else ctx.lineTo(p.sx,p.sy);}
  ctx.stroke();
}
function routes3(){
  const P=G.play; if(!P)return;
  const pre=G.phase==='presnap',livePass=G.phase==='live'&&canThrow();
  if(!pre&&!livePass)return;
  const f=G.flip,lx=pre?losX():G.losAtSnap,by=G.ballY;
  for(const e0 of G.ents){
    if(e0.team!=='off'||OL.includes(e0.role))continue;
    const e=pre?Object.assign({},e0,spreadPos(e0)):e0;
    if(P.t==='pass'){
      let pts=null;
      if(pre&&P.r[e.role])pts=[{x:e.x,y:e.y},...P.r[e.role].map(([dx,dy])=>({x:e.x+dx,y:clamp(e.y+dy*f,0.8,FW-0.8)}))];
      else if(livePass&&e.mode==='route'&&e.route&&e.ri<e.route.length)pts=[{x:e.x,y:e.y},...e.route.slice(e.ri)];
      if(pts)gPoly(pts,'rgba(62,224,122,.85)','arrow');
      if(pre&&e.role==='QB')gPoly([{x:e.x,y:e.y},{x:lx+P.qb[0],y:clamp(by+P.qb[1]*f,2,FW-2)}],'rgba(255,255,255,.85)','dot');
    }else if(pre){
      if(e.role===P.c){
        const a={x:lx+P.aim[0],y:clamp(by+P.aim[1]*f,2,FW-2)};
        const m=P.c==='QB'?null:P.mesh?{x:lx+P.mesh[0],y:by+P.mesh[1]*f}:{x:lx-2.2,y:by+Math.sign(P.aim[1]||1)*f*0.9};
        gPoly([{x:e.x,y:e.y},...(m?[m]:[]),a,{x:a.x+6,y:a.y}],'rgba(255,201,58,.9)','arrow');
      }
      if(P.t==='option'&&e.role==='QB')gPoly([{x:e.x,y:e.y},{x:lx+P.keep[0],y:clamp(by+P.keep[1]*f,2,FW-2)}],'rgba(255,179,224,.9)','arrow');
    }
  }
}

/* ---------- players seen from behind (your team) and from the front (defense) ---------- */
function drawRigFB(g,view,C,pose,fr,ball){
  const cx=OX; let hy=OY-17,lift=[0,0],arm=[0,0],crouch=0;
  if(pose==='run'){lift=[[0,4,7,4][fr],[7,4,0,4][fr]];arm=[lift[1]*0.8,lift[0]*0.8];hy-=(fr%2)?1:0;}
  else if(pose==='stance')crouch=7; else if(pose==='ready'||pose==='block')crouch=3;
  else if(pose==='cheer')hy-=fr?4:0;
  hy+=crouch;
  const top=hy-14+Math.round(crouch*0.6),legX=crouch?4.6:3.6;
  for(const [i,dx] of [[0,-legX],[1,legX]]){
    const fy=OY-lift[i];
    limb(g,cx+dx*0.8,hy,cx+dx,fy-4,6,C.pants);
    limb(g,cx+dx,fy-5,cx+dx,fy-1,5,C.socks);
    g.fillStyle=C.shoe; g.fillRect(Math.round(cx+dx-3),fy-1,6,3);
  }
  const armPts=side=>{
    const sx=cx+side*9,sy=top+2;
    if(pose==='cheer')return[[sx,sy],[sx+side*2,sy-7],[sx+side*1,sy-14]];
    if(pose==='block')return[[sx,sy],[sx-side*1,sy+5],[cx+side*4,sy+7]];
    if(pose==='stance'&&side>0)return[[sx,sy],[sx+2,sy+8],[sx+2,OY-2]];
    if(view==='back'&&side>0&&pose==='throw')return[[sx,sy],[sx+3,sy-6],[sx+1,sy-12]];
    if(view==='back'&&side>0&&pose==='release')return[[sx,sy],[sx+1,sy-6],[sx-3,sy-10]];
    const a=side<0?arm[0]:arm[1];
    return[[sx,sy],[sx+side*1.5,sy+7-a*0.5],[sx+side*1.5,sy+12-a*1.2]];
  };
  const drawArm=(p,dark)=>{limbA(g,p[0],p[1],5,shade(C.sleeve,dark));limbA(g,p[1],p[2],4,shade(C.fore,dark));g.fillStyle=shade(C.hand,dark);g.fillRect(Math.round(p[2][0]-2),Math.round(p[2][1]-2),4,4);};
  if(view==='back'&&pose==='block'){drawArm(armPts(-1),-0.3);drawArm(armPts(1),-0.3);}
  g.fillStyle=C.pants; g.fillRect(cx-7,hy-3,14,5);
  g.fillStyle=C.jersey; g.fillRect(cx-7,top,14,hy-2-top); g.fillRect(cx-9,top,18,6);
  g.fillStyle=shade(C.jersey,-0.32); g.fillRect(cx-9,top,2,6); g.fillRect(cx-7,top+6,2,Math.max(1,hy-8-top));
  g.fillStyle=shade(C.jersey,0.3); g.fillRect(cx+6,top+6,1,Math.max(1,hy-8-top));
  g.fillStyle=C.trim; g.fillRect(cx-9,top+4,4,1); g.fillRect(cx+5,top+4,4,1);
  const n=String(C.num);
  if(view==='back'){
    let ox=cx-(n.length*8-2)/2;
    for(const ch of n){const d=DIG[ch];for(let i=0;i<15;i++)if(d[i]==='1'){g.fillStyle=C.trim;g.fillRect(Math.round(ox+(i%3)*2),top+5+((i/3)|0)*2,2,2);}ox+=8;}
  }else tinyNum(g,n,cx+0.5,top+6,C.trim);
  if(!(view==='back'&&pose==='block')){drawArm(armPts(-1),view==='back'?0:-0.15);drawArm(armPts(1),0);}
  const hx=cx,hyH=top-6;
  ell(g,hx,hyH,6.5,6.5,shade(C.helmet,-0.35)); ell(g,hx,hyH-0.5,6,6,C.helmet);
  g.fillStyle=shade(C.helmet,0.4); g.fillRect(hx-3,hyH-5,3,1);
  g.fillStyle=C.stripe; g.fillRect(hx-1,hyH-6,3,view==='back'?12:4);
  if(view==='front'){
    g.fillStyle=C.skin; g.fillRect(hx-3,hyH-1,7,5);
    g.fillStyle='#111'; g.fillRect(hx-2,hyH,1,1); g.fillRect(hx+2,hyH,1,1);
    g.fillStyle='#cfcfcf'; g.fillRect(hx-4,hyH+1,9,1); g.fillRect(hx-4,hyH+3,9,1); g.fillRect(hx,hyH+1,1,4);
  }else{g.fillStyle=shade(C.helmet,-0.45);g.fillRect(hx-4,hyH+4,9,2);}
  if(ball){const p=pose==='throw'&&view==='back'?armPts(1)[2]:[cx+(view==='back'?8:-8),top+9];football(g,p[0],p[1]-(pose==='throw'?2:0));}
}
function getSpriteFB(view,C,palKey,pose,fr,outline,ball){
  const key='fb|'+view+'|'+palKey+'|'+pose+'|'+fr+'|'+(outline||'')+'|'+(ball?1:0);
  let c=SPR.get(key); if(c)return c;
  const a=document.createElement('canvas'); a.width=SPW; a.height=SPH;
  drawRigFB(a.getContext('2d'),view,C,pose,fr,ball);
  const b=document.createElement('canvas'); b.width=SPW; b.height=SPH; const bg=b.getContext('2d');
  bg.drawImage(silhouette(a,'#121212'),0,0); bg.drawImage(a,0,0);
  c=document.createElement('canvas'); c.width=SPW; c.height=SPH; const g=c.getContext('2d');
  if(outline)g.drawImage(silhouette(b,outline),0,0);
  g.drawImage(b,0,0);
  SPR.set(key,c); return c;
}
function spr3(e){
  const side=e.team==='def'?'away':'home',T=side==='home'?G.home:G.away;
  const [pose,fr]=poseFor(e);
  const live=G.phase==='presnap'||G.phase==='live'||G.phase==='dead';
  const outline=live&&e.team==='off'&&!e.down&&(e===G.carrier||e.star||(canThrow()&&e.mode==='route'))?'#ffe14d':null;
  const hasBall=e===G.holder&&!G.ball.air&&(G.phase==='live'||G.phase==='dead');
  const C=palPlayer(T,side,e.sk,e.num),pk=side+T.id+e.sk+'-'+e.num;
  if(pose==='down')return{c:getSprite('player',C,pk,'down',0,e.vy<0,null,false),down:true};
  if(pose==='dive')return{c:getSprite('player',C,pk,'dive',0,e.vy<0,outline,hasBall)};
  const sp=Math.hypot(e.vx,e.vy);
  if(pose==='run'&&Math.abs(e.vy)>Math.abs(e.vx)*1.2)return{c:getSprite('player',C,pk,'run',Math.floor(e.anim*1.7)%8,e.vy<0,outline,hasBall)};
  const view=pose==='run'&&sp>0.5?(e.vx>0?'back':'front'):(e.team==='off'?'back':'front');
  const fp=['run','stance','ready','block','throw','release','cheer'].includes(pose)?pose:'stand';
  return{c:getSpriteFB(view,C,pk,fp,fp==='run'?Math.floor(e.anim*1.7)%4:fr,outline,hasBall)};
}
function blit3(c,p,down){
  const s=p.k/SPY;
  ctx.fillStyle='rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(p.sx,p.sy,0.55*p.k,0.55*p.k*clamp(C3.h/p.d,0.14,0.6),0,0,Math.PI*2); ctx.fill();
  ctx.imageSmoothingEnabled=s<0.9;
  if(down)ctx.drawImage(c,Math.round(p.sx-c.width/2*s),Math.round(p.sy-(c.height-8)*s),Math.round(c.width*s),Math.round(c.height*s));
  else ctx.drawImage(c,Math.round(p.sx-OX*s),Math.round(p.sy-OY*s),Math.round(SPW*s),Math.round(SPH*s));
  ctx.imageSmoothingEnabled=false;
}
/* ================= OVERHEAD VIEW (optional camera) =================
   Pre-snap: players drawn as playbook circles with position letters. After the snap: top-down pixel players that turn to face where they run. */
const OVH_L={qb:{back:16,h:18,look:4,lat:0.4,off:0},chase:{back:15,h:17,look:4,lat:0.6,off:0}};
const OVH_P={qb:{back:9,h:14.5,look:0.5,lat:0.8,off:0},chase:{back:8,h:13,look:1,lat:0.9,off:0}};
const TOPART=[
 "....HHHHH....",
 "...HHHMHHH...",
 "...HHHMHHH...",
 ".SJJHHHHHJJS.",
 "SSJJJJJJJJJSS",
 "SJJJJJJJJJJJS",
 ".JJJJJJJJJJJ.",
 "..JJJJJJJJJ..",
 "...PPP.PPP...",
 "...PP...PP...",
 "...KK...KK..."];
const TOPART2=[
 "....HHHHH....",
 "...HHHMHHH...",
 "...HHHMHHH...",
 ".SJJHHHHHJJS.",
 "SSJJJJJJJJJSS",
 "SJJJJJJJJJJJS",
 ".JJJJJJJJJJJ.",
 "..JJJJJJJJJ..",
 "...PPP.PPP...",
 "..PP.....PP..",
 "..KK.....KK.."];
const topCache={};
function topSprite(e,fr){
  const side=e.team==='def'?'away':'home',T=side==='home'?G.home:G.away,C=palPlayer(T,side,e.sk,e.num);
  const key=side+T.id+e.sk+fr;
  if(topCache[key])return topCache[key];
  const art=fr?TOPART2:TOPART,w=art[0].length,h=art.length,c=document.createElement('canvas');c.width=w+2;c.height=h+2;
  const g=c.getContext('2d'),col={H:C.helmet,M:C.stripe,S:C.skin,J:C.jersey,P:C.pants,K:'#151515'};
  const filled=(x,y)=>y>=0&&y<h&&x>=0&&x<w&&art[y][x]!=='.';
  g.fillStyle='#101010';
  for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++)if(!filled(x,y)&&(filled(x+1,y)||filled(x-1,y)||filled(x,y+1)||filled(x,y-1)))g.fillRect(x+1,y+1,1,1);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const ch=art[y][x];if(ch!=='.'){g.fillStyle=col[ch];g.fillRect(x+1,y+1,1,1);}}
  return topCache[key]=c;
}
function posTags(){
  const tags=new Map(),OFFT={LT:'T',LG:'G',C:'C',RG:'G',RT:'T',QB:'QB',FB:'F',HB:'H',RB:'RB',TB:'RB',TE:'Y',TE1:'Y',TE2:'U',X:'X',Z:'Z',H:'H',SL:'S',SE:'X',WB:'W',W1:'W',W2:'W',Y:'Y'};
  const f=G.flip||1,byY=a=>a.slice().sort((p,q)=>(p.y-q.y)*f);
  const PL=Object.assign({},(FORMS[G.form]&&FORMS[G.form].lbl)||{},(G.play&&G.play.lbl)||{});
  for(const e of G.ents)if(e.team==='off')tags.set(e,PL[e.role]||OFFT[e.role]||e.role);
  const dl=byY(G.ents.filter(e=>e.role==='DL')),lb=byY(G.ents.filter(e=>e.role==='LB')),sf=byY(G.ents.filter(e=>e.role==='S'));
  dl.forEach((e,i)=>tags.set(e,(i===0||i===dl.length-1)?'E':dl.length===3&&i===1?'N':'T'));
  lb.forEach((e,i)=>tags.set(e,lb.length===3?['W','M','S'][i]:lb.length===2?['W','M'][i]:'M'));
  sf.forEach((e,i)=>tags.set(e,sf.length===2?['SS','FS'][i]:'FS'));
  for(const e of G.ents)if(!tags.has(e))tags.set(e,e.role);
  return tags;
}
// Overhead pre-snap only: spread the players out a little so circles don't touch (display only, the play itself is unchanged)
function spreadPos(e){
  return{x:e.x,y:e.y};
  const L=losX(),d=e.y-G.ballY,ad=Math.abs(d),nd=Math.sign(d)*(ad<4?ad*1.4:ad<10?ad+1.6*(1-(ad-4)/6):ad);
  const dx=e.team==='def'?(e.x-L<3?0.45:0.2):(e.x<L-1.5?-0.3:0);
  return{x:e.x+dx,y:G.ballY+nd};
}
function drawTopCircle(e,p,tag){
  const side=e.team==='def'?'away':'home',T=side==='home'?G.home:G.away,r=Math.max(8,0.62*p.k);
  const x=Math.round(p.sx),y=Math.round(p.sy);
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.arc(x+2,y+3,r,0,Math.PI*2);ctx.fill();
  const fill=e.team==='off'?T.c1:'#f4f4f4',rim=e.team==='off'?light(T.c2):T.c1;
  ctx.fillStyle=fill;ctx.strokeStyle=rim;ctx.lineWidth=Math.max(2,r*0.22);
  if(e.role==='C'){ctx.fillRect(x-r,y-r,2*r,2*r);ctx.strokeRect(x-r,y-r,2*r,2*r);}
  else{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.stroke();}
  const fs=Math.max(7,Math.round(r*(tag.length>1?0.7:1.0)));
  ctx.font=`${fs}px "Press Start 2P", monospace`;ctx.textAlign='center';ctx.textBaseline='middle';
  const ink=e.team==='off'?(T.c1.toUpperCase()==='#FFFFFF'?'#111':'#fff'):T.c1;
  ctx.fillStyle=ink;ctx.fillText(tag,x+1,y+1);
  ctx.textBaseline='top';
}
function drawTopPlayer(e,p){
  const sp=Math.hypot(e.vx,e.vy);
  if(sp>0.4)e.face=Math.atan2(e.vy,e.vx);
  if(e.face==null)e.face=e.team==='def'?Math.PI:0;
  const ang=Math.round(e.face/(Math.PI/4))*(Math.PI/4);
  const fr=sp>0.5&&!e.down?Math.floor(e.anim*1.7)%2:0;
  const c=topSprite(e,fr),s=Math.max(0.8,1.75*p.k/c.width);
  const x=Math.round(p.sx),y=Math.round(p.sy);
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x+2,y+3,c.width*s*0.45,c.height*s*0.42,0,0,Math.PI*2);ctx.fill();
  const live=G.phase==='live'||G.phase==='dead';
  if(live&&e.team==='off'&&!e.down&&(e===G.carrier||(canThrow()&&e.mode==='route'))){ctx.strokeStyle='#ffe14d';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,c.width*s*0.62,0,Math.PI*2);ctx.stroke();}
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);
  if(e.down){ctx.globalAlpha=0.85;ctx.scale(1,1.25);}
  else if(e.diveT>0)ctx.scale(1,1.45);
  ctx.drawImage(c,Math.round(-c.width*s/2),Math.round(-c.height*s/2),Math.round(c.width*s),Math.round(c.height*s));
  if(e===G.holder&&!G.ball.air&&live){ctx.fillStyle='#7a3e12';ctx.strokeStyle='#2a1406';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,-c.height*s*0.38,s*2.2,s*1.4,0,0,Math.PI*2);ctx.fill();ctx.stroke();}
  ctx.restore();
}
/* ================= PLAYER FIGURES (both views) =================
   Each player is a small 3D skeleton (feet, knees, hips, shoulders, elbows, hands, helmet) posed for what he is doing,
   then projected through the camera. Works for any camera angle: Classic sees them standing tall, Overhead sees them from above. */
const FG={thigh:0.5,shin:0.48,uarm:0.32,farm:0.32,torso:0.56,neck:0.27};
function figLerp(a,b,t){const L=(x,y)=>x+(y-x)*t,LV=(p,q)=>[L(p[0],q[0]),L(p[1],q[1]),L(p[2],q[2])];
  return{hz:L(a.hz,b.hz),pitch:L(a.pitch,b.pitch),roll:L(a.roll||0,b.roll||0),feet:[LV(a.feet[0],b.feet[0]),LV(a.feet[1],b.feet[1])],hands:[LV(a.hands[0],b.hands[0]),LV(a.hands[1],b.hands[1])],ballHand:b.ballHand};}
function figFace(e){
  const sp=Math.hypot(e.vx,e.vy); let tgt=e.fa;
  if(G.phase==='presnap'||(G.phase==='motion'&&sp<0.5))tgt=e.team==='def'?Math.PI:0;
  if(e===G.qb&&G.aiming&&G.phase==='live'){try{const a=aimInfo();tgt=Math.atan2(a.y-e.y,a.x-e.x);}catch(_){}}
  else if(sp>0.4&&!e.down)tgt=Math.atan2(e.vy,e.vx);
  if(tgt==null)tgt=e.team==='def'?Math.PI:0;
  if(e.fa==null){e.fa=tgt;e.turn=0;e.faT=G.time;}
  let d=tgt-e.fa; while(d>Math.PI)d-=2*Math.PI; while(d<-Math.PI)d+=2*Math.PI;
  const dt=clamp(G.time-(e.faT??G.time),0,0.1); e.faT=G.time;
  const k=Math.min(1,dt*11),step=d*k; e.fa+=step;
  e.turn=(e.turn||0)*0.82+(dt>0?step/dt:0)*0.18;
  return e.fa;
}
function figPoseOf(e){
  const sp=Math.hypot(e.vx,e.vy),live=G.phase==='live',ph=e.anim*1.7;
  const S={hz:0.98,pitch:0.05,roll:0,feet:[[0,-0.14,0],[0,0.14,0]],hands:[[0.04,-0.33,0.95],[0.04,0.33,0.95]]};
  const run=(s)=>{const sw=Math.sin(ph),cw=Math.cos(ph),st=0.5*s,lf=0.28*s;
    return{hz:0.95-0.05*s+Math.abs(sw)*0.03,pitch:0.14+0.2*s,roll:0,
      feet:[[sw*st,-0.12,Math.max(0,cw)*lf],[-sw*st,0.12,Math.max(0,-cw)*lf]],
      hands:[[0.12-sw*0.34*s,-0.3,1.02+Math.max(0,-sw)*0.18*s],[0.12+sw*0.34*s,0.3,1.02+Math.max(0,sw)*0.18*s]]};};
  // lying on the turf, blended in over a third of a second after the whistle
  if(e.down){
    if(e.downAt==null){e.downAt=G.time;e.preDown=e.lastPose||S;}
    const t=clamp((G.time-e.downAt)/0.35,0,1),ease=t*t*(3-2*t);
    const lie={hz:0.2,pitch:1.48,roll:0,feet:[[-0.95,-0.16,0.08],[-0.9,0.2,0.12]],hands:[[0.95,-0.3,0.12],[0.9,0.3,0.12]]};
    return figLerp(e.preDown,lie,ease);
  }
  e.downAt=null;
  let P;
  if(e.diveT>0)P={hz:0.5,pitch:1.32,roll:0,feet:[[-0.95,-0.12,0.35],[-0.85,0.14,0.45]],hands:[[1.02,-0.16,0.55],[1.02,0.16,0.6]]};
  else if((G.phase==='dead'||G.phase==='resolving')&&G.res&&G.res.type==='td'&&e===G.holder){const b=Math.sin(G.time*12)*0.08;P=Object.assign({},S,{hands:[[0.05,-0.34,2.15+b],[0.05,0.34,2.15-b]]});}
  else if(G.phase==='presnap'||(G.phase==='motion'&&sp<0.5)){
    if(OL.includes(e.role)||e.role==='DL')P={hz:0.64,pitch:1.28,roll:0,feet:[[-0.3,-0.24,0],[-0.48,0.24,0]],hands:[[0.42,-0.24,0.45],[0.62,0.14,0.14]]};
    else if(e===G.qb)P={hz:0.9,pitch:0.32,roll:0,feet:[[-0.05,-0.2,0],[-0.05,0.2,0]],hands:[[0.38,-0.08,0.92],[0.38,0.08,0.92]]};
    else if(['LB','CB','S'].includes(e.role))P={hz:0.84,pitch:0.38,roll:0,feet:[[-0.05,-0.24,0],[-0.05,0.24,0]],hands:[[0.32,-0.25,1.0],[0.32,0.25,1.0]]};
    else if(['FB','HB','RB','TB'].includes(e.role))P={hz:0.82,pitch:0.42,roll:0,feet:[[-0.05,-0.22,0],[-0.05,0.22,0]],hands:[[0.25,-0.2,0.82],[0.25,0.2,0.82]]};
    else P={hz:0.9,pitch:0.3,roll:0,feet:[[0.18,-0.12,0],[-0.22,0.12,0]],hands:[[0.2,-0.3,1.0],[0.1,0.3,0.95]]};
  }
  else if(e===G.qb&&live&&!G.carrier&&G.aiming)P={hz:0.95,pitch:0.04,roll:0,feet:[[0.24,-0.14,0],[-0.22,0.16,0]],hands:[[0.32,-0.12,1.42],[-0.28,0.32,1.88]],ballHand:1};
  else if(e===G.qb&&live&&!G.carrier&&G.throwT!=null&&G.t-G.throwT<0.35)P={hz:0.93,pitch:0.3,roll:0,feet:[[0.3,-0.14,0],[-0.25,0.16,0.08]],hands:[[-0.12,-0.32,1.0],[0.5,0.08,1.6]]};
  else if(live&&((e.team==='def'&&e.engFrame===G.frame)||(e.team==='off'&&e.blockT&&!e.blockT.down&&dist(e,e.blockT)<1.4))){
    const w=Math.sin(G.time*9+e.sk)*0.06;
    P={hz:0.8,pitch:0.6,roll:0,feet:[[0.12+w,-0.26,0],[-0.18-w,0.26,0]],hands:[[0.52,-0.17,1.22+w],[0.52,0.17,1.22-w]]};
  }
  else{
    const s=clamp(sp/7,0.35,1);
    P=sp>0.5?run(s):S;
    const H=G.holder,b=G.ball;
    // receivers (and the defenders on them) reach for a ball that is coming their way
    if(b.air&&live&&b.tx!=null&&Math.hypot(e.x-b.tx,e.y-b.ty)<2.6&&Math.hypot(b.x-b.tx,b.y-b.ty)<9){
      const up=b.z>2.2?2.15:1.6;P=Object.assign({},P,{pitch:P.pitch*0.5,hands:[[0.34,-0.14,up],[0.34,0.14,up]]});}
    // a defender closing on the ball carrier opens his arms to wrap him up
    else if(live&&e.team==='def'&&H&&!b.air&&e.stun<=0&&dist(e,H)<1.7){P=Object.assign({},P,{pitch:0.55,hz:P.hz-0.06,hands:[[0.55,-0.32,1.15],[0.55,0.32,1.15]]});}
    // ball carrier tucks the ball
    else if(e===H&&!b.air&&(live||G.phase==='dead'))P=Object.assign({},P,{hands:[P.hands[0],[0.22,0.16,1.2]],ballHand:1});
    // leaning into cuts and jukes
    let roll=clamp((e.turn||0)*0.05,-0.3,0.3);
    if(e.jukeT>0){const fa=e.fa||0;roll=clamp(roll+0.5*Math.sign(e.jukeDir||1)*Math.cos(fa),-0.55,0.55);}
    if(sp>0.5)P=Object.assign({},P,{roll});
  }
  e.lastPose=P; return P;
}
function figIK(h,f,L1,L2,bend){
  let dx=f[0]-h[0],dy=f[1]-h[1],dz=f[2]-h[2],D=Math.hypot(dx,dy,dz)||1e-4;
  const Dc=Math.min(D,L1+L2-0.002); const ux=dx/D,uy=dy/D,uz=dz/D;
  let wx=bend[0],wy=bend[1],wz=bend[2]; const dp=wx*ux+wy*uy+wz*uz; wx-=dp*ux;wy-=dp*uy;wz-=dp*uz;
  let wl=Math.hypot(wx,wy,wz); if(wl<1e-4){wx=0;wy=0;wz=1;wl=1;} wx/=wl;wy/=wl;wz/=wl;
  const a=(L1*L1-L2*L2+Dc*Dc)/(2*Dc),hh=Math.sqrt(Math.max(0,L1*L1-a*a));
  return[h[0]+ux*a+wx*hh,h[1]+uy*a+wy*hh,h[2]+uz*a+wz*hh];
}
function figTag(e,q,tag){
  const side=e.team==='def'?'away':'home',T=side==='home'?G.home:G.away,fs=Math.max(7,Math.min(11,Math.round(q.k*0.32)));
  ctx.font=`${fs}px "Press Start 2P", monospace`;const w=ctx.measureText(tag).width+6,x=Math.round(q.sx-w/2),y=Math.round(q.sy-fs-6);
  ctx.fillStyle=e.team==='off'?T.c1:'#f4f4f4';ctx.fillRect(x,y,w,fs+5);ctx.strokeStyle=e.team==='off'?light(T.c2):T.c1;ctx.lineWidth=1.5;ctx.strokeRect(x+0.5,y+0.5,w-1,fs+4);
  ctx.fillStyle=e.team==='off'?(T.c1.toUpperCase()==='#FFFFFF'?'#111':'#fff'):T.c1;ctx.textAlign='center';ctx.textBaseline='top';ctx.fillText(tag,x+w/2+0.5,y+3);
}
function drawFig(e,p){
  const side=e.team==='def'?'away':'home',T=side==='home'?G.home:G.away,C=palPlayer(T,side,e.sk,e.num);
  const fa=figFace(e),P=figPoseOf(e),fx=Math.cos(fa),fy=Math.sin(fa),rx=-fy,ry=fx;
  // local (forward, right, up) -> projected screen point
  const FS=isOverhead()?1.5:1.4;
  const W=(a,b,z)=>P3(e.x+(a*fx+b*rx)*FS,e.y+(a*fy+b*ry)*FS,z*FS);
  const cp=Math.cos(P.pitch),sp=Math.sin(P.pitch),cr=Math.cos(P.roll),sr=Math.sin(P.roll);
  const pel=[0,P.feet[0][1]*0+0,P.hz],spine=[sp*cr,sr,cp*cr];
  const shc=[pel[0]+spine[0]*FG.torso,pel[1]+spine[1]*FG.torso,pel[2]+spine[2]*FG.torso];
  const head=[shc[0]+spine[0]*FG.neck,shc[1]+spine[1]*FG.neck,shc[2]+spine[2]*FG.neck];
  const hipL=[pel[0],-0.15,pel[2]],hipR=[pel[0],0.15,pel[2]],shL=[shc[0],shc[1]-0.27,shc[2]],shR=[shc[0],shc[1]+0.27,shc[2]];
  // hands are given relative to the pelvis height of a standing player; follow the torso when it leans
  const hand=h=>h;
  const fL=P.feet[0],fR=P.feet[1],hL=hand(P.hands[0],-1),hR=hand(P.hands[1],1);
  const kL=figIK(hipL,fL,FG.thigh,FG.shin,[1,-0.1,0]),kR=figIK(hipR,fR,FG.thigh,FG.shin,[1,0.1,0]);
  const eL=figIK(shL,hL,FG.uarm,FG.farm,[-0.7,-0.6,-0.3]),eR=figIK(shR,hR,FG.uarm,FG.farm,[-0.7,0.6,-0.3]);
  const Q={};for(const [n,v] of Object.entries({pel,shc,head,hipL,hipR,shL,shR,fL,fR,hL,hR,kL,kR,eL,eR})){const q=W(v[0],v[1],v[2]);if(!q)return;Q[n]=q;}
  const k=p.k*FS,OUT='rgba(10,10,10,.85)';
  const seg=(a,b,w,col)=>{ctx.strokeStyle=OUT;ctx.lineWidth=w*k+2;ctx.beginPath();ctx.moveTo(a.sx,a.sy);ctx.lineTo(b.sx,b.sy);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=w*k;ctx.beginPath();ctx.moveTo(a.sx,a.sy);ctx.lineTo(b.sx,b.sy);ctx.stroke();};
  const dot=(a,r,col)=>{ctx.fillStyle=OUT;ctx.beginPath();ctx.arc(a.sx,a.sy,r*k+1,0,7);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(a.sx,a.sy,r*k,0,7);ctx.fill();};
  ctx.lineCap='round';ctx.lineJoin='round';
  // shadow, stretched away from the light
  const sh=W(-0.1,0.22,0),fl=clamp(C3.h/p.d,0.18,0.9);
  if(sh){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(sh.sx,sh.sy,0.42*k,(P.hz<0.4?0.75:0.42)*k*fl,0,0,7);ctx.fill();}
  // ring under the player you control or can throw to
  const liveish=G.phase==='presnap'||G.phase==='live'||G.phase==='dead';
  if(liveish&&e.team==='off'&&!e.down&&(e===G.carrier||(canThrow()&&e.mode==='route'))){ctx.strokeStyle='#ffe14d';ctx.lineWidth=Math.max(2,0.07*k);ctx.beginPath();ctx.ellipse(p.sx,p.sy,0.5*k,0.5*k*fl,0,0,7);ctx.stroke();}
  const leg=(h,kn,f)=>{seg(h,kn,0.19,C.pants);seg(kn,f,0.14,C.socks);ctx.fillStyle=C.shoe;ctx.beginPath();ctx.arc(f.sx,f.sy,Math.max(1.5,0.085*k),0,7);ctx.fill();};
  const arm=(s,el,h)=>{seg(s,el,0.14,C.sleeve);seg(el,h,0.11,C.fore);dot(h,0.06,C.hand);};
  // which side is nearer the camera (smaller depth): draw the far side first
  const farLeft=Q.shL.d>Q.shR.d, torsoD=Q.shc.d;
  const legs=farLeft?[['hipL','kL','fL'],['hipR','kR','fR']]:[['hipR','kR','fR'],['hipL','kL','fL']];
  const arms=farLeft?[['shL','eL','hL'],['shR','eR','hR']]:[['shR','eR','hR'],['shL','eL','hL']];
  const behind=a=>Q[a[2]].d>torsoD+0.08;
  for(const a of arms)if(behind(a))arm(Q[a[0]],Q[a[1]],Q[a[2]]);
  for(const l of legs)leg(Q[l[0]],Q[l[1]],Q[l[2]]);
  // torso: a thick spine for volume, the jersey panel on top, shoulder pads across the top
  seg(Q.pel,Q.shc,0.28,C.jersey);
  ctx.fillStyle=C.jersey;ctx.strokeStyle=OUT;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(Q.shL.sx,Q.shL.sy);ctx.lineTo(Q.shR.sx,Q.shR.sy);ctx.lineTo(Q.hipR.sx,Q.hipR.sy);ctx.lineTo(Q.hipL.sx,Q.hipL.sy);ctx.closePath();ctx.fill();ctx.stroke();
  seg(Q.shL,Q.shR,0.24,C.jersey);
  ctx.strokeStyle=C.trim;ctx.lineWidth=Math.max(1,0.05*k);ctx.beginPath();ctx.moveTo(Q.hipL.sx,Q.hipL.sy);ctx.lineTo(Q.hipR.sx,Q.hipR.sy);ctx.stroke();
  // number on the back or the front, squeezed as he turns
  const fc=fx*Math.cos(0)+0; const vis=Math.abs(fc);
  if(vis>0.3&&k>7&&P.pitch<1.3){const m=W(spine[0]*FG.torso*0.5-fc*0.12,spine[1]*FG.torso*0.5,pel[2]+spine[2]*FG.torso*0.52);
    if(m){ctx.save();ctx.translate(m.sx,m.sy);ctx.scale(vis,clamp(0.55+Math.abs(Q.shc.sy-Q.pel.sy)/(0.6*k),0.4,1));ctx.font=`900 ${Math.max(6,0.3*k)|0}px "Arial Black",Arial,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=Math.max(1.5,0.05*k);ctx.strokeStyle=side==='home'?shade(T.c1,-0.5):light(T.c2)==='#ffffff'?'#222':shade(T.c1,-0.3);ctx.strokeText(e.num,0,0);ctx.fillStyle=side==='home'?light(T.c2):T.c1;ctx.fillText(e.num,0,0);ctx.restore();}}
  for(const a of arms)if(!behind(a))arm(Q[a[0]],Q[a[1]],Q[a[2]]);
  // helmet with stripe, shine and (when he faces you) a face mask
  const hr=0.16*k,hx=Q.head.sx,hy=Q.head.sy;
  ctx.fillStyle=OUT;ctx.beginPath();ctx.arc(hx,hy,hr+1.2,0,7);ctx.fill();ctx.fillStyle=C.helmet;ctx.beginPath();ctx.arc(hx,hy,hr,0,7);ctx.fill();
  const a0=W(head[0]-0.15*spine[0]+(-0.12),head[1],head[2]+0.08),a1=W(head[0]+0.13,head[1],head[2]+0.1);
  if(a0&&a1){ctx.save();ctx.beginPath();ctx.arc(hx,hy,hr,0,7);ctx.clip();ctx.strokeStyle=C.stripe;ctx.lineWidth=Math.max(1,0.05*k);ctx.beginPath();ctx.moveTo(a0.sx,a0.sy);ctx.lineTo(a1.sx,a1.sy);ctx.stroke();ctx.restore();}
  ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(hx-hr*0.35,hy-hr*0.4,hr*0.32,0,7);ctx.fill();
  if(fx<0.2){const fm=W(head[0]+0.15,head[1],head[2]-0.04);if(fm){ctx.strokeStyle='#d6d6d6';ctx.lineWidth=Math.max(1,0.03*k);for(const o of [-0.03,0.03]){ctx.beginPath();ctx.moveTo(fm.sx-hr*0.55,fm.sy+o*k);ctx.lineTo(fm.sx+hr*0.55,fm.sy+o*k);ctx.stroke();}}}
  // the football
  const hasBall=e===G.holder&&!G.ball.air&&(G.phase==='live'||G.phase==='dead');
  if(hasBall){const bh=P.ballHand===1?Q.hR:Q.hL;ctx.fillStyle='#2a1406';ctx.beginPath();ctx.ellipse(bh.sx,bh.sy,0.15*k+1,0.1*k+1,-0.4,0,7);ctx.fill();ctx.fillStyle='#7a3e12';ctx.beginPath();ctx.ellipse(bh.sx,bh.sy,0.15*k,0.1*k,-0.4,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(bh.sx-0.05*k,bh.sy);ctx.lineTo(bh.sx+0.05*k,bh.sy);ctx.stroke();}
}

// how open a receiver is: yards to the nearest defender
function sepOf(r){let m=1e9;for(const d of G.ents)if(d.team==='def'&&!d.down)m=Math.min(m,Math.hypot(d.x-r.x,d.y-r.y));return m;}
function openness(r){const m=sepOf(r);return m>3.2?'#3ee07a':m>1.6?'#ffd23a':'#ff5a5a';}
function bestOpen(){let b=null,bs=3.2;for(const r of G.routeRecs){const v=sepOf(r)+Math.max(0,r.x-G.losAtSnap)*0.02;if(v>bs){bs=v;b=r;}}return b;}
function drawOpenTag(e,hp){
  const m=sepOf(e),lvl=m>3.2?['OPEN','#3ee07a']:m>1.6?['TIGHT','#ffd23a']:['COVERED','#ff5a5a'];
  ctx.font='8px "Press Start 2P", monospace'; const w=Math.round(ctx.measureText(lvl[0]).width)+8, x=Math.round(hp.sx-w/2), y=Math.round(hp.sy-34);
  ctx.fillStyle='#000'; ctx.fillRect(x-1,y-1,w+2,14); ctx.fillStyle=lvl[1]; ctx.fillRect(x,y,w,12);
  txt(lvl[0],hp.sx,y+2,'#000','center',false,8);
}
function drawBestArrow(e,hp){
  const t=G.time*6, bob=Math.round(Math.sin(t)*4), x=Math.round(hp.sx), y=Math.round(hp.sy-30+bob);
  ctx.fillStyle='#000'; for(let k=0;k<11;k++)ctx.fillRect(x-12+k+1,y+k+1,24-2*k,1);
  ctx.fillStyle='#ffd23a'; for(let k=0;k<11;k++)ctx.fillRect(x-12+k,y+k,24-2*k,1);
  txt('OPEN!',x,y-20,'#ffd23a','center',true,8);
}

/* ---------- passing in 3D: tap a receiver to throw ---------- */
function aimOrigin3(){const q=G.qb;return P3(q.x,q.y,0)||{sx:VW/2,sy:VH};}
function aimInfo3(){
  const q=G.qb,o=aimOrigin3();
  const tx=o.sx+(ptr.sx-ptr.x)*AIM3, ty=Math.max(C3.hz+4,o.sy+(ptr.sy-ptr.y)*AIM3);
  const g=U3(tx,ty)||{x:q.x+55,y:q.y};
  const raw={x:clamp(g.x,q.x-4,q.x+62),y:clamp(g.y,-3,FW+3)};
  let best=null,bd=VW*0.12,bp=null;
  for(const r of G.routeRecs){
    let p=projectRecv(r,flightT(q,raw)); p=projectRecv(r,flightT(q,p));
    const s=P3(p.x,p.y,0); if(!s)continue;
    const d=Math.hypot(s.sx-tx,(s.sy-ty)*1.4)-(r===G.aimLock?VW*0.045:0);
    if(d<bd){bd=d;best=r;bp=p;}
  }
  if(!best)return{x:raw.x,y:raw.y,r:null,open:null};
  G.aimLock=best;
  const land={x:bp.x+0.4,y:bp.y};
  const T=flightT(q,land),tR=Math.max(T,Math.hypot(best.x-land.x,best.y-land.y)/best.spd);
  let m=Infinity;for(const d of G.ents)if(d.team==='def'&&!d.down)m=Math.min(m,0.3+Math.hypot(d.x-land.x,d.y-land.y)/d.spd-tR);
  return{x:land.x,y:land.y,r:best,open:m>0.25?'OPEN':m>-0.15?'TIGHT':'COVERED'};
}
function tapRecv3(px,py){
  if(px==null){px=ptr.x;py=ptr.y;}
  let best=null,bd=1e9;
  G.routeRecs.forEach((r,i)=>{
    const s=P3(r.x,r.y,1.1); if(!s)return;
    let d=Math.hypot(s.sx-px,s.sy-py), lim=Math.max(72,s.k*2.6);
    if(i<9){const ax=clamp(s.sx,26+SL,VW-26-SR),ay=clamp(s.sy,HUDH+ST+26,VH-BOTH-14-SB);if(ax!==s.sx||ay!==s.sy){const db=Math.hypot(ax-px,ay-py);if(db<40&&db<d)d=db;}}
    if(d<lim&&d<bd){bd=d;best=r;}
  });
  return best;
}
function steer3(e){const s=P3(e.x,e.y,0);return s?clamp((ptr.x-s.sx)/(VW*0.1),-1,1):0;}
function drawAim3(){
  if(!G.aiming)return;
  const a=aimInfo3(),q=G.qb,col=a.r?(a.open==='OPEN'?'#3ee07a':a.open==='TIGHT'?'#ffd23a':'#ff5a5a'):'#5aa9ff';
  const d=Math.hypot(a.x-q.x,a.y-q.y),Hh=(0.8+d*0.09)*0.55,off=(G.time*20)|0;
  for(let i=0;i<=44;i++){
    const t=i/44,p=P3(q.x+(a.x-q.x)*t,q.y+(a.y-q.y)*t,1.9*(1-t)+0.2*t+Math.sin(t*Math.PI)*Hh); if(!p||p.d<2.2)continue;
    const w=Math.max(3,Math.round(p.k*0.13));
    ctx.fillStyle='#0d2a55'; ctx.fillRect(Math.round(p.sx-w/2)-1,Math.round(p.sy-w/2)-1,w+2,w+2);
    ctx.fillStyle=((i+off)%4)<2?'#d6ebff':'#5aa9ff'; ctx.fillRect(Math.round(p.sx-w/2),Math.round(p.sy-w/2),w,w);
  }
  const pr=1.25+Math.sin(G.time*8)*0.2;
  gRing(a.x,a.y,pr+0.12,'#0d2a55',4); gRing(a.x,a.y,pr,col,3);
  if(a.r){
    const p=P3(a.r.x,a.r.y,2.9);
    if(p){
      const s=`${Math.max(0,Math.round(a.x-G.losAtSnap))} YDS`,y=Math.round(p.sy)-44;
      ctx.font='16px "Press Start 2P", monospace'; const w=ctx.measureText(s).width+18;
      ctx.fillStyle='#000'; ctx.fillRect(Math.round(p.sx-w/2)-2,y-2,w+4,30); ctx.fillStyle='#1b1f26'; ctx.fillRect(Math.round(p.sx-w/2),y,w,26);
      ctx.fillStyle=col; ctx.fillRect(Math.round(p.sx-w/2),y+24,w,2);
      txt(s,p.sx,y+5,'#fff','center',false,16);
      for(let k=0;k<8;k++){ctx.fillStyle='#000';ctx.fillRect(Math.round(p.sx-8+k),y+28+k,16-2*k,1);}
      txt(a.open,p.sx,y-20,col,'center',true,8);
    }
  }
  line(ptr.sx,ptr.sy,ptr.x,ptr.y,'#0d2a55',5); line(ptr.sx,ptr.sy,ptr.x,ptr.y,'#5aa9ff',3); ring(ptr.sx,ptr.sy,10,10,'#5aa9ff',2);
}
function offscreen3(){
  if(!canThrow())return;
  G.routeRecs.forEach((r,i)=>{
    if(i>8)return;
    const p=P3(r.x,r.y,1.2); if(!p)return;
    if(p.sx>14+SL&&p.sx<VW-14-SR&&p.sy>HUDH+ST+14)return;
    const ax=clamp(p.sx,26+SL,VW-26-SR),ay=clamp(p.sy,HUDH+ST+26,VH-BOTH-14-SB);
    const bc=openMode==='tags'?openness(r):openMode==='best'&&r===G.bestOpen?'#3ee07a':'#ffd23a';
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(ax,ay,14,0,Math.PI*2);ctx.fill();ctx.fillStyle=bc;ctx.beginPath();ctx.arc(ax,ay,12,0,Math.PI*2);ctx.fill();if(i<5){ctx.fillStyle=RCOL[i];ctx.beginPath();ctx.arc(ax,ay,8.5,0,Math.PI*2);ctx.fill();}digit(i+1,ax-3,ay-5,i<5?'#000':'#fff');
    if(openMode==='best'&&r===G.bestOpen)txt('OPEN!',ax,ay-28,'#3ee07a','center',true,8);
  });
}
// fixed joystick spot. Sideways: bottom-left corner beside the play bar. Upright: just above the play bar on the left.
let stickCache=null;
function stickGeom(){
  const r=view.getBoundingClientRect(); if(!r.width)return{x:80,y:VH-120,R:40};
  const k=VW/r.width, si=G.safeCss||{l:0,r:0,t:0,b:0}, bar=$('presnap'), barOn=!bar.classList.contains('hide');
  if(barOn||!stickCache){
    const br=barOn?bar.getBoundingClientRect():null; let R,cx,cy;
    // sized to the screen, with an even margin from the edges (room for the pulsing SNAP ring)
    if(portrait){R=clamp(innerWidth*0.095,32,42);cx=Math.max(r.left,0)+Math.max(22,si.l+14)+R;cy=(br?br.top:innerHeight-150)-22-R;}
    else{const m=Math.max(18,si.l+12),left=Math.max(r.left,0)+m;R=clamp(innerHeight*0.1,30,40);cx=left+R;cy=Math.min(r.bottom,innerHeight)-Math.max(14,si.b+10)-R;}
    stickCache={cx,cy,R};
  }
  return{x:(stickCache.cx-r.left)*k,y:(stickCache.cy-r.top)*k,R:stickCache.R*k};
}
function stickHome(){return stickGeom();}
function stickMove(v){
  const g=stickGeom(); STICK.bx=g.x; STICK.by=g.y; STICK.R=g.R;
  let dx=v.x-g.x,dy=v.y-g.y; const d=Math.hypot(dx,dy), dead=g.R*0.12;
  if(d>g.R){dx*=g.R/d;dy*=g.R/d;}
  STICK.x=g.x+dx; STICK.y=g.y+dy;
  if(d<dead){STICK.jx=0;STICK.jy=0;}else{STICK.jx=dx/g.R;STICK.jy=dy/g.R;}
}
const stickShown=()=>steerMode==='stick'&&['presnap','motion','live','dead'].includes(G.phase)&&!G.paused;
function stickLive(){
  if(G.phase!=='live')return false;
  if(G.carrier&&G.carrier.team==='off')return true;
  return G.play&&G.play.t==='pass'&&G.holder===G.qb&&!G.ball.air;
}
function drawStick(){
  if(!stickShown())return;
  const g=stickGeom(), R=g.R, bx=g.x, by=g.y, pre=G.phase==='presnap'&&!$('modal').classList.contains('show'), live=stickLive()||pre;
  const kx=STICK.on?bx+STICK.jx*R:bx, ky=STICK.on?by+STICK.jy*R:by;
  ctx.save(); ctx.globalAlpha=live?(STICK.on?0.95:0.75):0.45;
  ctx.fillStyle='rgba(0,0,0,.45)'; ctx.beginPath(); ctx.arc(bx,by,R,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='#F2B51D'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(bx,by,R,0,Math.PI*2); ctx.stroke();
  ctx.fillStyle='#F2B51D';
  for(const [ax,ay,r] of [[0,-1,0],[1,0,Math.PI/2],[0,1,Math.PI],[-1,0,-Math.PI/2]]){ctx.save();ctx.translate(bx+ax*(R-9),by+ay*(R-9));ctx.rotate(r);ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(4,2);ctx.lineTo(-4,2);ctx.closePath();ctx.fill();ctx.restore();}
  ctx.globalAlpha=1; ctx.fillStyle='#000'; ctx.beginPath(); ctx.arc(kx+2,ky+2,R*0.42,0,Math.PI*2); ctx.fill();
  ctx.globalAlpha=live?1:0.55; ctx.fillStyle=STICK.on&&live?'#ffd23a':'#c9961a'; ctx.beginPath(); ctx.arc(kx,ky,R*0.42,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(kx-R*0.12,ky-R*0.14,R*0.16,0,Math.PI*2); ctx.fill();
  if(pre){
    const pulse=0.5+0.5*Math.sin(G.time*5); ctx.globalAlpha=0.35+0.4*pulse; ctx.strokeStyle='#ffe14d'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.arc(bx,by,R+4+pulse*3,0,Math.PI*2); ctx.stroke(); ctx.globalAlpha=1;
    txt('SNAP',kx,ky-4,'#1a1200','center',false,8);
  }
  ctx.restore();
}
function drawBall3(){
  const b=G.ball; if(b.x<-50)return;
  if(G.holder&&!b.air&&G.phase!=='presnap')return;
  if(b.air&&b.trail)b.trail.forEach(([x,y,z],i)=>{if(i%3)return;const q=P3(x,y,z*0.55);if(!q||q.d<2)return;const w=Math.max(2,Math.round(q.k*0.08));ctx.fillStyle='rgba(255,255,255,.75)';ctx.fillRect(Math.round(q.sx-w/2),Math.round(q.sy-w/2),w,w);});
  const g=P3(b.x,b.y,0),p=P3(b.x,b.y,b.air?b.z*0.55:0.15); if(!g||!p)return;
  const w=Math.max(4,p.k*0.36),h=w*0.62;
  ctx.fillStyle='rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(g.sx,g.sy,w*0.5,h*0.3,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#3a1c08'; ctx.beginPath(); ctx.ellipse(p.sx,p.sy,w/2+1,h/2+1,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#7a3f17'; ctx.beginPath(); ctx.ellipse(p.sx,p.sy,w/2,h/2,0,0,Math.PI*2); ctx.fill();
  if(!(b.air&&Math.floor(G.time*24)%2)){ctx.fillStyle='#fff';ctx.fillRect(Math.round(p.sx-w*0.2),Math.round(p.sy-1),Math.max(2,Math.round(w*0.4)),Math.max(1,Math.round(h*0.15)));}
}
function render3(){
  buildTex3(); applyCam3();
  ctx=bctx; ctx.imageSmoothingEnabled=false; ctx.save();
  if(G.shake>0&&!matchMedia('(prefers-reduced-motion: reduce)').matches)ctx.translate(Math.round(rand(-3,3)),Math.round(rand(-3,3)));
  drawSky3(); drawGround3(); drawStands3();
  if(G.phase==='presnap'||G.phase==='motion'||G.phase==='live'||G.phase==='dead'){
    const pre=G.phase==='presnap'||G.phase==='motion',lx=pre?losX():G.losAtSnap,fd=10+(pre?G.ballOn+G.toGo:G.fdLine);
    gSeg(lx,0,lx,FW,'rgba(36,89,224,.95)',0.4);
    if(fd<110)gSeg(fd,0,fd,FW,'rgba(245,204,27,.95)',0.4);
  }
  routes3();
  if(G.catchRing&&G.catchRing.t>0){ctx.globalAlpha=Math.min(1,G.catchRing.t*1.5);gRing(G.catchRing.x,G.catchRing.y,1.1,'#fff',3);ctx.globalAlpha=1;}
  G.bestOpen=canThrow()&&openMode==='best'?bestOpen():null;
  if(canThrow()&&!G.aiming)for(const r of G.routeRecs)gRing(r.x,r.y,0.95,openness(r),3);
  // everything standing on the field, far to near
  const items=[],H=G.home,t=G.time,playing=G.bandT>0,cheer=G.cheerT>0;
  for(const e of G.ents)items.push({x:e.x,e});
  for(const p of SIDE){if(p.kind==='bench'||p.kind==='cooler')continue;if(p.x>C3.x+1&&p.x<C3.x+90)items.push({x:p.x,crew:p});}
  if(G.phase==='halftime'){
    const pp=Math.min(1,G.htT/4),off=-46*(1-pp),frr=Math.floor(t*4)%2;
    for(let r=0;r<6;r++)for(let c=0;c<8;c++)items.push({x:60-7.7+c*2.2+off,band:{kind:r<2?'tuba':r===2?'drum':'trumpet',y:MIDY-12+r*4.5,sk:(r*8+c)%6,fr:(frr+c+r)%2}});
  }
  items.sort((a,b)=>b.x-a.x);
  const TAGS=isOverhead()?posTags():null;
  const live=G.phase==='presnap'||G.phase==='motion'||G.phase==='live'||G.phase==='dead';
  for(const it of items){
    if(it.e){
      const e=it.e,p=P3(e.x,e.y,0); if(!p||p.d<1.6||p.sx<-200||p.sx>VW+200)continue;
      drawFig(e,p);
      if(TAGS&&CAM3.mode!=='fly'&&(G.phase==='presnap'||G.phase==='motion')){const tq=P3(e.x,e.y,2.3);if(tq)figTag(e,tq,TAGS.get(e)||e.role);}
      if(e.down||!live||e.team!=='off')continue;
      const hp=P3(e.x,e.y,2.75); if(!hp)continue;
      if(e.star&&p.k>9&&!isOverhead())drawStar(Math.round(hp.sx),Math.round(hp.sy-12));
      if(canThrow()){const i=G.routeRecs.indexOf(e);if(i>=0&&i<9){if(i<5)rcvBadge(i,Math.round(hp.sx+8),Math.round(hp.sy-18));else digit(i+1,Math.round(hp.sx+8),Math.round(hp.sy-16),'#fff');
        if(openMode==='tags')drawOpenTag(e,hp);else if(openMode==='best'&&e===G.bestOpen)drawBestArrow(e,hp);}}
      if(e.label&&p.k>14&&G.phase!=='dead'&&!isOverhead()&&!(portrait&&e===G.qb))txt(e.label,hp.sx+10,hp.sy,'#fff','left',true,8);
    }else if(it.crew){
      const c=it.crew,p=P3(c.x,-2.4-c.row*1.3,0); if(!p)continue;
      let pose='stand',fr=0,kind=c.kind;
      if(kind==='trumpet'){pose=playing?'marchplay':'stand';fr=playing?Math.floor(t*4+c.ph)%2:0;}
      else if(kind==='tuba'||kind==='drum'){pose=playing?'march':'stand';fr=playing?Math.floor(t*(kind==='drum'?8:4)+c.ph)%2:0;}
      else if(kind==='dancer'){pose=(cheer||playing)?'dance':'stand';fr=(cheer||playing)?Math.floor(t*4+c.ph)%4:0;}
      else if(kind==='coach')pose='idle';
      else if(kind==='player'){pose=cheer?'cheer':'stand';fr=cheer?Math.floor(t*5+c.ph)%2:0;}
      const spr=kind==='player'?getSprite('player',palPlayer(H,'home',c.sk,c.num),'h'+H.id+c.sk+'-'+c.num,pose,fr,false,null,false):getSprite(kind,palCrew(kind,H,c.sk),kind+H.id+c.sk,pose,fr,false,null,false);
      blit3(spr,p,false);
    }else if(it.band){
      const b=it.band,p=P3(it.x,b.y,0); if(!p)continue;
      blit3(getSprite(b.kind,palCrew(b.kind,H,b.sk),b.kind+H.id+b.sk,b.kind==='trumpet'?'marchplay':'march',b.fr,false,null,false),p,false);
    }
  }
  for(const pt of PARTS){const p=P3(pt.x,pt.y,pt.z);if(!p)continue;ctx.globalAlpha=Math.max(0,1-pt.t/pt.life);ctx.fillStyle=pt.col;const s=Math.max(2,Math.round(pt.s*p.k/22));ctx.fillRect(Math.round(p.sx),Math.round(p.sy),s,s);}
  ctx.globalAlpha=1;
  drawBall3(); drawAim3();
  for(const f of G.floats){const p=P3(f.x,f.y,2.8);if(p)txt(f.s,p.sx,p.sy-26-(f.oy||0)-Math.round(f.t*24),f.col);}
  ctx.restore();
  offscreen3(); drawStick(); drawConfetti(); drawHUD(); drawNameLabel();
  if(G.flashT>0){ctx.fillStyle=`rgba(255,255,255,${Math.min(0.6,G.flashT*1.6)})`;ctx.fillRect(0,0,VW,VH);}
  ctx=wctx;
  vctx.imageSmoothingEnabled=false;
  vctx.drawImage(buf,0,0,view.width,view.height);
}

/* ================= SEASON MODE ================= */
// Modeled on the real 2026 Grambling State and Howard schedules: 11 games over 13 Saturdays with two open dates,
// a neutral-site kickoff classic, an October homecoming, and the rivalry classic to close. Every game carries a sponsor.
const SPONSORS=['Cheetos','Doritos','Gatorade','Coca-Cola','Pepsi','Popeyes',"McDonald's",'Nike','State Farm','Toyota','Verizon','Cricket',"Lowe's",'Home Depot','Walmart','Target','Sprite','Fritos','Ruffles','Honda','Chase','Google','Adidas','Ford'];
// pair -> [classic name, city, host (null = neutral site)]
const SCLASSIC={'GRAM|SOU':['Bayou Classic','New Orleans, LA',null],'BCU|FAMU':['Florida Classic','Orlando, FL',null],'ALCN|JSU':['Soul Bowl','Jackson, MS','JSU'],
 'NCAT|NCCU':['Aggie-Eagle Classic','Durham, NC',null],'HAMP|HOW':['Truth & Service Classic','Washington, DC','HOW'],'AAMU|ALST':['Magic City Classic','Birmingham, AL',null],
 'PVAM|TXSO':['Labor Day Classic','Houston, TX','TXSO'],'GRAM|PVAM':['State Fair Classic','Dallas, TX',null],'HAMP|NSU':['Battle of the Bay','Hampton, VA','HAMP'],
 'ALCN|UAPB':['Southern Heritage Classic','Memphis, TN',null],'AAMU|JSU':['Gulf Coast Challenge','Mobile, AL',null],'FAMU|HOW':['Orange Blossom Classic','Miami Gardens, FL',null],
 'GRAM|JSU':['Las Vegas HBCU Classic','Las Vegas, NV',null],'AAMU|ALCN':['Louis Crews Classic','Huntsville, AL','AAMU'],'FAMU|MVSU':['Georgia Football Classic','Atlanta, GA',null],
 'MORG|MVSU':['Circle City Classic','Indianapolis, IN',null],'DSU|MORG':['Route 13 Classic','Dover, DE',null],'NCCU|SCST':['Palmetto Classic','Orangeburg, SC','SCST']};
const HOMECITY={AAMU:'Huntsville, AL',ALST:'Montgomery, AL',BCU:'Daytona Beach, FL',FAMU:'Tallahassee, FL',JSU:'Jackson, MS',MVSU:'Itta Bena, MS',ALCN:'Lorman, MS',UAPB:'Pine Bluff, AR',
 GRAM:'Grambling, LA',PVAM:'Prairie View, TX',SOU:'Baton Rouge, LA',TXSO:'Houston, TX',DSU:'Dover, DE',HOW:'Washington, DC',MORG:'Baltimore, MD',NCCU:'Durham, NC',NSU:'Norfolk, VA',SCST:'Orangeburg, SC',NCAT:'Greensboro, NC',HAMP:'Hampton, VA'};
const EAST=['AAMU','ALST','BCU','FAMU','JSU','MVSU'], WEST=['ALCN','UAPB','GRAM','PVAM','SOU','TXSO'];
const team=id=>TEAMS.find(t=>t.id===id);
const SAVE_KEY='hbcuBowlSeason';
let S=null;

function seasonDates(year){
  const d=new Date(year,7,31); while(d.getDay()!==6)d.setDate(d.getDate()-1); // last Saturday of August
  const out=[]; for(let i=0;i<15;i++){out.push(new Date(d));d.setDate(d.getDate()+7);} return out;
}
const MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const fmtDate=t=>{const d=new Date(t);return `${MON[d.getMonth()]} ${d.getDate()}`;};

function newSeason(tid,year){
  const seed=(Date.now()%100000)+year;
  const R=mulberry(seed), T=team(tid), conf=T.conf;
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  // SWAC finishes Thanksgiving weekend after a third open date (like the real Bayou Classic); MEAC finishes the week before
  const NW=conf==='SWAC'?14:13, dates=seasonDates(year), BYES=conf==='SWAC'?[3,8,12]:[3,8], HCW=conf==='MEAC'?7:5, FIN=NW-1;
  const others=TEAMS.filter(t=>t.id!==tid).map(t=>t.id), used=new Set([T.rival]);
  // kickoff: MEAC/SWAC Challenge against the other conference, in Atlanta
  const otherConf=conf==='SWAC'?'MEAC':conf==='MEAC'?'SWAC':null;
  const chal=shuffle(others.filter(id=>!used.has(id)&&(otherConf?team(id).conf===otherConf:team(id).conf!=='OTHER')))[0]; used.add(chal);
  // conference slate
  let confOpp=[];
  if(conf==='SWAC'){const div=EAST.includes(tid)?EAST:WEST,od=div===EAST?WEST:EAST;confOpp=[...div.filter(x=>x!==tid&&!used.has(x)),...shuffle(od.filter(x=>!used.has(x))).slice(0,3)];}
  else if(conf==='MEAC')confOpp=TEAMS.filter(t=>t.conf==='MEAC'&&t.id!==tid&&!used.has(t.id)).map(t=>t.id);
  confOpp.forEach(x=>used.add(x));
  const nonConf=shuffle(others.filter(id=>!used.has(id))).slice(0,9-confOpp.length);
  // non-conference early, conference after; a homecoming opponent from the conference (or anyone for independents)
  const open=[1,2,4,5,6,7,9,10,11], order=[...nonConf,...shuffle(confOpp)];
  const slots=new Array(NW).fill(null);
  slots[0]={opp:chal,classic:'MEAC/SWAC Challenge',site:'N',city:'Atlanta, GA'};
  slots[FIN]={opp:T.rival};
  open.forEach((w,i)=>{slots[w]={opp:order[i]};});
  // homecoming must be a home game that isn't a neutral-site classic
  const neutralPair=o=>{const c=SCLASSIC[[tid,o].sort().join('|')];return c&&c[2]!==tid;};
  if(neutralPair(slots[HCW].opp)){const sw=open.find(w=>w!==HCW&&!neutralPair(slots[w].opp)&&(conf==='OTHER'||team(slots[w].opp).conf===conf));if(sw!=null)[slots[HCW],slots[sw]]=[slots[sw],slots[HCW]];}
  slots[HCW].hc=true;
  const sp=shuffle(SPONSORS); let si=0, homeTog=R()<0.5;
  const games=slots.map((s,w)=>{
    if(BYES.includes(w))return{bye:true,date:+dates[w]};
    const g={wk:w+1,date:+dates[w],opp:s.opp,kind:'reg',res:null};
    const pair=SCLASSIC[[tid,s.opp].sort().join('|')];
    if(s.classic){g.name=s.classic;g.site=s.site;g.city=s.city;}
    else if(s.hc){g.name='Homecoming Classic';g.site='H';g.city=HOMECITY[tid];g.hc=true;}
    else if(pair){g.name=pair[0];g.city=pair[1];g.site=pair[2]==null?'N':pair[2]===tid?'H':'A';}
    else{g.name='Classic';homeTog=!homeTog;g.site=homeTog?'H':'A';g.city=HOMECITY[g.site==='H'?tid:s.opp];}
    g.title=sp[si++%sp.length]+' '+g.name;
    return g;
  });
  const tbl={}; for(const t of TEAMS)tbl[t.id]={w:0,l:0,t:0,cw:0,cl:0};
  return{v:1,team:tid,year,seed,week:0,games,tbl,post:{stage:0},spi:si,done:false,cur:null,saved:Date.now()};
}

function simScore(a,b,homeA){
  const one=(o,d,adv)=>{let p=21+(o.off-d.def)*0.9+adv+(Math.random()-0.5)*22;p=Math.max(0,p);const td=Math.floor(p/7),fg=Math.round((p-td*7)/3);return td*7+fg*3;};
  let pa=one(a,b,homeA?2:0),pb=one(b,a,homeA?0:0);
  if(pa===pb){if(Math.random()<0.5)pa+=3;else pb+=3;}
  return[pa,pb];
}
function recordResult(aId,bId,pa,pb,isConf){
  const A=S.tbl[aId],B=S.tbl[bId];
  if(pa>pb){A.w++;B.l++;if(isConf){A.cw++;B.cl++;}}
  else if(pb>pa){B.w++;A.l++;if(isConf){B.cw++;A.cl++;}}
  else{A.t++;B.t++;}
}
const sameConf=(a,b)=>team(a).conf===team(b).conf&&team(a).conf!=='OTHER';
// everyone else plays this week too
function simOthers(w,skip){
  const R=Math.random, ids=TEAMS.map(t=>t.id).filter(id=>!skip.includes(id)&&R()<0.85);
  for(let i=ids.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]];}
  const left=new Set(ids);
  for(const id of ids){
    if(!left.has(id))continue; left.delete(id);
    const pool=[...left].filter(o=>w>=4?sameConf(id,o):true), opp=pool[0]||[...left][0]; if(!opp)break; left.delete(opp);
    const [pa,pb]=simScore(team(id),team(opp),R()<0.5); recordResult(id,opp,pa,pb,sameConf(id,opp));
  }
}
const rank=ids=>ids.slice().sort((a,b)=>{const A=S.tbl[a],B=S.tbl[b];const pa=(A.cw+0.5)/(A.cw+A.cl+1),pb=(B.cw+0.5)/(B.cw+B.cl+1);return pb-pa||(B.w-B.l)-(A.w-A.l)||(Math.random()-0.5);});
function curGame(){return S&&S.games[S.week];}

function finishWeek(us,them,simmed){
  const g=curGame(); g.res={us,them,sim:!!simmed};
  const conf=g.kind==='reg'&&sameConf(S.team,g.opp);
  recordResult(S.team,g.opp,us,them,conf);
  careerAfterGame(g,us,them,simmed);
  if(g.kind==='champ')S.post.swac=us>them?S.team:g.opp;
  if(g.kind==='bowl')S.post.bowl=us>them?S.team:g.opp;
  if(g.kind==='reg')simOthers(S.week,[S.team,g.opp]);
  S.week++; S.cur=null;
  while(S.week<S.games.length&&S.games[S.week].bye){simOthers(S.week,[S.team]);S.week++;}
  if(S.week>=S.games.length)advancePost();
  saveLocal();
}
function postGame(opp,kind,name,site,city,date){
  const g={wk:S.games.length+1,date,opp,kind,name,site,city,res:null,title:SPONSORS[(S.spi++)%SPONSORS.length]+' '+name};
  S.games.push(g);
}
function decSat(year,n){const d=new Date(year,11,1);while(d.getDay()!==6)d.setDate(d.getDate()+1);d.setDate(d.getDate()+7*(n-1));return +d;}
function advancePost(){
  const P=S.post;
  if(P.stage===0){
    const e=rank(EAST)[0],w=rank(WEST)[0];
    P.swacE=e;P.swacW=w;
    if(S.team===e||S.team===w){
      const opp=S.team===e?w:e, home=rank([e,w])[0]===S.team;
      P.stage=1; postGame(opp,'champ','SWAC Championship',home?'H':'A',HOMECITY[home?S.team:opp],decSat(S.year,1)); return;
    }
    const [pe,pw]=simScore(team(e),team(w),Math.random()<0.5); P.swac=pe>pw?e:w; P.swacScore=`${team(e).id} ${pe}, ${team(w).id} ${pw}`; P.stage=1;
  }
  if(P.stage===1){
    P.meac=rank(TEAMS.filter(t=>t.conf==='MEAC').map(t=>t.id))[0];
    if(S.team===P.swac||S.team===P.meac){
      P.stage=2; postGame(S.team===P.swac?P.meac:P.swac,'bowl','Black College Championship','N','Atlanta, GA',decSat(S.year,2)); return;
    }
    const [ps,pm]=simScore(team(P.swac),team(P.meac),false); P.bowl=ps>pm?P.swac:P.meac; P.bowlScore=`${team(P.swac).id} ${ps}, ${team(P.meac).id} ${pm}`; P.stage=3;
  }
  if(P.stage===2)P.stage=3;
  if(P.stage===3)S.done=true;
}

/* ---------- saving ---------- */
function saveLocal(){if(!S)return;S.saved=Date.now();try{S.myPlays=myPlaysLoad();}catch(_){}try{localStorage.setItem(SAVE_KEY,JSON.stringify(S));}catch(_){}}
function loadLocal(){try{const t=localStorage.getItem(SAVE_KEY);const o=t?JSON.parse(t):null;return validSave(o)?o:null;}catch(_){return null;}}
function validSave(o){return !!(o&&o.v===1&&team(o.team)&&Array.isArray(o.games)&&o.games.length>=13&&o.tbl&&o.post);}
const saveCode=()=>{try{S.myPlays=myPlaysLoad();}catch(_){}return 'HBCU1:'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));};
function readCode(txt){
  txt=(txt||'').trim();
  try{
    let o;
    if(txt.startsWith('HBCU1:'))o=JSON.parse(decodeURIComponent(escape(atob(txt.slice(6)))));
    else o=JSON.parse(txt);
    return validSave(o)?o:null;
  }catch(_){return null;}
}
function useSave(o){
  if(Array.isArray(o.myPlays)&&o.myPlays.length){try{const have=myPlaysLoad(),names=new Set(have.map(x=>x.s&&x.s.name));for(const x of o.myPlays)if(x&&x.s&&!names.has(x.s.name))have.push(x);myPlaysStore(have);myPlaysInject();}catch(_){}}
  S=o;saveLocal();refreshTitle();showSeason();flash('SEASON LOADED');}
function downloadSave(){
  const done=S.games.filter(g=>g.res).length;
  const name=`hbcu-bowl-${S.team.toLowerCase()}-${S.year}-week${done}.json`;
  try{S.myPlays=myPlaysLoad();}catch(_){}
  const data=JSON.stringify(S);
  // inside the Claude artifact viewer, files go through its downloads capability; anywhere else, a normal browser download
  if(window.claude&&typeof window.claude.use==='function'){
    window.claude.use('downloads').then(dl=>{
      if(!dl){showCode();return;}
      return dl.save({filename:name,data}).then(()=>flash('SAVE FILE READY')).catch(e=>{
        if(e&&e.code==='declined')return;
        if(e&&e.code==='rate_limited'){flash('TRY AGAIN IN A MOMENT');return;}
        showCode();
      });
    }).catch(()=>showCode());
    return;
  }
  try{
    const url=URL.createObjectURL(new Blob([data],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),4000);
    flash('SAVE FILE DOWNLOADED');
  }catch(_){showCode();}
}
function showCode(){
  const code=saveCode();
  modal('SAVE CODE',`<p>Copy this code. Paste it with LOAD SAVE on any device to pick up where you left off.</p><textarea id="codeOut" readonly class="codebox">${code}</textarea>`,[
    {l:'COPY',fn:()=>{const t=$('codeOut');t.select();let ok=false;try{ok=document.execCommand('copy');}catch(_){}if(navigator.clipboard)navigator.clipboard.writeText(code).then(()=>flash('CODE COPIED')).catch(()=>{});else if(ok)flash('CODE COPIED');}},
    {l:'DONE',alt:true,fn:()=>{closeModal();}}]);
  setTimeout(()=>{const t=$('codeOut');if(t){t.focus();t.select();}},50);
}
function loadPrompt(){
  modal('LOAD SAVE','<p>Upload a save file, or paste a save code.</p><textarea id="codeIn" class="codebox" placeholder="HBCU1:..."></textarea><p id="loadErr" style="color:#ff8a8a"></p>',[
    {l:'UPLOAD FILE',fn:()=>$('saveFile').click()},
    {l:'LOAD CODE',alt:true,fn:()=>{const o=readCode($('codeIn').value);if(!o){$('loadErr').textContent='That code is not a valid save.';return;}closeModal();useSave(o);}},
    {l:'CANCEL',alt:true,fn:closeModal}]);
}
$('saveFile').addEventListener('change',e=>{
  const f=e.target.files&&e.target.files[0]; e.target.value=''; if(!f)return;
  const r=new FileReader();
  r.onload=()=>{const o=readCode(String(r.result));if(!o){if($('loadErr'))$('loadErr').textContent='That file is not a valid HBCU Bowl save.';else flash('NOT A VALID SAVE','#ff6b6b');return;}closeModal();useSave(o);};
  r.readAsText(f);
});

/* ================= QB CAREER ================= */
// Season mode follows one quarterback: four years of eligibility, his stats every game, a magazine cover after each game,
// NIL deals as his fame grows, and the transfer portal at the end of each season.
const CLS=['','FRESHMAN','SOPHOMORE','JUNIOR','SENIOR'], CLS2=['','FR','SO','JR','SR'];
const newStat=()=>({att:0,cmp:0,pyd:0,ptd:0,int:0,ratt:0,ryd:0,rtd:0,sk:0});
const addStat=(a,b)=>{for(const k in a)a[k]+=(b&&b[k])||0;return a;};
const sumStats=list=>list.reduce((a,b)=>addStat(a,b),newStat());
const qbRate=s=>s.att?(8.4*s.pyd+330*s.ptd+100*s.cmp-200*s.int)/s.att:0;
const passTxt=s=>`${s.cmp}/${s.att}, ${s.pyd} yds, ${s.ptd} TD, ${s.int} INT`;
const rushTxt=s=>`${s.ratt} rush, ${s.ryd} yds${s.rtd?`, ${s.rtd} TD`:''}`;
const money=n=>'$'+Math.round(n).toLocaleString('en-US');
const pickR=a=>a[Math.floor(Math.random()*a.length)];
const escH=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function newCareer(name,num){return{name,num,yr:1,fame:6,cash:0,ovr:70,deals:[],hist:[],log:[],covers:[],schools:[],over:false};}
const qbParts=()=>S.c.name.trim().split(/\s+/);
const qbLast=()=>{const p=qbParts();return p[p.length-1];};
const qbShort=()=>{const p=qbParts();return p.length>1?p[0][0]+'.'+p[p.length-1]:p[0];};

// one play's numbers for our quarterback (called before the result changes the down and distance)
function qbStatPlay(r){
  if(!G.qbst||G.twoPt||!G.qb||!r)return;
  const s=G.qbst, y=r.type==='td'?100-G.ballOn:(r.type==='inc'||r.type==='int')?0:Math.round(r.x-10)-G.ballOn;
  if(G.pTh){s.att++;if(r.type==='int')s.int++;else if(G.pCatch){s.cmp++;s.pyd+=y;if(r.type==='td')s.ptd++;}}
  else if(G.holder===G.qb){if(r.type==='sack')s.sk++;else{s.ratt++;s.ryd+=y;if(r.type==='td')s.rtd++;}}
}
// a believable line for a simulated game
function simLine(us){
  const c=S.c,R=Math.random,sk=clamp((c.ovr-70)/30,0,1),tds=Math.max(0,Math.round(us/7.5));
  const att=20+Math.floor(R()*15),cmp=Math.round(att*(0.52+sk*0.12+R()*0.12));
  let ptd=0,rtd=0;for(let i=0;i<tds;i++){const x=R();if(x<0.55)ptd++;else if(x<0.7)rtd++;}
  const int=R()<0.45-sk*0.15?(R()<0.25?2:1):0, ratt=3+Math.floor(R()*7);
  return{att,cmp,pyd:Math.round(cmp*(9+R()*5)),ptd,int,ratt,ryd:Math.round(ratt*(R()*7-0.5)),rtd,sk:Math.floor(R()*3)};
}
// the QB's rating lifts the team a little in simulated games
const withQB=T=>S&&S.c&&!S.c.over?Object.assign({},T,{off:T.off+Math.round((S.c.ovr-72)*0.4)}):T;
const bigGame=g=>g.kind!=='reg'||g.hc||g.opp===team(S.team).rival||(g.name&&g.name!=='Classic');

function careerAfterGame(g,us,them,simmed){
  const c=S.c;if(!c||c.over)return;
  if(c.out){c.log.push({wk:g.wk,opp:g.opp,us,them,st:newStat(),sim:true});return;}
  const st=simmed?simLine(us):(G.qbst||newStat()),win=us>them,big=bigGame(g);
  c.log.push({wk:g.wk,opp:g.opp,us,them,st,sim:!!simmed});
  const f=(st.ptd+st.rtd)*1.4+st.pyd/120+st.ryd/60-st.int*1.2+(win?2:-1)+(win&&big?3:0)+(g.kind==='champ'&&win?5:0)+(g.kind==='bowl'&&win?10:0);
  c.fame=clamp(Math.round((c.fame+f*0.4)*10)/10,0,100);
  const cov=makeCover(g,us,them,st,win);c.covers.push(cov);if(c.covers.length>70)c.covers.shift();
  c.pendMag=true;c.pendNIL=nilOffers();
}

/* ---------- THE YARD: the magazine ---------- */
const TEASE=['The fifth quarter: when the bands take the field after the final whistle','Homecoming on the yard: tailgates, step shows and alumni who came home',
 'Grandmama\'s front-row seat: the families who never miss a Saturday','Why the classics still pack stadiums from Atlanta to Birmingham',
 'From the drumline to the end zone: Saturday in a college town','Legends in the stands: the alumni who paved the way',
 'The fish fry, the tailgate and the long drive home','Ten things only HBCU football fans understand','Sunday dinner debate: who runs the conference?',
 'The drum majors who set the tempo for a whole stadium','Dorm room to big stage: freshmen on their first classic','Rivalry week: the trash talk starts in the barbershop'];
function makeCover(g,us,them,st,win){
  const c=S.c,T=team(S.team),O=team(g.opp),L=qbLast().toUpperCase(),M=T.mascot.toUpperCase(),first=c.log.length===1&&c.hist.length===0,cn=(g.name||'Classic');
  let head,sub;
  if(g.kind==='bowl'&&win){head='NATIONAL CHAMPIONS';sub=`${c.name} leads ${T.name} to the Black College National Championship`;}
  else if(g.kind==='champ'&&win){head='SWAC CHAMPIONS';sub=`${c.name} and the ${T.mascot} take the title`;}
  else if(first){head='THE ARRIVAL';sub=`${c.name} makes his ${T.name} debut`;}
  else if(win&&g.opp===T.rival){head=`THE ${cn.toUpperCase()} BELONGS TO ${M}`;sub=`${c.name} wins the rivalry for ${T.name}`;}
  else if(win&&g.hc){head='HOMECOMING KING';sub=`${c.name} sends the alumni home happy`;}
  else if(win&&(st.ptd+st.rtd>=4||st.pyd>=330||st.ryd>=120)){head=`${L} PUTS ON A SHOW`;sub=`${c.name} carries ${T.name} past ${O.name}`;}
  else if(win)({h:head,s:sub}=pickR([{h:`${L} DELIVERS`,s:`${T.name} gets it done against ${O.name}`},{h:`SATURDAY BELONGS TO ${L}`,s:`${c.name} and the ${T.mascot} roll on`},{h:`THE ${M} ROLL ON`,s:`${c.name} keeps ${T.name} winning`}]));
  else ({h:head,s:sub}=pickR([{h:`${L} AND THE ${M} REGROUP`,s:`A tough day against ${O.name}`},{h:'LESSONS IN DEFEAT',s:`${c.name} looks ahead after ${O.name}`},{h:'BACK TO WORK',s:`${T.name} falls to ${O.name}, and ${qbLast()} wants the next one`}]));
  const deck=[];if(g.hc)deck.push('Homecoming special: the yard is full again');if(g.opp===T.rival&&g.name)deck.push(`Inside the ${g.name}`);
  while(deck.length<2){const t=pickR(TEASE);if(!deck.includes(t))deck.push(t);}
  const z=sumStats(c.log.map(x=>x.st)),Rr=S.tbl[S.team];
  return{szn:{rec:`${Rr.w}-${Rr.l}${Rr.t?'-'+Rr.t:''}`,pyd:z.pyd,td:z.ptd+z.rtd,int:z.int,ryd:z.ryd},wk:g.wk,kind:g.kind,date:g.date,year:S.year,team:S.team,yr:c.yr,num:c.num,head,sub,deck,st,score:`${T.id} ${us}, ${O.id} ${them}`,title:g.title||cn};
}
function coverHTML(v){
  const T=team(v.team),st=v.st,issue=v.kind==='champ'?'SWAC TITLE ISSUE':v.kind==='bowl'?'CHAMPIONSHIP ISSUE':`WEEK ${v.wk}`,pages=[14,22,31];
  const cell=(k,val)=>`<div class="mc"><span>${k}</span><b>${val}</b></div>`;
  return`<div class="mag" style="--mk:${T.c1}">
   <div class="mtop"><span>THE YARD</span><span>BLACK COLLEGE FOOTBALL WEEKLY</span></div>
   <div class="mmeta"><span>${issue}</span><span>${fmtDate(v.date)}, ${v.year}</span><span>NO. ${String(v.wk).padStart(2,'0')}</span></div>
   <div class="mhead">${escH(v.head)}</div><div class="msub">${escH(v.sub)}</div>
   <div class="mlab">FINAL</div><div class="mscore">${escH(v.score)}</div><div class="mgame">${escH(v.title)}</div>
   <div class="mlab">PASSING</div><div class="mgrid">${cell('C/A',`${st.cmp}/${st.att}`)}${cell('YDS',st.pyd)}${cell('TD',st.ptd)}${cell('INT',st.int)}</div>
   <div class="mlab">RUSHING</div><div class="mgrid">${cell('ATT',st.ratt)}${cell('YDS',st.ryd)}${cell('TD',st.rtd)}${cell('SACKED',st.sk)}</div>
   ${v.szn?`<div class="mlab">SEASON TO DATE</div><div class="mgrid">${cell('RECORD',v.szn.rec)}${cell('PASS YDS',v.szn.pyd)}${cell('TOTAL TD',v.szn.td)}${cell('RUSH YDS',v.szn.ryd)}</div>`:''}
   <div class="mlab">INSIDE</div>${v.deck.map((d,k)=>`<div class="min"><span>${escH(d)}</span><span>${pages[k]||40}</span></div>`).join('')}
   <div class="mfoot"><span>#${v.num} ${escH(T.name.toUpperCase())}</span><span>${CLS[v.yr]} QB</span></div></div>`;
}
function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=x=>Math.round(clamp(k<0?x*(1+k):x+(255-x)*k,0,255));return`rgb(${f(r)},${f(g)},${f(b)})`;}
function showCover(v,then){modal('',coverHTML(v),[{l:then?'CONTINUE':'CLOSE',fn:()=>{closeModal();if(then)then();}}],'magm');}

/* ---------- NIL ---------- */
const NILP=['Big Mama\'s','Crown','Hometown','Legacy','Blue Ribbon','Golden','Southern Pride','Kings','Greater Grace','Family','Sunrise','Heritage'];
const NILB=['Soul Kitchen','Barbershop','Car Wash','Credit Union','Barbecue','Fish Fry','Realty','Auto Repair','Sweet Tea Co.','Sneaker Shop','Furniture','Gospel Radio'];
function nilOffers(){
  const c=S.c;if(c.fame<8||Math.random()>0.2+c.fame/300)return null;
  const city=HOMECITY[S.team].split(',')[0],base=250+c.fame*70;
  const mk=(kind)=>{const b=`${pickR(NILP)} ${pickR(NILB)}`;
    return kind==='cash'?{brand:b,city,what:'Ad campaign: billboards and radio spots around town',amt:Math.round(base*(0.9+Math.random()*0.6)/50)*50,fame:1}
      :{brand:b,city,what:'Youth camp and autograph day at the shop',amt:Math.round(base*(0.35+Math.random()*0.3)/50)*50,fame:4};};
  return[mk('cash'),mk('fame')];
}
function showNIL(o,then){
  const done=()=>{S.c.pendNIL=null;saveLocal();closeModal();if(then)then();};
  const take=d=>{const c=S.c;c.cash+=d.amt;c.fame=clamp(c.fame+d.fame,0,100);c.deals.push({brand:d.brand,city:d.city,amt:d.amt,year:S.year});flash(`NIL DEAL: ${money(d.amt)}`,'#ffd23a');done();};
  modal('NIL OFFER',`<p>${escH(S.c.name)}'s name is getting around ${escH(o[0].city)}. Two local businesses want to work with him.</p>`+
    o.map((d,i)=>`<div class="nilc"><b>${escH(d.brand)}</b><span>${escH(d.what)}</span><em>${money(d.amt)}  |  fame +${d.fame}</em></div>`).join(''),
    [{l:`TAKE ${o[0].brand.toUpperCase()}`,fn:()=>take(o[0])},{l:`TAKE ${o[1].brand.toUpperCase()}`,alt:true,fn:()=>take(o[1])},{l:'PASS',alt:true,fn:done}]);
}

/* ---------- the story ---------- */
function storyFor(g){
  const c=S.c,T=team(S.team),O=team(g.opp),L=qbLast(),n=c.log.length,R=S.tbl[S.team],last=c.log[n-1];
  if(g.kind==='bowl')return`Atlanta. The SWAC champion against the MEAC champion for the Black College National Championship. Alumni chapters have chartered buses, the bands have been rehearsing all week, and every radio in every barbershop is tuned in. One more game for ${L} to turn a season into a legend.`;
  if(g.kind==='champ')return`The SWAC Championship. Win this and ${T.name} has a banner to hang and a trip to Atlanta. Lose and the season ends here. The ${T.band} will be loud either way.`;
  if(n===0&&c.hist.length===0)return`A freshman nobody has heard of yet, ${c.name} pulls on the #${c.num} jersey at ${T.name}. The tailgates have been smoking since sunrise, the ${T.band} is warming up, and the old heads in the stands are waiting to see what the new kid can do.`;
  if(n===0){const moved=c.schools.length>1&&c.schools[c.schools.length-2]!==S.team;
    return moved?`A new school, a new set of colors. ${c.name} came to ${T.name} through the portal, and the ${T.mascot} faithful want to know if he was worth it. Year ${c.yr} starts now.`
      :c.yr===4?`Senior year. ${c.name} has been on this yard for three seasons, and this is his last ride with the ${T.mascot}. Make it one they will talk about at homecoming for decades.`
      :`Year ${c.yr} at ${T.name}. ${c.name} is no longer the new kid. The coaches want a leader, and the city expects wins.`;}
  if(g.hc)return`Homecoming. Alumni have driven in from Houston, Chicago and Atlanta. The yard is full of old friends, Greek plots, food trucks and the smell of fried fish. Nobody wants to lose this one with the whole family watching.`;
  if(g.opp===T.rival)return`${g.name||'Rivalry week'}. ${T.name} against ${O.name}. Families split down the middle, bragging rights for a whole year, and two bands ready to battle in the fifth quarter. ${L} has been waiting all season for this one.`;
  if(g.name==='MEAC/SWAC Challenge')return`The season opener in Atlanta: the SWAC against the MEAC. A national stage, a neutral crowd, and a chance for ${L} to introduce himself to the whole black college world.`;
  if(g.name&&g.name!=='Classic')return`The ${g.name} in ${g.city}. Classics are bigger than one game: parades, step shows, college fairs and a stadium full of people who planned their whole weekend around this. ${L} wants to give them something to remember.`;
  if(last&&last.us<last.them)return`After the loss to ${team(last.opp).name}, the film room was quiet. ${L} stayed late. ${T.name} is ${R.w}-${R.l}, and a bounce-back against ${O.name} would steady the season.`;
  if(R.w>=3&&R.l===0)return`${T.name} is ${R.w}-0 and the buzz is real. The barbershops are talking about ${L}. ${O.name} would love to be the team that ends the run.`;
  return`${T.name} (${R.w}-${R.l}) ${g.site==='A'?'travels to':'hosts'} ${O.name}. Another Saturday, another chance for ${L} to climb the conference charts and fill the next cover of The Yard.`;
}

/* ---------- start and naming ---------- */
function askName(then,cancel){
  modal('YOUR QUARTERBACK',`<p>Four years. Every snap, every classic, every cover of The Yard. Who is he?</p>
    <input id="qbName" class="qbin" maxlength="24" placeholder="FIRST LAST" autocomplete="off"><input id="qbNum" class="qbin num" maxlength="2" inputmode="numeric" placeholder="#" value="${randInt(1,19)}"><p id="qbErr" style="color:#ff8a8a"></p>`,[
    {l:'START CAREER',fn:()=>{const n=$('qbName').value.replace(/[^A-Za-z .'-]/g,'').replace(/\s+/g,' ').trim(),num=clamp(parseInt($('qbNum').value,10)||7,0,99);
      if(n.length<2){$('qbErr').textContent='Type a name first.';return;}
      closeModal();then(n.replace(/\b\w/g,ch=>ch.toUpperCase()),num);}},
    {l:'CANCEL',alt:true,fn:()=>{closeModal();if(cancel)cancel();}}]);
  setTimeout(()=>{const i=$('qbName');if(i)i.focus();},60);
}
function ensureCareer(then){if(S.c){then();return;}askName((n,num)=>{S.c=newCareer(n,num);S.c.schools=[S.team];saveLocal();then();},()=>{$('season').classList.add('hide');toTitle();refreshTitle();});}

/* ---------- end of season, portal, end of career ---------- */
function seasonAward(st,R,T){
  if(S.post.bowl===S.team&&st.ptd+st.rtd>=18)return'Black College Player of the Year';
  if(qbRate(st)>=150&&st.ptd+st.rtd>=22)return'Black College Player of the Year';
  if(qbRate(st)>=135&&R.w>=7)return`${T.conf==='OTHER'?'All-HBCU':T.conf} Offensive Player of the Year`;
  if(st.ptd+st.rtd>=14)return`All-${T.conf==='OTHER'?'HBCU':T.conf} First Team`;
  if(S.c.yr===1&&st.ptd>=8)return`${T.conf==='OTHER'?'HBCU':T.conf} Freshman of the Year`;
  return'';
}
function seasonEnd(){
  const c=S.c,T=team(S.team),R=S.tbl[S.team];
  if(c.dr&&!c.over){draftFlow();return;}
  if(!c.hist.some(h=>h.year===S.year&&h.team===S.team)){
    const st=sumStats(c.log.map(x=>x.st)),aw=seasonAward(st,R,T),champ=S.post.bowl===S.team?'Black College National Champions':S.post.swac===S.team?'SWAC Champions':S.post.meac===S.team?'MEAC Champions':'';
    const out=!!c.out,grow=out?0:clamp(Math.round(2+(qbRate(st)-115)/18+(aw?1:0)),1,6);c.ovr=Math.min(99,c.ovr+grow);
    if(aw)c.fame=clamp(c.fame+6,0,100);if(champ)c.fame=clamp(c.fame+5,0,100);
    c.hist.push({out,year:S.year,team:S.team,yr:c.yr,st,rec:`${R.w}-${R.l}${R.t?'-'+R.t:''}`,aw,champ,grow,nil:c.deals.filter(d=>d.year===S.year).reduce((a,d)=>a+d.amt,0)});
    saveLocal();
  }
  const h=c.hist[c.hist.length-1];
  if(h.out){modal(`${S.year} SEASON IN REVIEW`,`<p><b>${escH(c.name)}</b> missed the entire season with ${c.outWhat||'a season-ending injury'}. Record ${h.rec}.</p><p>The NCAA grants a medical redshirt. He keeps the year and stays a ${CLS[c.yr].toLowerCase()}.</p>`,[{l:'THE DECISION',fn:()=>{closeModal();nflDecision();}}]);return;}
  modal(`${S.year} SEASON IN REVIEW`,`<p><b>${escH(c.name)}</b>, ${CLS[c.yr].toLowerCase()} at ${T.name}. Record ${h.rec}.</p>
    ${h.champ?`<p class="band">${h.champ}</p>`:''}${h.aw?`<p class="band">${h.aw}</p>`:''}
    <p>Passing: ${passTxt(h.st)}<br>Rushing: ${rushTxt(h.st)}<br>Passer rating ${qbRate(h.st).toFixed(1)}</p>
    <p>Rating up ${h.grow} to ${c.ovr}. Fame ${Math.round(c.fame)}. NIL this year: ${money(h.nil)}.</p>`,
    [{l:'THE DECISION',fn:()=>{closeModal();nflDecision();}}]);
}
function portalOffers(){
  const c=S.c,str=t=>t.off+t.def,pay=(t,k)=>Math.round((1200+c.fame*160+(str(t)-150)*140)*k*(0.85+Math.random()*0.4)/100)*100;
  let pool=TEAMS.filter(t=>t.id!==S.team).map(t=>({t,s:str(t)+Math.random()*10}));
  pool.sort((a,b)=>b.s-a.s);
  const reach=c.fame>=60?6:c.fame>=30?12:pool.length;
  pool=pool.slice(0,reach);for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  const offs=pool.slice(0,3).map(p=>({id:p.t.id,nil:Math.max(500,pay(p.t,1))}));
  return{stay:{id:S.team,nil:Math.max(400,pay(team(S.team),0.85))},offs};
}
function portal(){
  const c=S.c;if(!c.portal)c.portal=portalOffers();saveLocal();
  const P=c.portal,row=(o,stay)=>{const t=team(o.id);return`<div class="nilc"><b style="color:${light(t.c2)}">${stay?'STAY: ':''}${t.name} ${t.mascot}</b><span>${t.conf==='OTHER'?'Independent':t.conf}  |  OFF ${t.off} DEF ${t.def}</span><em>NIL package ${money(o.nil)}</em></div>`;};
  modal('TRANSFER PORTAL',`<p>Word is out. ${escH(c.name)} has ${eligLeft(c.hist[c.hist.length-1])} season${eligLeft(c.hist[c.hist.length-1])>1?'s':''} of eligibility left, and these schools want him next season. Bigger programs bring bigger NIL packages.</p>`+row(P.stay,true)+P.offs.map(o=>row(o)).join(''),
    [{l:`STAY AT ${S.team}`,fn:()=>nextYear(P.stay)},...P.offs.map(o=>({l:`GO TO ${o.id}`,alt:true,fn:()=>nextYear(o)}))]);
}
function nextYear(o){
  closeModal();const c=S.c,year=S.year+1,moved=o.id!==S.team;
  c.cash+=o.nil;c.deals.push({brand:`${team(o.id).name} NIL collective`,city:HOMECITY[o.id].split(',')[0],amt:o.nil,year});
  if(!c.out)c.yr++;c.out=false;c.log=[];c.portal=null;c.pendMag=false;c.pendNIL=null;c.schools.push(o.id);
  if(!c.hard&&Math.random()<0.1){c.out=true;c.hard=true;c.outWhat=INJ[randInt(0,INJ.length-1)];}
  S=Object.assign(newSeason(o.id,year),{c});saveLocal();refreshTitle();
  selIdx=TEAMS.findIndex(t=>t.id===o.id);
  flash(moved?`${c.name.toUpperCase()} TRANSFERS TO ${o.id}`:`${c.name.toUpperCase()} STAYS HOME`,'#ffd23a');showSeason();
}
/* ---------- the NFL: the decision, the draft, the contract ---------- */
const NFLT=['Arizona Cardinals','Atlanta Falcons','Baltimore Ravens','Buffalo Bills','Carolina Panthers','Chicago Bears','Cincinnati Bengals','Cleveland Browns','Dallas Cowboys','Denver Broncos','Detroit Lions','Green Bay Packers','Houston Texans','Indianapolis Colts','Jacksonville Jaguars','Kansas City Chiefs','Las Vegas Raiders','Los Angeles Chargers','Los Angeles Rams','Miami Dolphins','Minnesota Vikings','New England Patriots','New Orleans Saints','New York Giants','New York Jets','Philadelphia Eagles','Pittsburgh Steelers','San Francisco 49ers','Seattle Seahawks','Tampa Bay Buccaneers','Tennessee Titans','Washington Commanders'];
const gauss=()=>{let s=0;for(let i=0;i<4;i++)s+=Math.random();return(s-2)*1.73;};
const ordn=n=>n+((n%100>=11&&n%100<=13)?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th'));
const INJ=['a torn ACL in preseason camp','a broken collarbone in the first scrimmage','a torn labrum in his throwing shoulder'];
const eligLeft=h=>(h&&h.out?1:0)+Math.max(0,4-S.c.yr);
function draftGrade(){
  const c=S.c,h=c.hist[c.hist.length-1],r=h.st.att>=60?qbRate(h.st):95;
  const g=(c.ovr-60)+(r-100)*0.22+c.fame*0.1+(h.aw?5:0)+(h.champ?3:0)-19-(h.out?10:0);return g>36?36+(g-36)*0.6:g;
}
const pickAt=g=>Math.round(300*Math.exp(-(g-12)/11.5));
const rdOf=p=>p>257?0:Math.min(7,Math.ceil(p/32));
const rdTxt=p=>rdOf(p)?'Round '+rdOf(p):'undrafted';
function projTxt(g){const a=rdTxt(pickAt(g+5)),b=rdTxt(pickAt(g-5));return a===b?a:`${a} to ${b}`;}
const SCALE=[[1,48],[10,35],[32,15],[33,11.4],[64,8],[65,7.1],[96,5.6],[97,5.1],[128,4.6],[129,4.5],[160,4.3],[192,4.2],[257,4.1]];
function rookieDeal(p){
  if(p>257)return{years:3,total:2700000,sb:randInt(2,6)*10000,udfa:true};
  let v=4.1;for(let i=1;i<SCALE.length;i++){const[a,x]=SCALE[i-1],[b,y]=SCALE[i];if(p<=b){v=x+(y-x)*(p-a)/Math.max(1,b-a);break;}}
  const tot=v*1e6,sb=tot*(p<=32?0.62:p<=64?0.3:p<=96?0.14:0.05);
  return{years:4,total:Math.round(tot/1000)*1000,sb:Math.round(sb/1000)*1000};
}
function nflDecision(){
  const c=S.c,h=c.hist[c.hist.length-1],g=draftGrade(),left=eligLeft(h),mustGo=left===0,canDeclare=c.yr>=3;
  const adv=canDeclare?`<p class="band">NFL College Advisory Committee: projected ${projTxt(g)}${h.out?', with a medical flag':''}.</p>`:
    `<p>The NFL requires a player to be three years out of high school. ${escH(c.name)} is not eligible for the draft yet.</p>`;
  const body=mustGo?`<p>No eligibility left. The season is over, and so is the college career. The next stop is the NFL draft.</p>`:
    `<p><b>${escH(c.name)}</b> has ${left} season${left>1?'s':''} of eligibility left${h.out&&left?' after the medical redshirt':''}. Four seasons to play inside a five-year clock.</p>`;
  const tip=canDeclare&&!mustGo?`<p>Stay and he could grow about +3 to +6 and tell the scouts more. But one injury before the draft can cost a round or more, and a stronger class may be coming. Leave now and he gives up his last NIL years.</p>`:'';
  const btn=[];
  if(!mustGo)btn.push({l:'STAY OR TRANSFER',fn:()=>{closeModal();portal();}});
  if(canDeclare)btn.push({l:'ENTER THE NFL DRAFT',alt:!mustGo?true:false,fn:()=>{closeModal();c.dr={stage:'game',g:g,log:[],ord:NFLT.slice().sort(()=>Math.random()-0.5)};saveLocal();draftFlow();}});
  modal('THE DECISION',`<p>${S.year} is over. Stay, transfer or go pro?</p>${body}${adv}${tip}`,btn);
}
function draftFlow(){
  const c=S.c,d=c.dr,h=c.hist[c.hist.length-1],T=team(S.team),nm=escH(c.name);
  if(d.stage==='game'){
    const op=[['legacy','HBCU LEGACY BOWL','New Orleans: the black college all-star game',4,1.2,1.6],['shrine','EAST-WEST SHRINE BOWL','St. Petersburg: a wide field of small-school talent',13,1.5,2.5],['senior','SENIOR BOWL','Mobile: the one every scout attends',22,0.8,4.2]].filter(o=>d.g>=o[3]);
    if(!op.length){d.stage='combine';saveLocal();draftFlow();return;}
    modal('ALL-STAR WEEK',`<p>The bowl season is over and the scouts are traveling. ${nm} has invitations. He can play in one all-star game. Bigger games bring bigger risk.</p>`,
      op.map(o=>({l:o[1],alt:o[0]!=='legacy',fn:()=>{
        const dl=o[4]+gauss()*o[5]+(d.g<20?1:0),txt=dl>=3?'He dominated practice week. Scouts who never heard of the school left with his name circled.':dl>=0.5?'A solid week. He threw well and handled the pro-style offense.':'A rough week. A couple of bad throws in front of the people who matter.';
        d.g+=dl;d.stage='combine';d.log.push(o[1]);saveLocal();
        modal(o[1],`<p>${o[2]}.</p><p>${txt}</p>`,[{l:'CONTINUE',fn:()=>{closeModal();draftFlow();}}]);}})));
    return;
  }
  if(d.stage==='combine'){
    const inv=d.g>=15,t40=4.95-(c.ovr-70)*0.011+gauss()*0.07,vert=27+(c.ovr-70)*0.13+gauss()*1.8,med=!!h.out;
    const dl=clamp((4.85-t40)*6+(vert-31)*0.15,-3,3)*(inv?1:0.7)-(med?2.5:0);
    d.g+=dl;d.stage='n1';
    const P0=pickAt(d.g),P=Math.max(1,Math.round(P0*Math.exp(gauss()*0.16)));
    d.P=P;d.rd=rdOf(P);d.tm=P>257?d.ord[randInt(0,31)]:d.ord[(P-1)%32];d.deal=rookieDeal(P);saveLocal();
    modal(inv?'NFL COMBINE':'PRO DAY',`<p>${inv?'Indianapolis. Every team is in the building.':`Not invited to Indianapolis, so scouts come to ${T.name} for a pro day.`}</p>
      <p>40-yard dash: <b>${t40.toFixed(2)}</b><br>Vertical: <b>${vert.toFixed(1)} in</b><br>Throwing session: <b>${dl>=1.5?'A':dl>=0?'B':'C'}</b></p>${med?'<p>Team doctors flag the injury from his redshirt year.</p>':''}
      <p>${dl>=1.5?'The numbers helped.':dl>=0?'About what the scouts expected.':'The numbers hurt.'} Draft weekend is next.</p>`,[{l:'DRAFT WEEKEND',fn:()=>{closeModal();draftFlow();}}]);
    return;
  }
  const days={n1:['DAY 1, THURSDAY','Round 1','Family and friends fill the living room. The phone is on the table.',1,1],n2:['DAY 2, FRIDAY','Rounds 2 and 3','Day 1 came and went without a call. Another night of waiting.',2,3],n3:['DAY 3, SATURDAY','Rounds 4 through 7','The last day. Most of the room has gone home. The phone stays on the table.',4,7]};
  if(days[d.stage]){
    const[t,r,txt,lo,hi]=days[d.stage];
    modal('DRAFT '+t,`<p class="band">${r}</p><p>${txt}</p>`,[{l:'WATCH '+r.toUpperCase(),fn:()=>{
      if(d.rd>=lo&&d.rd<=hi){closeModal();draftDone();}
      else{d.stage=d.stage==='n1'?'n2':d.stage==='n2'?'n3':'ud';saveLocal();closeModal();draftFlow();}}}]);
    return;
  }
  if(d.stage==='ud'){
    if(d.rd>0){draftDone();return;}
    modal('DRAFT WEEKEND IS OVER',`<p>Seven rounds. 257 names called. His was not one of them.</p><p>Then the phone rings anyway. The ${d.tm} want him in camp as an undrafted free agent.</p>`,[{l:'SIGN',fn:()=>{closeModal();draftDone();}}]);
    return;
  }
  draftDone();
}
function draftDone(){
  const c=S.c,d=c.dr,nm=escH(c.name),ud=d.rd===0,dl=d.deal;
  c.nfl={team:d.tm,round:d.rd,pick:d.P,total:dl.total,sb:dl.sb,years:dl.years,ud,year:S.year+1};
  c.fame=clamp(c.fame+(ud?4:12-d.rd),0,100);c.dr=null;saveLocal();
  const hist=d.P<=3?'Steve McNair of Alcorn State went third overall in 1995. One of the highest picks ever for a black college quarterback.':d.rd===1?'Doug Williams of Grambling went 17th overall in 1978 and later won a Super Bowl MVP.':ud?'Hundreds of players fight for 53 roster spots. Undrafted players make it every year.':'Black college quarterbacks do not hear their names called every year. His did.';
  modal(ud?'UNDRAFTED FREE AGENT':'DRAFTED',ud?`<p><b>${nm}</b> signs with the ${c.nfl.team}.</p>`:`<p class="band">${ordn(d.rd)} round, ${ordn(d.P)} overall</p><p>With the ${ordn(d.P)} pick, the <b>${c.nfl.team}</b> select <b>${nm}</b>, quarterback, ${team(S.team).name}.</p>`+
    `<p>Rookie contract: ${dl.years} years, about ${money(dl.total)}${ud?'':'. Signing bonus about '+money(dl.sb)}.${ud?' Only a small signing bonus is guaranteed.':''} Estimates from the NFL rookie wage scale.</p><p>${hist}</p>`,
    [{l:'CONTINUE',fn:()=>{closeModal();careerEnd();}}]);
}
function careerEnd(){
  const c=S.c;c.over=true;saveLocal();showSeason();
  const all=sumStats(c.hist.map(h=>h.st)),titles=c.hist.filter(h=>h.champ),aws=c.hist.filter(h=>h.aw);
  const schools=[...new Set(c.schools)].map(id=>team(id).name).join(', then ');
  const legacy=titles.some(h=>/National/.test(h.champ))?'A national champion. They will hang his jersey on the wall and tell his story at every homecoming.':
    titles.length?'A conference champion and a name the alumni will not forget.':all.ptd+all.rtd>=60?'One of the most productive quarterbacks the black college game has seen.':'Four years, every Saturday, a lifetime of memories on the yard.';
  modal('CAREER COMPLETE',`<p><b>${escH(c.name)}</b>. ${schools}.</p><p>${legacy}</p>
    <p>Passing: ${passTxt(all)}<br>Rushing: ${rushTxt(all)}<br>Rating ${c.ovr}. Covers of The Yard: ${c.covers.length}. NIL earned: ${money(c.cash)}.</p>
    ${c.nfl?`<p class="band">${c.nfl.ud?'Signed with':'Drafted by'} the ${c.nfl.team}${c.nfl.ud?' as an undrafted free agent':`: ${ordn(c.nfl.round)} round, ${ordn(c.nfl.pick)} overall`}</p>`:''}${titles.map(h=>`<p class="band">${h.year}: ${h.champ}</p>`).join('')}${aws.map(h=>`<p class="band">${h.year}: ${h.aw}</p>`).join('')}`,
    [{l:'CAREER STATS',fn:()=>{closeModal();careerStats();}},{l:'MAIN MENU',alt:true,fn:()=>{closeModal();$('season').classList.add('hide');toTitle();refreshTitle();}}]);
}
function careerStats(){
  const c=S.c,rows=c.hist.map(h=>`<tr><td>${h.year}</td><td>${h.team} ${CLS2[h.yr]}</td><td>${h.rec}</td><td>${h.st.cmp}/${h.st.att}</td><td>${h.st.pyd}</td><td>${h.st.ptd}/${h.st.int}</td><td>${h.st.ryd}/${h.st.rtd}</td></tr>`).join('');
  const cur=!c.over&&c.log.length&&!c.hist.some(h=>h.year===S.year&&h.team===S.team)?(()=>{const s=sumStats(c.log.map(x=>x.st)),R=S.tbl[S.team];return`<tr class="cur"><td>${S.year}</td><td>${S.team} ${CLS2[c.yr]}</td><td>${R.w}-${R.l}</td><td>${s.cmp}/${s.att}</td><td>${s.pyd}</td><td>${s.ptd}/${s.int}</td><td>${s.ryd}/${s.rtd}</td></tr>`;})():'';
  const all=sumStats([...c.hist.map(h=>h.st),...(cur?c.log.map(x=>x.st):[])]);
  modal('CAREER STATS',`<table class="ctab"><tr><th>YR</th><th>SCHOOL</th><th>W-L</th><th>C/A</th><th>YDS</th><th>TD/INT</th><th>RUSH/TD</th></tr>${rows}${cur}
    <tr class="tot"><td>ALL</td><td></td><td></td><td>${all.cmp}/${all.att}</td><td>${all.pyd}</td><td>${all.ptd}/${all.int}</td><td>${all.ryd}/${all.rtd}</td></tr></table>
    <p>Passer rating ${qbRate(all).toFixed(1)}. NIL earned ${money(c.cash)}${c.deals.length?` from ${c.deals.length} deals`:''}.</p>`,
    [{l:'CLOSE',fn:closeModal}]);
}

/* ---------- career panel on the season screen ---------- */
function careerPanel(){
  const el=$('sCareer'),c=S&&S.c;if(!el)return;if(!c){el.classList.add('hide');return;}el.classList.remove('hide');
  const T=team(S.team),st=sumStats(c.log.map(x=>x.st));
  const games=c.log.map(x=>`<div class="cg"><span>W${x.wk}</span><span>${x.us>x.them?'W':x.us<x.them?'L':'T'} ${x.us}-${x.them} ${team(x.opp).id}${x.sim?'*':''}</span><span>${x.st.cmp}/${x.st.att} ${x.st.pyd}</span><span>${x.st.ptd}/${x.st.int}</span><span>${x.st.ryd}${x.st.rtd?'/'+x.st.rtd:''}</span></div>`).join('');
  el.innerHTML=`<div class="sph">${c.over?'Career complete':`${CLS[c.yr]} QB`} <span class="dim">year ${Math.min(c.yr,4)} of 4${c.hard?'  medical redshirt':''}${c.out?'  injured, out for the season':''}</span></div>
    <div class="ctop"><div class="cnum" style="background:${T.c1};color:${light(T.c2)}">${c.num}</div><div class="cinfo"><b>${escH(c.name.toUpperCase())}</b>
    <span>${T.name}  |  RATING ${c.ovr}  |  NIL ${money(c.cash)}</span><div class="fame"><i style="width:${clamp(c.fame,0,100)}%"></i><em>FAME ${Math.round(c.fame)}</em></div></div></div>
    ${c.log.length?`<div class="cg ch"><span>WK</span><span>RESULT</span><span>C/A YDS</span><span>TD/INT</span><span>RUSH</span></div>${games}<div class="cg ct"><span>SZN</span><span>${S.tbl[S.team].w}-${S.tbl[S.team].l}</span><span>${st.cmp}/${st.att} ${st.pyd}</span><span>${st.ptd}/${st.int}</span><span>${st.ryd}${st.rtd?'/'+st.rtd:''}</span></div>`:'<div class="dim" style="padding:6px 0">No games yet this season.</div>'}
    <div class="cbtns"><button class="sbtn" id="cCover"${c.covers.length?'':' disabled'}>THE YARD</button><button class="sbtn" id="cStats">CAREER STATS</button></div>`;
  $('cCover').onclick=()=>{sfx('click');if(c.covers.length)showCover(c.covers[c.covers.length-1]);};
  $('cStats').onclick=()=>{sfx('click');careerStats();};
}
// after a game: the cover of The Yard, then any NIL offer
function careerPopups(){
  const c=S&&S.c;if(!c)return;
  if(c.pendMag&&c.covers.length){c.pendMag=false;saveLocal();showCover(c.covers[c.covers.length-1],()=>{if(c.pendNIL)showNIL(c.pendNIL);});return;}
  if(c.pendNIL)showNIL(c.pendNIL);
}

/* ---------- season screen ---------- */
function siteWord(g){return g.site==='H'?'vs':g.site==='A'?'at':'vs';}
function showSeason(){
  G.season=false; toTitle(); $('title').classList.add('hide'); $('season').classList.remove('hide');
  if(!S.c){ensureCareer(showSeason);return;}
  const T=team(S.team),R=S.tbl[S.team],g=curGame();
  $('sTitle').textContent=`${T.name} ${T.mascot}`;
  $('sYear').textContent=`${S.year} season`;
  $('sRec').textContent=`${R.w}-${R.l}${R.t?'-'+R.t:''}`+(T.conf!=='OTHER'?`  ${T.conf} ${R.cw}-${R.cl}`:'');
  // next game card
  const nx=$('sNext');
  if(S.done||!g){
    const P=S.post;
    nx.innerHTML=`<div class="nk">Season complete</div><div class="nt">${T.name} finished ${R.w}-${R.l}${R.t?'-'+R.t:''}</div>`+
      (P.swac?`<div class="nm">SWAC champion: ${team(P.swac).name}${P.swacScore?` (${P.swacScore})`:''}</div>`:'')+
      (P.meac?`<div class="nm">MEAC champion: ${team(P.meac).name}</div>`:'')+
      (P.bowl?`<div class="nm" style="color:#ffd23a">Black College National Champion: ${team(P.bowl).name}${P.bowlScore?` (${P.bowlScore})`:''}</div>`:'')+
      (P.bowl===S.team?`<div class="nt" style="margin-top:10px">BLACK COLLEGE NATIONAL CHAMPIONS</div>`:'')+
      `<div class="nb"><button class="pbtn" id="sNew">${S.c.over?'NEW CAREER':'FINISH SEASON'}</button>${S.c.over?'<button class="pbtn alt" id="sCar">CAREER STATS</button>':''}</div>`;
    $('sNew').onclick=()=>{sfx('click');if(S.c.over){const t=S.team;askName((n,num)=>{S=newSeason(t,new Date().getFullYear());S.c=newCareer(n,num);S.c.schools=[t];saveLocal();refreshTitle();showSeason();});}else seasonEnd();};
    if($('sCar'))$('sCar').onclick=()=>{sfx('click');careerStats();};
  }else{
    const O=team(g.opp);
    const kind=g.kind==='champ'?'SWAC CHAMPIONSHIP':g.kind==='bowl'?'BLACK COLLEGE CHAMPIONSHIP  SWAC vs MEAC':`WEEK ${g.wk}`;
    nx.innerHTML=`<div class="nk">${kind}  ${fmtDate(g.date)}${g.hc?'  <span class="hcb">HOMECOMING</span>':''}</div>
      <div class="nt">${g.title}</div>
      <div class="nm"><span style="color:${light(O.c2)}">${siteWord(g)} ${O.name} ${O.mascot}</span></div>
      <div class="nm dim">${g.site==='N'?'Neutral site, ':''}${g.city}  |  OFF ${O.off} DEF ${O.def}  |  ${S.tbl[O.id].w}-${S.tbl[O.id].l}</div>
      <div class="nstory">${escH(storyFor(g))}</div>
      ${S.c.out?`<div class="nm dim">Out for the season with ${escH(S.c.outWhat||'an injury')}. Sim the games from the sideline.</div>`:''}<div class="nb">${S.c.out?'':`<button class="pbtn" id="sPlay">${S.cur?'RESUME GAME':'PLAY GAME'}</button>`}<button class="pbtn${S.c.out?'':' alt'}" id="sSim">SIM GAME</button></div>`;
    if($('sPlay'))$('sPlay').onclick=()=>{sfx('click');playSeasonGame();};
    $('sSim').onclick=()=>{sfx('click');const [us,them]=simScore(withQB(T),O,g.site==='H');finishWeek(us,them,true);flash(us>them?`WIN ${us}-${them}`:`LOSS ${us}-${them}`,us>them?'#ffd23a':'#ff6b6b');showSeason();};
  }
  // schedule
  $('sSched').innerHTML=S.games.map((x,i)=>{
    if(x.bye)return`<div class="srow bye"><span class="sd">${fmtDate(x.date)}</span><span class="so">Open date</span></div>`;
    const O=team(x.opp),r=x.res,cur=i===S.week&&!S.done;
    const rs=r?`<span class="sr ${r.us>r.them?'w':r.us<r.them?'l':''}">${r.us>r.them?'W':r.us<r.them?'L':'T'} ${r.us}-${r.them}${r.sim?'*':''}</span>`:'<span class="sr"></span>';
    return`<div class="srow${cur?' cur':''}${x.hc?' hc':''}"><span class="sd">${fmtDate(x.date)}</span><span class="so"><b>${siteWord(x)} ${O.name}</b><i>${x.title}${x.hc?' (Homecoming)':''}</i></span>${rs}</div>`;
  }).join('')+roadRows()+`<div class="snote">* simulated</div>`;
  // standings
  const tbl=(ids,label)=>`<div class="sth">${label}</div>`+rank(ids).map(id=>{const t=S.tbl[id];return`<div class="stl${id===S.team?' me':''}"><span>${team(id).name}</span><span>${t.cw}-${t.cl}</span><span>${t.w}-${t.l}</span></div>`;}).join('');
  $('sStand').innerHTML=T.conf==='SWAC'?tbl(EAST,'SWAC East')+tbl(WEST,'SWAC West'):T.conf==='MEAC'?tbl(TEAMS.filter(t=>t.conf==='MEAC').map(t=>t.id),'MEAC'):
    tbl(TEAMS.filter(t=>t.conf==='OTHER').map(t=>t.id),'Independents (CAA)')+tbl(TEAMS.filter(t=>t.conf==='MEAC').map(t=>t.id),'MEAC');
  careerPanel(); careerPopups();
}
function roadRows(){
  if(S.done)return'';
  const P=S.post,rows=[],T=team(S.team),has=k=>S.games.some(g=>g.kind===k);
  if(T.conf==='SWAC'&&P.stage===0&&!has('champ'))rows.push([decSat(S.year,1),'SWAC Championship','SWAC East champion vs SWAC West champion']);
  if(P.stage<2&&!has('bowl'))rows.push([decSat(S.year,2),'Black College Championship','SWAC champion vs MEAC champion, Atlanta']);
  return rows.map(([d,n,sub])=>`<div class="srow road"><span class="sd">${fmtDate(d)}</span><span class="so"><b>${n}</b><i>${sub}</i></span><span class="sr"></span></div>`).join('');
}
function playSeasonGame(){
  const g=curGame(); if(!g)return;
  $('season').classList.add('hide');
  G.home=team(S.team); G.away=team(g.opp); G.season=true; G.gameTitle=g.title; G.homecoming=!!g.hc;
  startGame(S.cur);
}
// called at every snap setup during a season game so a closed tab can resume
function seasonCheckpoint(){
  if(!G.season||!S)return;
  S.cur={score:G.score.slice(),quarter:G.quarter,clock:G.clock,ballOn:G.ballOn,down:G.down,toGo:G.toGo,ballY:G.ballY,ot:G.ot,twoPt:G.twoPt,hurry:G.hurry,form:G.form,to:G.to,pending:G.pending,tmw:G.tmw,qbst:G.qbst};
  saveLocal();
}
function seasonFinal(){
  const [h,a]=G.score; G.season=false; finishWeek(h,a,false);
}
$('sSave').onclick=()=>{sfx('click');downloadSave();};
$('sCode').onclick=()=>{sfx('click');showCode();};
$('sLoad').onclick=()=>{sfx('click');loadPrompt();};
$('sMenu').onclick=()=>{sfx('click');$('season').classList.add('hide');toTitle();refreshTitle();};

refreshTitle();
/* ================= LOOP ================= */
function updateCamera(dt){
  let fx,fy;
  const live=G.phase==='live'||G.phase==='dead'||G.phase==='resolving';
  const passPre=G.phase==='live'&&G.play&&G.play.t==='pass'&&G.holder===G.qb&&!G.carrier&&!G.ball.air;
  let deep=0;
  if(passPre){deep=G.qb.x+14;for(const r of G.routeRecs)deep=Math.max(deep,r.x+3);deep=Math.min(deep,G.qb.x+44);}
  if(G.phase==='title'||G.phase==='final'||(G.phase==='modal'&&!G.ents.length)){fx=60+Math.sin(G.time*0.12)*30;fy=-12;}
  else if(G.phase==='halftime'){fx=60;fy=MIDY-4;}
  else if(passPre){fx=(G.qb.x+deep)/2+1;fy=MIDY;}
  else if(G.ball.air){fx=(G.ball.x+G.ball.tx)/2;fy=(G.ball.y+G.ball.ty)/2;}
  else if(G.holder&&G.phase!=='presnap'){fx=G.holder.x+5;fy=G.holder.y;}
  else{fx=losX()+6;fy=G.ballY;}
  let zt=!G.camZoom?1:live?1.6:G.phase==='presnap'?1.15:1;
  if(passPre)zt=clamp(VW/(PXX*(deep-G.qb.x+12)),ZMIN,G.camZoom?1.3:1);
  else if(G.ball.air&&G.camZoom)zt=Math.min(1.3,Math.max(ZMIN,VW/(PXX*(Math.abs(G.ball.tx-G.ball.sx)+14))));
  cam.z+=(zt-cam.z)*(1-Math.exp(-dt*(passPre||G.ball.air?4:2.2)));
  const vw=WW/PXX, tx=clamp(fx-vw/2,-5,125-vw), k=1-Math.exp(-dt*(G.phase==='live'?6:2.5));
  cam.x+=(tx-cam.x)*k;
  const ch=VH/cam.z, ty=clamp(fieldTop+fy*PXY-ch*0.55,0,WH-ch);
  cam.y=(cam.y==null?ty:cam.y+(ty-cam.y)*k);
}
let last=performance.now();
function loop(now){
  const dt=Math.min(0.05,(now-last)/1000); last=now;
  if(!G.paused&&!rotLock){
    G.time+=dt;
    if(G.phase==='live')updateLive(G.aiming?dt*0.6:dt);
    else if(G.phase==='motion')updateMotion(dt);
    else if(G.phase==='dead'){G.deadT-=dt;if(G.deadT<=0){G.phase='resolving';resolvePlay();}}
    tickClock(dt);
    if(G.phase==='halftime')G.htT+=dt;
    if(G.bandT>0)G.bandT-=dt; if(G.cheerT>0)G.cheerT-=dt; if(G.shake>0)G.shake-=dt;
    for(const f of G.floats)f.t+=dt; G.floats=G.floats.filter(f=>f.t<1.2);
    updateFx(dt);
    updateCam3(dt);
  }
  render3(); updateSit(); updateRcvPad();
  { const show=!!G.practice&&G.phase==='presnap'&&!G.paused&&!$('modal').classList.contains('show'); const rb=$('readyBtn'); if(rb.classList.contains('hide')===show)rb.classList.toggle('hide',!show); }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
}
