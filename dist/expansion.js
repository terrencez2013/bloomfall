// Rare encounters and permanent boss companions. Called after the game initializes.
const RARE_MOBS=[
 {id:'rare-glass',name:'Glasswing Bee',kind:1,tier:0,icon:'🦋',color:'#58dfe2',drops:[19,9,18],spawn:.01,detail:'Rare wildlife · 1% per natural spawn. Four times normal health. Exclusive Mistglass drops.'},
 {id:'rare-sun',name:'Sunscarab',kind:2,tier:0,icon:'☀',color:'#ffc044',drops:[20,11,15],spawn:.01,detail:'Rare wildlife · 1% per natural spawn. Four times normal health. Exclusive Sunspike drops.'},
 {id:'rare-moon',name:'Mooncap Spider',kind:3,tier:0,icon:'🌙',color:'#b59dff',drops:[21,7,16],spawn:.01,detail:'Rare wildlife · 1% per natural spawn. Four times normal health. Exclusive Mooncap drops.'},
 {id:'mini-glass',name:'Crystal Matriarch',kind:1,tier:2,mini:true,icon:'💎',color:'#58dfe2',drops:[19,9,17],spawn:1/300,detail:'Mini-boss · 0.333% per natural spawn when no mini-boss is alive. Triple ranged attacks and exceptional loot.'},
 {id:'mini-sun',name:'Gilded Colossus',kind:2,tier:2,mini:true,icon:'👑',color:'#ffc044',drops:[20,15,18],spawn:1/300,detail:'Mini-boss · 0.333% per natural spawn when no mini-boss is alive. A massive armored champion.'},
 {id:'mini-moon',name:'Lunar Widow',kind:3,tier:2,mini:true,icon:'🕸',color:'#b59dff',drops:[21,8,12],spawn:1/300,detail:'Mini-boss · 0.333% per natural spawn when no mini-boss is alive. A dangerous ranged hunter.'}
];
MOB_SPECIES.push(...RARE_MOBS);
function applyRareEncounter(e,roll=Math.random()){
 let m;if(roll<.01&&!enemies.some(q=>q!==e&&q.mini&&!q.dead))m=RARE_MOBS[3+Math.min(2,Math.floor(roll/.01*3))];
 else if(roll>=.01&&roll<.04)m=RARE_MOBS[Math.min(2,Math.floor((roll-.01)/.03*3))];
 if(!m)return;e.rareId=m.id;e.mini=!!m.mini;e.kind=m.kind;e.tier=m.tier;
 const scale=difficulty().health*(1+s.rebirth*.2)*(waveTrait().health||1);
 e.r=m.mini?32:22;e.max=e.hp=(30+m.kind*15)*scale*1.5*(m.mini?18:4);
 e.damageScale=(m.mini?3:1.6)*(waveTrait().damage||1);e.speed=(m.mini?40:50)*difficulty().speed;e.cool=1.5;
 toast((m.mini?'Rare mini-boss: ':'Rare visitor: ')+m.name);
}
function drawRareBadge(e){if(!e.rareId)return;const m=RARE_MOBS.find(q=>q.id===e.rareId);circle(e.x,e.y,e.r+8,'#ffffff00',m.color);ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillStyle=m.color;ctx.strokeStyle='#223b32';ctx.lineWidth=3;ctx.strokeText(m.name,e.x,e.y-e.r-28);ctx.fillText(m.name,e.x,e.y-e.r-28);}
function petalDropWeight(t){return [7,9,15,17,18,19,20,21].includes(t)?1:3;}
function chooseMobPetal(species,roll=Math.random()){let n=roll*species.drops.reduce((a,t)=>a+petalDropWeight(t),0);for(const t of species.drops){n-=petalDropWeight(t);if(n<0)return t;}return species.drops.at(-1);}
function lootTypeChance(species,profile,t){const weight=petalDropWeight(t)/species.drops.reduce((a,q)=>a+petalDropWeight(q),0);return 1-Math.pow(1-profile.chance*weight,profile.rolls);}
function percent(n){return (n*100).toFixed(n<.01?3:2).replace(/\.?0+$/,'')+'%';}
function rollBossWand(e,roll=Math.random()){if(!e.boss||roll>=.01)return false;s.wands[e.kind]=(s.wands[e.kind]||0)+1;toast('1% drop! '+BOSSES[e.kind][0]+' Mob Wand! Open Inventory to summon.');save();return true;}
let wandCooldown=0;
function equipWand(kind){if(kind!==null&&(!Number.isInteger(kind)||!s.wands[kind]))return;s.activeWand=kind;summons=summons.filter(b=>!b.pet);wandCooldown=0;save();renderWands();}
function renderWands(){const html='<h3>Boss mob wands · 1% per boss kill</h3><p>Choose one permanent wand companion. It fights for you, has 10% of its boss’s health and weaker attacks, and returns 20 seconds after defeat. Wands survive rebirth.</p>'+BOSSES.map((b,i)=>'<article class="wand-card"><strong>'+b[1]+' '+b[0]+'</strong><small>'+((s.wands[i]||0)+' owned · 1% from this boss')+'</small><button data-wand="'+i+'" '+(!s.wands[i]?'disabled':'')+'>'+(s.activeWand===i?'Summoned ✓':s.wands[i]?'Summon pet':'Not found')+'</button></article>').join('')+'<button data-wand="none">Dismiss companion</button>';$('wand-collection').innerHTML=html;}
function updateWand(dt){wandCooldown=Math.max(0,wandCooldown-dt);if(s.activeWand===null||!s.wands[s.activeWand])return;if(summons.some(b=>b.pet))return;if(wandCooldown>0)return;const kind=s.activeWand,health=540*difficulty().health*(1+s.rebirth*.2)*(1+(s.research.bond||0)*.15);summons.push({pet:true,bossKind:kind,x:player.x+35,y:player.y,owner:-1,life:Infinity,r:23,mass:10,hp:health,max:health,damage:25*difficulty().damage*(1+(s.research.bond||0)*.15),phase:kind,special:2});wandCooldown=20;}
function petSpecial(b,target,dt){b.special-=dt;if(b.special>0||!target)return;b.special=3;for(const e of enemies){if(e.dead||e.hp<=0)continue;const close=Math.hypot(e.x-b.x,e.y-b.y)<180;if(!close)continue;e.hp-=b.damage*(b.bossKind===5?1.8:1.2);e.hit=.2;if([1,4].includes(b.bossKind))e.slow=2;if([0,3].includes(b.bossKind))pushFrom(e,b.x,b.y,20,15,75,h-45,b.phase);if(b.bossKind===2){e.poisonTime=2;e.poisonDps=b.damage*.25;}arcs.push({x:b.x,y:b.y,tx:e.x,ty:e.y,life:.2});}burst(b.x,b.y,'#77f5ce',10);}
function drawBossPet(b){drawMob({...b,boss:true,kind:b.bossKind,t:elapsed,hit:0});circle(b.x,b.y,b.r+10,'#70edbf18','#58e4b0');ctx.fillStyle='#2b7359';ctx.font='bold 10px sans-serif';ctx.textAlign='center';ctx.fillText('YOUR PET · '+Math.ceil(b.hp)+' HP',b.x,b.y-b.r-18);}
