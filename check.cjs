const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const elements=new Map();let handler;
const noop=()=>{};const ctx=new Proxy({},{get:(_,key)=>key==="createRadialGradient"?()=>({addColorStop:noop}):noop,set:()=>true});
function el(id){if(!elements.has(id))elements.set(id,{style:{},setAttribute:noop,focus:noop,classList:{add:noop,remove:noop,toggle:noop},getBoundingClientRect:()=>({width:900,height:590}),getContext:()=>ctx,addEventListener:noop,querySelector:()=>el(id+'child')});return elements.get(id);}
const box={console,Math,JSON,devicePixelRatio:1,document:{getElementById:el,querySelectorAll:()=>[],addEventListener:(type,fn)=>handler=fn},window:{addEventListener:noop},localStorage:{getItem:()=>null,setItem:noop},ResizeObserver:class{observe(){}},requestAnimationFrame:noop,setInterval:noop,setTimeout:noop,clearTimeout:noop};vm.createContext(box);vm.runInContext(fs.readFileSync('dist/gallery.js','utf8'),box);vm.runInContext(fs.readFileSync('dist/abilities.js','utf8'),box);vm.runInContext(fs.readFileSync('dist/mobs.js','utf8'),box);vm.runInContext(fs.readFileSync('dist/bosses.js','utf8'),box);vm.runInContext(fs.readFileSync('dist/audio.js','utf8'),box);vm.runInContext(fs.readFileSync('dist/expansion.js','utf8'),box);vm.runInContext(fs.readFileSync('dist/game.js','utf8'),box);
box.fsInstructionsHTML=fs.readFileSync('dist/index.html','utf8');box.handler=handler;vm.runInContext(`
const chooseWaveTrait=rollWaveTrait;rollWaveTrait=()=>{s.waveTrait=null;};begin();for(let i=0;i<600;i++)update(1/60);draw();
if(!Number.isFinite(hp)||enemies.length===0)throw Error('Combat simulation failed');
for(let j=1;j<=6;j++){s.garden=j;enemies=[];spawn(true);let b=enemies[0];b.cool=0;update(.016);draw();b.hp=0;update(.016);if(s.garden!==j+1)throw Error('Boss progression failed '+j);}
s.inventory=fresh().inventory;s.nectar=10000;tab='petals';render();addPetal(1,0);addPetal(1,0);if(item(1,0).n!==3)throw Error('Inventory');
s.xp=100;xp(0);if(s.level<2)throw Error('Level growth');
tab='research';render();$('rebirth').onclick();if(s.garden!==1||s.rebirth!==1||s.seeds===0)throw Error('Rebirth');
s.inventory=fresh().inventory;s.loadout=fresh().loadout;addPetal(1,0);addPetal(1,0);clearArena();hp=maxHP();running=true;
toggleInventory(true);const before=elapsed;frame(1000);if(elapsed!==before)throw Error('Inventory must pause combat');toggleInventory(false);
const click=dataset=>handler({target:{closest:()=>({dataset})}});
equipSlot=0;click({equip:'1,0'});if(s.loadout[0].t!==1||petalLife(0).cool!==4)throw Error('Equip cooldown');
click({equip:'1,0'});click({equip:'1,0'});const owned=s.loadout.filter(p=>p.t===1&&p.r===0).length;click({equip:'1,0'});if(s.loadout.filter(p=>p.t===1&&p.r===0).length!==owned)throw Error('Over-equipping');
clearArena();damagePetal(0,1e6);if(petalLife(0).hp!==0||petalLife(0).cool!==4)throw Error('Petal break');
spawnClock=100;for(let i=0;i<450;i++)update(.02);if(petalLife(0).cool!==0||petalLife(0).hp!==petalHP(s.loadout[0]))throw Error('Petal regrowth');
for(let i=0;i<10;i++)addPetal(2,0);click({fuse:'2,0'});craftBatch(true);if(!item(2,1)||item(2,0).n!==0)throw Error('Fusion');
clearArena();angle=0;shots=[{x:player.x+57,y:player.y,vx:0,vy:0,life:5,r:5}];const healthBefore=petalLife(0).hp;update(.001);if(shots.length!==1||petalLife(0).hp<healthBefore)throw Error('Projectiles must pass through petals without damaging them');
shots[0].x=player.x;shots[0].y=player.y;hp=maxHP();const projectileHP=hp;update(.001);if(shots.length!==1||shots[0].hp!==2||projectileHP-hp!==28.5)throw Error('Unblocked projectile must still damage flower');
console.log('PASS: inventory pause, equip limits, swap cooldown, break/regrowth, fusion and projectiles passing through petals');
// Five-petal crafting protects equipped copies and creates no items with insufficient stock.
s.bestLevel=1;s.research.slots=0;s.inventory=[{t:0,r:0,n:9}];s.loadout=Array.from({length:5},()=>({t:0,r:0}));recipe=[0,0];craftBatch(true);if(item(0,1))throw Error('Craft used equipped petals');addPetal(0,0);craftBatch(false);if(item(0,0).n!==5||item(0,1).n!==1)throw Error('Craft accounting');
s.bestLevel=1;s.research.slots=0;s.level=4;s.xp=0;xp(needXP());if(slotCount()!==6||s.loadout.length!==6)throw Error('Level slot unlock');s.level=1;if(slotCount()!==6)throw Error('Permanent milestone');s.bestLevel=100;s.research.slots=100;syncSlots();if(slotCount()!==20||s.loadout.length!==20)throw Error('Slot cap');
// Exercise each ability in controlled combat.
s.bestLevel=1;s.research.slots=0;s.garden=1;s.loadout=[{t:8,r:0}];clearArena();angle=0;spawnClock=100;enemies=[{x:player.x+57,y:player.y,r:15,hp:1e5,max:1e5,speed:0,kind:0,boss:false,t:0,hit:0,slow:0}];update(.01);if(!enemies[0].poisonTime)throw Error('Poison application');const poisoned=enemies[0];s.loadout=[{t:0,r:0}];const prev=poisoned.hp;update(.1);if(poisoned.hp>=prev)throw Error('Poison ticks');
s.loadout=[{t:9,r:0}];clearArena();enemies=Array.from({length:4},(_,i)=>({x:player.x+70+i*20,y:player.y,r:12,hp:100,max:100,speed:0,kind:0,boss:false,t:0,hit:0,slow:0}));triggerHitAbility(0,enemies[0],player.x+57,player.y);if(enemies.some(e=>e.hp===100)||arcs.length!==4)throw Error('Chain lightning');
s.loadout=[{t:12,r:0}];clearArena();updateAbilities(.01,57);updateAbilities(5,57);if(summons.length!==2)throw Error('Summoning');draw();
s.loadout=[{t:10,r:0}];clearArena();if(activeCount(10)!==1)throw Error('Speed passive');damagePetal(0,1000);if(activeCount(10)!==0)throw Error('Broken passive');
s.loadout=[{t:11,r:0}];clearArena();angle=0;spawnClock=100;enemies=[{x:player.x+57,y:player.y,r:15,hp:1e5,max:1e5,speed:0,kind:0,boss:false,t:0,hit:0,slow:0}];const ex=enemies[0].x;update(.01);if(enemies[0].x<=ex)throw Error('Knockback');
s.rebirth=0;if(petalHP({t:0,r:0})!==7)throw Error('Reduced health');
// Every actual drop must match the corresponding gallery table, and all petals have a source.
const reachable=new Set();for(let k=0;k<MOB_SPECIES.length;k++){const mob=MOB_SPECIES[k],e={boss:mob.bossKind!==undefined,kind:mob.bossKind??mob.kind,tier:mob.tier,rareId:mob.spawn?mob.id:undefined,mini:mob.mini};mob.drops.forEach(t=>reachable.add(t));s.mobDrops[mob.id]={};s.mobKills[mob.id]=0;recordMobKill(e);for(let n=0;n<100;n++)rollMobLoot(e);if(s.mobKills[mob.id]!==1)throw Error('Gallery kill count');if(Object.keys(s.mobDrops[mob.id]).some(t=>!mob.drops.includes(Number(t))))throw Error('Loot mismatch');if(e.boss&&Object.values(s.mobDrops[mob.id]).reduce((a,n)=>a+n,0)!==300)throw Error('Boss loot quantity');}if(reachable.size!==22)throw Error('Missing petal drop source');renderGallery();if(!$('mob-gallery').innerHTML.includes('Scarlet Ladybug'))throw Error('Gallery display');
s.garden=1;s.level=1;s.loadout=[{t:0,r:0}];clearArena();spawnClock=100;hp=30;update(1);if(hp<36)throw Error('Healing buff');if(needXP()!==20||quota()>7)throw Error('Progression buff');
s.loadout=[{t:15,r:0}];clearArena();hp=100;hitFlash=0;hurt(10);if(Math.abs(hp-91.2)>.01)throw Error('Aegis');
s.loadout=[{t:14,r:0}];clearArena();spawnClock=100;drops=[{x:player.x+250,y:player.y,n:1,xp:1}];const dropX=drops[0].x;update(.01);if(drops[0].x>=dropX)throw Error('Lodestone pickup');
s.loadout=[{t:13,r:0}];clearArena();angle=0;spawnClock=100;enemies=[{x:player.x+57,y:player.y,r:15,hp:1e5,max:1e5,speed:0,kind:0,boss:false,t:0,hit:0,slow:0}];update(.01);if(!enemies[0].burnTime)throw Error('Ember');
s.loadout=[{t:16,r:0}];clearArena();angle=0;spawnClock=100;hp=30;enemies=[{x:player.x+57,y:player.y,r:15,hp:1e5,max:1e5,speed:0,kind:0,boss:false,t:0,hit:0,slow:0}];update(.01);if(hp<=30.06)throw Error('Bloodroot');
const savedRandom=Math.random;Math.random=()=>0;s.loadout=[{t:17,r:0}];clearArena();enemies=[{x:player.x+100,y:player.y,r:12,hp:100,max:100,speed:0,kind:0,boss:false,t:0,hit:0,slow:0}];triggerHitAbility(0,enemies[0],player.x+57,player.y);updateAbilities(.2,57);if(enemies[0].hp>=100||novas.length!==1)throw Error('Starburst');draw();
// Starburst must damage exactly once as its ring crosses a target, kill, award loot and repeat.
s.garden=1;s.wave=1;s.waveKills=0;s.bestLevel=1;s.research.slots=0;s.level=1;s.loadout=[{t:17,r:0}];clearArena();angle=0;spawnClock=100;enemies=[{x:player.x+57,y:player.y,r:12,hp:20,max:20,speed:0,kind:0,boss:false,t:0,hit:0,slow:0}];const killBefore=s.kills;for(let i=0;i<30;i++)update(.02);if(enemies.length||s.kills!==killBefore+1)throw Error('Starburst kill/reward integration');
clearArena();enemies=[{x:player.x+150,y:player.y,r:12,hp:1000,max:1000,speed:0,kind:0,boss:false,t:0,hit:0,slow:0}];triggerHitAbility(0,enemies[0],player.x+57,player.y);updateAbilities(.3,57);const afterHit=enemies[0].hp;updateAbilities(.2,57);if(enemies[0].hp!==afterHit)throw Error('Repeated nova hit');for(let i=0;i<130;i++)updateAbilities(.02,57);triggerHitAbility(0,enemies[0],player.x+57,player.y);updateAbilities(.3,57);if(enemies[0].hp>=afterHit)throw Error('Starburst recast');
// Elites are stronger and use distinct attacks; champion projectiles reach combat.
s.garden=4;clearArena();spawn(false,0);spawn(false,1);spawn(false,2);const normal=enemies[0],elite=enemies[1],champ=enemies[2];if(elite.hp/(30+elite.kind*15)<=normal.hp/(30+normal.kind*15)||champ.hp/(30+champ.kind*15)<=elite.hp/(30+elite.kind*15))throw Error('Hard mob health');elite.cool=0;champ.cool=0;s.loadout=[{t:0,r:0}];update(.01);if(elite.charge<=0||shots.length<3)throw Error('Elite/champion attacks');draw();
if(lootProfile({boss:true},1).floor<2||lootProfile({tier:1},1).floor!==1||lootProfile({tier:2},1).floor!==2)throw Error('Loot rarity floors');if(lootProfile({boss:true},10).rolls!==6)throw Error('Late boss reward scaling');
s.garden=1;s.inventory=[];rollMobLoot({boss:true,kind:0});if(s.inventory.some(p=>p.r<2)||s.inventory.reduce((n,p)=>n+p.n,0)!==3)throw Error('Boss guaranteed rare drops');
s.loadout=[{t:18,r:0}];clearArena();if(Math.abs(orbitSpeed()-1.35)>.001)throw Error('Whirligig orbit bonus');damagePetal(0,100);damagePetal(0,Infinity);if(petalLife(0).hp!==Infinity||petalLife(0).cool!==0||Math.abs(orbitSpeed()-1.35)>.001||petalHealthRatio(0)!==1)throw Error('Unbreakable Whirligig');s.loadout=Array.from({length:20},()=>({t:18,r:0}));clearArena();if(orbitSpeed()!==4||orbitRadius(19,57)!==83)throw Error('Orbit rings and bonus cap');draw();
console.log('PASS: Starburst wave hits, kills, rewards, recasts, elite/champion stats and attacks, loot rarity floors, late-boss loot, Whirligig and 20-petal rendering');
console.log('PASS: gallery kill tracking, matching loot tables, every petal obtainable, boss rewards, healing, progression, Aegis, Lodestone, Ember, Bloodroot and Starburst');
console.log('PASS: protected batch crafting, permanent slot milestones, 20-slot cap, poison, lightning chains, summons, speed passive and knockback');
s.bestLevel=1;s.level=1;s.research.slots=0;s.inventory=[{t:1,r:0,n:2},{t:1,r:1,n:1},{t:0,r:0,n:2}];s.loadout=[{t:1,r:1},{t:1,r:0},{t:1,r:0},{t:0,r:0},{t:0,r:0}];clearArena();running=true;addPetal(1,2);if(s.loadout[1].r!==2||s.loadout.filter(p=>p.t===1&&p.r===2).length!==1)throw Error('Auto upgrade weakest slot');if(petalLife(1).cool!==4||item(1,0).n!==2)throw Error('Auto equip regrowth or retained inventory');addPetal(1,2,2);if(s.loadout.filter(p=>p.t===1&&p.r===2).length!==3)throw Error('Batch auto upgrade');const layout=JSON.stringify(s.loadout);addPetal(1,0);addPetal(2,3);if(JSON.stringify(s.loadout)!==layout)throw Error('Auto downgrade or unrelated replacement');
for(let garden=1;garden<=30;garden++){const profile=lootProfile({boss:true},garden);if(profile.chance!==1||profile.bonus!==.07||profile.rolls!==3+Math.min(3,Math.floor((garden-1)/3))||profile.floor!==Math.min(MAX_RARITY,Math.floor((garden-1)/2)+2))throw Error('Boss drop profile changed');}if(lootProfile({tier:1},1).chance!==.8||lootProfile({tier:1},1).bonus!==.035||lootProfile({tier:2},1).bonus!==.05)throw Error('Elite adjustment');
s.garden=1;s.wave=1;s.waveKills=0;s.research.fortune=0;s.seeds=0;clearArena();die({boss:false,kind:0,tier:0,x:0,y:0});if(Math.abs(drops[0].xp-12*1.32)>.0001||drops[0].n!==12)throw Error('Reduced mob XP without nectar change');
s.bestLevel=100;s.research.slots=100;s.inventory=[{t:0,r:0,n:48}];s.loadout=Array.from({length:48},()=>({t:0,r:0}));petalState=Array.from({length:48},()=>({hp:1,cool:0}));equipSlot=47;syncSlots();if(s.loadout.length!==20||petalState.length!==20||equipSlot!==19||item(0,0).n!==48||available(item(0,0))!==28)throw Error('Old save cap migration loses petals');render();if(!$('slot-progress').textContent.includes('All 20'))throw Error('Slot cap display');const slotResearch=s.research.slots;click({upgrade:'slots'});if(s.research.slots!==slotResearch)throw Error('Research exceeds cap');
console.log('PASS: 20-slot migration preserves all owned petals and disables further slot research');
console.log('PASS: auto-equip weakest same-type slot, batch copy limits, retained petals, no downgrade, lower mob XP, elite tuning, reduced high-rarity bonus rates across 30 gardens');
s.garden=1;s.wave=1;s.rebirth=0;clearArena();for(let tier=0;tier<=2;tier++){spawn(false,tier);const e=enemies[enemies.length-1];if(Math.abs(e.hp-(30+e.kind*15)*(1+tier*2.5)*1.5)>.001||Math.abs(e.speed-(26+e.kind*8)*(1+tier*.2)*1.2)>.001)throw Error('Increased mob difficulty');}spawn(true);const newBoss=enemies[enemies.length-1];if(newBoss.hp!==5400||newBoss.damageScale!==1.3||newBoss.speed!==43.2)throw Error('Increased boss difficulty');
bossShake=0;const beforeImpact=particles.length;bossImpact(newBoss,6);const calmShake=bossShake;newBoss.hp=newBoss.max/4;bossImpact(newBoss,6);if(calmShake<=0||bossShake<=calmShake||particles.length<=beforeImpact)throw Error('Boss effects must intensify as health falls');
console.log('PASS: tougher health and speed for regular mobs, elites, champions and bosses');
const early=difficulty(1,1),later=difficulty(4,1),lateWave=difficulty(4,5);if(early.health!==1||later.health<6||later.damage<2||lateWave.health<=later.health||lateWave.damage<=later.damage||lateWave.attacks<=later.attacks||lateWave.speed<=later.speed)throw Error('Progressive difficulty curve');if(difficulty(100,5).speed>2.25||difficulty(100,5).attacks>2.5)throw Error('Difficulty speed limits');
console.log('PASS: sharply increasing garden and wave health, damage, speed, and attack pressure');
for(const type of [9,17]){s.garden=1;s.wave=1;s.bestLevel=1;s.research.slots=0;s.loadout=[{t:type,r:0}];clearArena();angle=0;spawnClock=100;enemies=[{x:player.x+150,y:player.y,r:12,hp:1000,max:1000,speed:0,kind:0,boss:false,t:0,hit:0,slow:0}];for(let j=0;j<5;j++)update(.02);if(arcs.length||novas.length||enemies[0].hp!==1000)throw Error('Special triggered without contact');angle=0;enemies[0].x=player.x+57;update(.001);if(type===9&&arcs.length!==1)throw Error('Thunderbell contact trigger');if(type===17&&novas.length!==1)throw Error('Starburst contact trigger');let effects=type===9?arcs.length:novas.length;triggerHitAbility(0,enemies[0],player.x+57,player.y);if((type===9?arcs.length:novas.length)<=effects)throw Error('Contact special still has a cooldown');effects=type===9?arcs.length:novas.length;damagePetal(0,1000);petalLife(0).ability=0;triggerHitAbility(0,enemies[0],player.x+57,player.y);if((type===9?arcs.length:novas.length)!==effects)throw Error('Broken petal special');}
s.rebirth=0;if(petalHP({t:17,r:0})!==12.5||petalHP({t:17,r:1})!==25)throw Error('Starburst health scaling');
s.loadout=[{t:17,r:0}];clearArena();Math.random=()=>.3;triggerHitAbility(0,{},0,0);if(novas.length)throw Error('Starburst triggered at the 30% cutoff');Math.random=()=>.299;triggerHitAbility(0,{},0,0);if(novas.length!==1)throw Error('Starburst failed below the 30% cutoff');Math.random=savedRandom;
console.log('PASS: Starburst and Thunderbell only activate on physical petal hits, allow immediate repeats, and stay inactive while broken');
s.loadout=[{t:18,r:0}];clearArena();spawnClock=100;for(let j=0;j<10;j++){damagePetal(0,1e20);update(.02);}render();draw();if(petalLife(0).hp!==Infinity||petalHealthRatio(0)!==1||!$('inventory-slots').innerHTML.includes('∞')||$('loadout').innerHTML.includes('NaN'))throw Error('Infinite health display or combat');
s.loadout=[{t:9,r:0}];clearArena();enemies=[{x:player.x+57,y:player.y,r:12,hp:1e6,max:1e6,speed:0,kind:0,boss:false,t:0,hit:0,slow:0}];petalLife(0).ability=99;const lightningBefore=enemies[0].hp;for(let j=0;j<10;j++)triggerHitAbility(0,enemies[0],player.x+57,player.y);if(arcs.length!==10||enemies[0].hp>=lightningBefore)throw Error('Unrestricted lightning');
console.log('PASS: no lightning cooldown, infinite Whirligig health, permanent orbit bonus, and valid infinity displays');
rollWaveTrait=chooseWaveTrait;s.garden=2;s.wave=3;s.waveTrait='horde';const baseQuota=4+s.wave*2+s.garden;if(quota()!==Math.ceil(baseQuota*1.5))throw Error('Horde quota');
s.waveTrait='elites';clearArena();Math.random=()=>0;spawn(false,1);const eliteBoost=enemies[0];s.waveTrait=null;spawn(false,1);if(eliteBoost.hp!==enemies[1].hp*1.75||eliteBoost.damageScale<=enemies[1].damageScale)throw Error('Elite Surge stats');
s.waveTrait='armored';spawn(true);const bossHealth=enemies[2].hp;s.waveTrait=null;spawn(true);if(enemies[3].hp!==bossHealth)throw Error('Trait changed boss stats');
s.waveTrait='horde';s.waveKills=quota()-1;die({boss:false,kind:0,tier:0,x:0,y:0});if(s.wave!==4||!waveTrait().name||s.waveTrait==='horde')throw Error('Wave did not get a new modifier');Math.random=savedRandom;
clearArena();s.waveTrait='horde';update(.001);if(enemies.length!==3)throw Error('Horde must spawn three mobs');while(enemies.length<47)spawn(false,0);spawnClock=0;update(.001);if(enemies.length!==48)throw Error('Horde must respect its cap');
console.log('PASS: wave modifiers change horde quota and elite stats, leave bosses alone, and rotate on wave clear');
s.loadout=[{t:0,r:0}];clearArena();hp=100;keys={};elapsed=0;const mobA={},mobB={};hurt(10,mobA);hurt(10,mobA);hurt(10,mobB);if(hp!==80)throw Error('Different mobs must hit independently');elapsed=.199;hurt(10,mobA);if(hp!==80)throw Error('Same mob hit before 0.2 seconds');elapsed=.2;hurt(10,mobA);if(hp!==60)throw Error('Second hit must double damage');
s.loadout=[{t:0,r:0}];clearArena();angle=0;spawnClock=100;
enemies=[{x:player.x+57,y:player.y,r:15,hp:1e5,max:1e5,speed:0,kind:0,t:0,hit:0,slow:0}];
const beforePetalPush=enemies[0].x;update(.01);if(enemies[0].x<=beforePetalPush)throw Error('Ordinary petals must knock enemies back');
function measureMobPush(r){clearArena();spawnClock=100;hp=100;enemies=[{x:player.x-16,y:player.y,r,hp:1e5,max:1e5,speed:0,kind:0,t:0,hit:0,slow:0,nextPlayerHit:elapsed+1}];const before=player.x;update(.01);return player.x-before;}
const smallPush=measureMobPush(13),largePush=measureMobPush(38);
if(smallPush<=0||largePush<=smallPush||hp<100)throw Error('Enemy shove must scale with size, independently of hit cooldown');
s.research.speed=0;s.loadout=[{t:0,r:0}];
for(const [ox,oy] of [[6,0],[-6,0],[0,6],[0,-6]]){
  clearArena();spawnClock=100;angle=-.001*1.8;
  const mob={x:player.x+57+ox,y:player.y+oy,r:12,hp:1e5,max:1e5,speed:0,kind:0,t:0,hit:0,slow:0};
  enemies=[mob];const beforeX=mob.x,beforeY=mob.y;update(.001);
  if(ox&&(mob.x-beforeX)*ox<=0||oy&&(mob.y-beforeY)*oy<=0)throw Error('Petal knockback must follow contact direction');
}
console.log('PASS: petal contact knocks mobs away from hits on all four sides');
if(RARITIES.length!==18||RC.length!==18||MAX_RARITY!==17)throw Error('Expected eighteen complete rarity definitions');
s.bestLevel=1;s.research.slots=0;s.loadout=fresh().loadout;petalState=[];
for(let r=7;r<MAX_RARITY;r++){
  s.inventory=[{t:2,r,n:5}];recipe=[2,r];
  if(!canMerge(item(2,r)))throw Error('High rarity merge incorrectly blocked');
  renderCollection();renderCrafting();
  if(!$('collection').innerHTML.includes('merge-ready')||!$('collection').innerHTML.includes('petal-art')||!$('collection').innerHTML.includes(RARITIES[r]))throw Error('Colored merge-ready card missing');
  craftBatch(false);
  if(!item(2,r+1)||item(2,r+1).n!==1||item(2,r).n!==0)throw Error('New rarity crafting failed');
}
s.inventory=[{t:2,r:MAX_RARITY,n:5}];recipe=[2,MAX_RARITY];renderCollection();renderCrafting();craftBatch(true);
if(canMerge(item(2,MAX_RARITY))||!$('craft-one').disabled||item(2,MAX_RARITY).n!==5||$('collection').innerHTML.includes('undefined'))throw Error('Maximum rarity not handled');
s.inventory=[{t:0,r:0,n:5}];if(canMerge(item(0,0)))throw Error('Equipped copies must not enable glow');
s.garden=40;s.inventory=[];rollMobLoot({boss:true,kind:0});if(s.inventory.some(p=>p.r!==MAX_RARITY))throw Error('Late-game loot does not reach new rarity cap');
for(let kind=0;kind<4;kind++)drawMob({x:w/2,y:h/2,r:20,kind,boss:false,t:1,hit:0,tier:0});
console.log('PASS: eighteen rarities, higher crafting tiers, maximum-tier handling, glow eligibility, late-game drops and enhanced bug rendering');
s.garden=1;s.wave=1;s.loadout=[{t:0,r:0}];clearArena();spawnClock=100;spawn(true);
const dashBoss=enemies[0];dashBoss.x=player.x-300;dashBoss.y=player.y;dashBoss.cool=0;
update(.01);if(dashBoss.charge||dashBoss.dashWindup)throw Error('Boss dashed outside its radius');
dashBoss.x=player.x-170;dashBoss.cool=0;update(.01);
if(dashBoss.dashWindup!==.5||dashBoss.charge)throw Error('Boss must telegraph before dashing');
const windupX=dashBoss.x;update(.24);update(.25);if(dashBoss.charge||dashBoss.x!==windupX)throw Error('Boss moved before half second');
player.y+=70;update(.01);if(dashBoss.charge!==.75||dashBoss.vy!==0)throw Error('Boss must launch after half second in telegraphed direction');update(.02);if(dashBoss.x<=windupX)throw Error('Boss never launched');
draw();
console.log('PASS: boss dash radius, half-second stationary windup, and locked warning direction');
s.level=1;s.rebirth=0;s.bestLevel=1;s.research=fresh().research;s.loadout=fresh().loadout;clearArena();
const baseMax=maxHP();s.loadout[0]={t:2,r:0};if(maxHP()!==baseMax+35)throw Error('Cactus max health bonus');s.loadout[0]={t:2,r:1};if(maxHP()!==baseMax+70)throw Error('Cactus rarity scaling');hp=maxHP();s.loadout[0]={t:0,r:0};render();if(hp!==baseMax)throw Error('Health must clamp after unequipping Cactus');
s.inventory=fresh().inventory;s.loadout[0]={t:1,r:0};clearArena();hp=maxHP();if(consumeRose(0))throw Error('Rose consumed at full health');hp=maxHP()*.7;const roseCopies=item(1,0).n;
if(!consumeRose(0)||hp!==maxHP()||petalLife(0).cool!==4||petalLife(0).hp!==0||item(1,0).n!==roseCopies)throw Error('Rose heal/regrowth cycle');
if(consumeRose(0))throw Error('Rose consumed during reload');
s.loadout[0]={t:16,r:0};clearArena();damagePetal(0,1e6);if(petalLife(0).cool!==4||petalReload({t:0,r:0})!==8)throw Error('Bloodroot reload must be halved without changing others');
s.loadout=[{t:12,r:0}];clearArena();updateAbilities(.01,57);const heavyBeetle=summons[0];if(heavyBeetle.r!==18||heavyBeetle.mass!==6||heavyBeetle.hp!==72)throw Error('Broodbud heavy summon stats');
enemies=[{x:heavyBeetle.x+20,y:heavyBeetle.y,r:12,hp:1000,max:1000,speed:0,kind:0,t:0,hit:0,slow:0}];const beforeShove=enemies[0].x;updateAbilities(.01,57);if(enemies[0].x<=beforeShove)throw Error('Summon mass does not shove mobs');draw();
console.log('PASS: Cactus health and rarity scaling, Rose consumption without losing inventory, four-second reloads, and heavy Broodbud shove');
s.level=1;s.garden=1;s.wave=1;s.waveTrait=null;s.research=fresh().research;s.loadout=[{t:0,r:0}];
function contactDamageAt(distance){clearArena();spawnClock=100;hp=maxHP();const e={x:player.x+distance,y:player.y,r:12,hp:1e8,max:1e8,speed:0,kind:0,t:0,hit:0,slow:0};enemies=[e];update(.001);return hp<maxHP();}
if(!contactDamageAt(28.5)||contactDamageAt(29.5))throw Error('Mob contact range must match the original size');
s.loadout=[{t:12,r:0}];clearArena();spawnClock=100;updateAbilities(.001,57);
const solidBeetle=summons[0];enemies=[{x:player.x+120,y:player.y,r:20,hp:1e9,max:1e9,speed:35,kind:0,t:0,hit:0,slow:0}];
for(let j=0;j<100;j++){update(.02);if(Math.hypot(solidBeetle.x-enemies[0].x,solidBeetle.y-enemies[0].y)<solidBeetle.r+enemies[0].r-.001)throw Error('Summon phases during combat');}
if(enemies[0].hp>=1e9)throw Error('Solid summon no longer attacks');
enemies[0].x=solidBeetle.x;enemies[0].y=solidBeetle.y;resolveSummonCollisions();if(Math.hypot(solidBeetle.x-enemies[0].x,solidBeetle.y-enemies[0].y)<solidBeetle.r+enemies[0].r)throw Error('Exact-center overlap not resolved');
solidBeetle.x=18;solidBeetle.y=200;enemies[0].x=38;enemies[0].y=200;enemies[0].r=38;enemies[0].boss=true;resolveSummonCollisions();if(Math.hypot(solidBeetle.x-enemies[0].x,solidBeetle.y-enemies[0].y)<56)throw Error('Wall collision phases into boss');
console.log('PASS: original contact range and solid summon collision during pursuit, overlap and wall contact');
s.loadout=[{t:0,r:0}];keys={};clearArena();hp=10000;elapsed=0;const comboA={},comboB={};const dealt=[];
for(let i=0;i<5;i++){elapsed=i*.2;const before=hp;hurt(10,comboA);dealt.push(before-hp);hurt(10,comboA);if(hp!==before-dealt[i])throw Error('Enemy exceeded five hits per second');}
if(dealt.join(',')!=='10,20,30,40,50')throw Error('Per-enemy additive damage ramp incorrect');
const beforeOther=hp;hurt(10,comboB);if(beforeOther-hp!==10)throw Error('Different mob shared combo');
elapsed=1;const resetBefore=hp;hurt(10,comboA);if(resetBefore-hp!==10)throw Error('Damage combo did not reset after one second');
s.level=1;s.garden=1;s.wave=1;s.research=fresh().research;
for(let k=0;k<6;k++){clearArena();s.garden=k+1;spawn(true);const b=enemies[0];b.x=player.x-170;b.y=player.y;const before=b.hp;bossSpecial(b,170,0,170);
if(k===0&&(!b.dashWindup||!bossFields.some(f=>f.type==='stomp')))throw Error('Guardian abilities');
if(k===1&&!bossFields.some(f=>f.type==='thorns'))throw Error('Queen thorns');
if(k===2&&(enemies.length<4||!bossFields.some(f=>f.type==='honey')))throw Error('Empress abilities');
if(k===3&&!bossFields.some(f=>f.type==='stomp'))throw Error('Titan stomp');
if(k===4&&!bossFields.some(f=>f.type==='web'))throw Error('Weaver traps');
if(k===5){bossSpecial(b,170,0,170);bossSpecial(b,170,0,170);if(!bossFields.some(f=>f.type==='thorns')||!bossFields.some(f=>f.type==='stomp'))throw Error('Eternal phases');}
draw();}
clearArena();s.garden=1;hp=maxHP();spawn(true);const trapBoss=enemies[0];bossField(trapBoss,'thorns',player.x,player.y,40,.5,2);const safeHP=hp;updateBossFields(.2);if(hp!==safeHP)throw Error('Telegraph dealt damage');updateBossFields(.31);updateBossFields(.01);if(hp>=safeHP)throw Error('Active thorn trap did not hit');bossField(trapBoss,'web',player.x,player.y,40,0,2);if(bossTerrainSpeed()!==.55)throw Error('Web slow missing');trapBoss.dead=true;updateBossFields(.01);if(bossFields.length)throw Error('Dead boss left active hazards');
console.log('PASS: five hits per second, per-mob additive damage and one-second reset, six boss patterns, warnings, slows and hazard cleanup');
let soundStarts=0,toneStarts=0;
const audioParam=()=>({value:0,setValueAtTime:()=>{},exponentialRampToValueAtTime:()=>{}});
window.AudioContext=class{
constructor(){this.state='running';this.currentTime=0;this.sampleRate=24000;this.destination={};}
createGain(){return{gain:audioParam(),connect:()=>{},disconnect:()=>{}};}
createDynamicsCompressor(){return{threshold:audioParam(),ratio:audioParam(),connect:()=>{}};}
createBuffer(channels,length){const data=new Float32Array(length);return{length,getChannelData:()=>data};}
createBiquadFilter(){return{frequency:audioParam(),Q:audioParam(),connect:()=>{},disconnect:()=>{}};}
createOscillator(){return{frequency:audioParam(),connect:()=>{},disconnect:()=>{},start:()=>toneStarts++,stop:()=>{}};}
createBufferSource(){return{playbackRate:audioParam(),connect:()=>{},disconnect:()=>{},start:()=>soundStarts++,stop:()=>{}};}
};
unlockGameAudio();soundMuted=false;gameAudio.currentTime=1;playHitSound('petal');playHitSound('player');if(soundStarts!==2)throw Error('Missing hit sounds');toggleGameSound();gameAudio.currentTime=2;playHitSound('petal');if(soundStarts!==2)throw Error('Muted audio played');toggleGameSound();playHitSound('petal');if(soundStarts!==3)throw Error('Unmuted audio did not resume');if(gameAudioBus.gain.value!==.025)throw Error('Audio volume not reduced');for(const kind of ['petal','player']){const data=mulchBuffers[kind].getChannelData(0);if(!data.some(n=>Math.abs(n)>.01)||data.some(n=>!Number.isFinite(n)||Math.abs(n)>1))throw Error('Invalid mulch crunch buffer');}
const soundCalls={petal:0,player:0},soundFunction=playHitSound;playHitSound=kind=>soundCalls[kind]++;
s.garden=1;s.wave=1;s.waveTrait=null;s.loadout=[{t:0,r:0}];s.research=fresh().research;s.level=1;clearArena();spawnClock=100;hp=maxHP();
enemies=Array.from({length:2},()=>({x:player.x+28.99,y:player.y,r:12,hp:1e8,max:1e8,speed:0,kind:0,t:0,hit:0,slow:0}));
update(.001);if(enemies.some(e=>e.comboHits!==1)||soundCalls.player!==2)throw Error('Simultaneous contacts did not both register');const hpAfterDoubleHit=hp;update(.001);if(hp<hpAfterDoubleHit)throw Error('Per-enemy hit cooldown changed');
clearArena();spawnClock=100;angle=-.001*1.8;enemies=[{x:player.x+57,y:player.y,r:12,hp:1e8,max:1e8,speed:0,kind:0,t:0,hit:0,slow:0}];update(.001);if(!soundCalls.petal)throw Error('Petal collision did not trigger sound');playHitSound=soundFunction;
console.log('PASS: distinct hit sounds, mute control, petal collision audio, and simultaneous mob damage without changing per-mob combos');
s.loadout=[{t:0,r:0}];clearArena();
for(const [x,y] of [[w/2,h/2],[25,200],[w-25,200],[200,70],[200,h-50]]){
  player.x=x;player.y=y;enemies=[{x:x+6,y:y+2,r:38,hp:1e6,boss:true}];resolvePlayerCollisions();
  if(Math.hypot(player.x-enemies[0].x,player.y-enemies[0].y)<55-.001)throw Error('Mob body overlaps flower');
  if(player.x<25||player.x>w-25||player.y<70||player.y>h-50)throw Error('Collision pushed flower outside arena');
}
clearArena();const rush={x:player.x+200,y:player.y,r:38,hp:1e6,boss:true};stopMobTunnel(rush,player.x-200,player.y,player.x,player.y);if(rush.x>player.x-55+.001)throw Error('Fast dash tunneled through flower');
enemies=[rush];resolvePlayerCollisions();if(Math.hypot(player.x-rush.x,player.y-rush.y)<55)throw Error('Dash contact separation');
console.log('PASS: solid player/enemy bodies, wall separation, and fast-dash tunneling prevention');
s.loadout=[{t:0,r:0}];clearArena();soundMuted=false;const tonesBefore=toneStarts;damagePetal(0,1);if(toneStarts!==tonesBefore)throw Error('Nonlethal damage played a break tone');damagePetal(0,10000);if(toneStarts!==tonesBefore+1)throw Error('Petal break tone missing');damagePetal(0,10000);if(toneStarts!==tonesBefore+1)throw Error('Broken petal repeated its tone');soundMuted=true;playPetalBreakSound();if(toneStarts!==tonesBefore+1)throw Error('Muted break tone played');soundMuted=false;s.loadout=[{t:18,r:0}];clearArena();damagePetal(0,Infinity);if(toneStarts!==tonesBefore+1)throw Error('Unbreakable petal played a break tone');
console.log('PASS: lower sound volume, electronic tone only when a petal breaks, and mute support');
s.garden=1;s.wave=1;s.level=1;s.research=fresh().research;s.loadout=[{t:0,r:0}];clearArena();hp=maxHP();keys={};
const impactTitan={boss:true,kind:3,hp:1000,max:1000,damageScale:1};
if(knockbackImpactDamage(impactTitan)!==5||knockbackImpactDamage({boss:true,kind:0})!==0||knockbackImpactDamage({boss:false,kind:3})!==0)throw Error('Titan-only impact bonus');
bossField(impactTitan,'stomp',player.x-50,player.y,200,0,2);const beforeTitanImpact=hp,beforeTitanPush=player.x;updateBossFields(.2);
if(beforeTitanImpact-hp!==25||player.x<=beforeTitanPush)throw Error('Titan stomp must push and deal five extra base damage');
const beforeBlockedImpact=hp;updateBossFields(.001);if(hp!==beforeBlockedImpact)throw Error('Impact bypassed per-enemy hit limit');
console.log('PASS: Titan knockback adds small impact damage and keeps the per-enemy hit timer');
const smallMob={r:13,max:60,tier:0},largeMob={r:32,max:60,tier:0},strongMob={r:32,max:600,tier:1},ordinaryPetal={t:0,r:0},ramPetal={t:11,r:0};
if(petalKnockback(ordinaryPetal,smallMob)<=petalKnockback(ordinaryPetal,largeMob)||petalKnockback(ordinaryPetal,largeMob)<=petalKnockback(ordinaryPetal,strongMob))throw Error('Larger/stronger mobs must resist more');
const normalFraction=petalKnockback(ordinaryPetal,strongMob)/32,ramFraction=petalKnockback(ramPetal,strongMob)/155;if(Math.abs((1-ramFraction)-(1-normalFraction)*.5)>1e-10)throw Error('Ramroot must halve resistance');
if(petalKnockback(ordinaryPetal,{...strongMob,hp:1})!==petalKnockback(ordinaryPetal,{...strongMob,hp:600}))throw Error('Wounding mob changed its resistance');
console.log('PASS: size and strength reduce knockback, Ramroot halves resistance, and resistance stays stable when wounded');
clearArena();s.garden=1;s.wave=1;s.loadout=[{t:0,r:0}];keys={};hp=maxHP();
const thornQueen={kind:1,hp:1000,max:1000,x:player.x-200,y:player.y,attackRound:0,damageScale:1};
bossField(thornQueen,'thorns',player.x,player.y,40,0,2);const thornHP=hp;updateBossFields(.01);if(thornHP-hp!==28)throw Error('Queen ground thorns must deal double damage');
bossFields=[];bossSpecial(thornQueen,200,0,200);if(shots.length!==3||shots.some(p=>p.damage!==38))throw Error('Queen thorn fans must deal double damage');
bossFields=[];shots=[{...shots[0],x:player.x,y:player.y,vx:0,vy:0,owner:{}}];hp=maxHP();spawnClock=100;const fanHP=hp;update(.001);if(fanHP-hp!==57)throw Error('Queen projectile damage not applied');
console.log('PASS: Queen ground thorns deal double damage; all projectiles deal 50% more damage');
showTab('instructions');running=true;paused=false;inventoryOpen=false;const beforeInstructions=elapsed;frame(2000);if(elapsed!==beforeInstructions)throw Error('Instructions must pause combat');
$('instructions-inventory').onclick();if(!inventoryOpen)throw Error('Instructions inventory shortcut');toggleInventory(false);showTab('garden');
const instructionsHTML=fsInstructionsHTML;
if(!instructionsHTML.includes('data-tab="instructions"')||!instructionsHTML.includes('At the beginning of the game')||!instructionsHTML.includes('WASD / arrow keys'))throw Error('Instructions content missing');
console.log('PASS: Instructions pauses combat, opens inventory, and includes beginner guidance and controls');
clearArena();s.garden=1;s.wave=1;s.loadout=[{t:0,r:0}];keys={};hp=1000;spawnClock=100;
const durableShot={x:player.x,y:player.y,vx:0,vy:0,life:5,r:5,hp:3,maxHP:3,damage:10,owner:{}};shots=[durableShot];
update(.001);if(durableShot.hp!==2||shots.length!==1)throw Error('Projectile must survive first hit');
const afterFirstShot=hp;update(.1);if(durableShot.hp!==2||hp<afterFirstShot)throw Error('Projectile bypassed hit timer or lost health while blocked');
update(.1);if(durableShot.hp!==1||durableShot.owner.comboHits!==2)throw Error('Projectile second multihit missing');
update(.2);if(shots.length||durableShot.hp!==0||durableShot.owner.comboHits!==3)throw Error('Projectile must break on third successful hit');
shots=[{...durableShot,hp:3,life:.01,x:player.x+100,owner:{}}];update(.02);if(shots.length)throw Error('Projectile lifetime must still expire');
console.log('PASS: projectile health supports three hits, respects per-owner timing and combos, and expires normally');
// New expansion: exact chance boundaries, exclusive sources, progression, and allied boss lifecycle.
s.garden=1;s.wave=1;s.waveTrait=null;s.research=fresh().research;s.loadout=[{t:0,r:0}];s.wands=[0,0,0,0,0,0];s.activeWand=null;clearArena();
for(const roll of [.001,.004,.008,.015,.025,.035]){spawn(false,0);const e=enemies.at(-1);applyRareEncounter(e,roll);if(!e.rareId||mobSpecies(e).id!==e.rareId||!(e.max>100))throw Error('Rare encounter identity/stats');e.dead=true;}
clearArena();spawn(false,0);const boundaryMob=enemies[0];applyRareEncounter(boundaryMob,.04);if(boundaryMob.rareId)throw Error('Ordinary spawn threshold');
applyRareEncounter(boundaryMob,.001);spawn(false,0);applyRareEncounter(enemies[1],.001);if(enemies[1].mini)throw Error('Multiple mini-bosses spawned');
for(let kind=0;kind<6;kind++){if(rollBossWand({boss:true,kind},.01))throw Error('Wand at 1% cutoff');if(!rollBossWand({boss:true,kind},.009999)||s.wands[kind]!==1)throw Error('Wand below cutoff');}
if(rollBossWand({boss:false,kind:0},0))throw Error('Nonboss wand drop');
for(const m of MOB_SPECIES){const p=lootProfile({boss:m.bossKind!==undefined,tier:m.tier,rareId:m.spawn?m.id:undefined,mini:m.mini});const total=m.drops.reduce((n,t)=>n+petalDropWeight(t),0);for(const type of m.drops){const expected=1-Math.pow(1-p.chance*petalDropWeight(type)/total,p.rolls);if(Math.abs(lootTypeChance(m,p,type)-expected)>1e-12)throw Error('Displayed chance mismatch');}if(!m.spawn&&m.drops.some(t=>t>=19))throw Error('Exclusive petal in ordinary loot');}
for(const r of [0,1,5])for(const type of [19,20,21])if(!Number.isFinite(petalHP({t:type,r}))||!Number.isFinite(power({t:type,r})))throw Error('New petal invalid stats');
const savedForExclusive=Math.random;for(let type=19;type<=21;type++){const m=RARE_MOBS[type-19];s.inventory=[];Math.random=()=>0;rollMobLoot({boss:false,kind:m.kind,tier:0,rareId:m.id});if(!item(type,3))throw Error('Exclusive petal missing from rare mob');}Math.random=savedForExclusive;
s.loadout=[{t:20,r:0}];clearArena();const sunTarget={hp:10000};triggerHitAbility(0,sunTarget,0,0);const sunAfter=sunTarget.hp;triggerHitAbility(0,sunTarget,0,0);if(sunTarget.hp!==sunAfter||sunAfter>=10000)throw Error('Sunspike cooldown');
s.loadout=[{t:19,r:0}];clearArena();triggerHitAbility(0,sunTarget,0,0);if(sunTarget.slow!==2)throw Error('Mistglass chill');
s.research.reload=10;if(petalReload({t:0})!==4||petalReload({t:1})!==2)throw Error('Reload research cap');s.research.reload=0;
for(let kind=0;kind<6;kind++){s.loadout=[{t:0,r:0}];clearArena();equipWand(kind);updateAbilities(.01,57);const pet=summons.find(b=>b.pet);if(!pet||pet.bossKind!==kind||pet.hp!==540)throw Error('Boss pet appearance/health');enemies=[{x:pet.x+35,y:pet.y,r:13,hp:1000,max:1000,boss:false,kind:0,t:0}];pet.special=0;const hpBeforePet=hp;updateAbilities(.01,57);if(enemies[0].hp>=1000||hp!==hpBeforePet)throw Error('Pet should hurt enemy, not player');drawAbilities();pet.hp=0;updateAbilities(.01,57);if(summons.some(b=>b.pet))throw Error('Dead boss pet remains');updateAbilities(19,57);if(summons.some(b=>b.pet))throw Error('Pet respawned too soon');updateAbilities(1.1,57);if(summons.filter(b=>b.pet).length!==1)throw Error('Pet did not return');}
s.loadout=[{t:21,r:0}];clearArena();equipWand(0);updateAbilities(.01,57);const healedPet=summons.find(b=>b.pet);healedPet.hp=100;updateAbilities(.1,57);if(healedPet.hp<=100)throw Error('Mooncap summon healing');
equipWand(null);if(summons.some(b=>b.pet))throw Error('Dismiss failed');renderWands();if(!$('wand-collection').innerHTML.includes('1%'))throw Error('Wand collection display');
s.research.bond=1;equipWand(0);updateAbilities(.01,57);if(summons.find(b=>b.pet).max<=540)throw Error('Companion research missing');
s.best=4;const savedWands=JSON.stringify(s.wands);$('rebirth').onclick();if(JSON.stringify(s.wands)!==savedWands||s.activeWand!==0)throw Error('Rebirth lost wands');
s.activeWand=null;summons=[];renderGallery();if(!$('mob-gallery').innerHTML.includes('per kill')||!$('mob-gallery').innerHTML.includes('1%'))throw Error('Loot percentage display');
console.log('PASS: rare spawn limits, exclusive petals and abilities, exact loot/wand chances, all six boss pets, respawning, research, dismiss and rebirth persistence');
save();console.log('PASS: combat, drawing, six boss transitions, inventory, XP, research rendering, rebirth and saving');
`,box);





































