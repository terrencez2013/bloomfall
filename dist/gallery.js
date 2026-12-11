let novas=[];
// The gallery and actual loot rolls share this single table.
const MOB_SPECIES=[
 {id:'mob0',name:'Scarlet Ladybug',icon:'🐞',color:'#e5a18a',drops:[0,1,5,10,16],detail:'A spotted shell and a determined little scuttle.'},
 {id:'mob1',name:'Meadow Bee',icon:'🐝',color:'#edd18a',drops:[3,4,9,12,17],detail:'Golden stripes, quick wings, and a taste for nectar.'},
 {id:'mob2',name:'Jade Beetle',icon:'🪲',color:'#9ecbb3',drops:[2,6,11,14,15],detail:'An iridescent shell hides a sturdy garden scavenger.'},
 {id:'mob3',name:'Silk Spider',icon:'🕷',color:'#c1a6d1',drops:[7,8,12,13,16],detail:'A violet hunter weaving between the flowers.'},
 {id:'boss0',name:'Meadow Guardian',icon:'🐞',color:'#dca086',drops:[0,1,10,11,16]},
 {id:'boss1',name:'Queen of Thorns',icon:'🌹',color:'#dda1ad',drops:[1,2,8,13,16]},
 {id:'boss2',name:'Amber Empress',icon:'🐝',color:'#e9c67f',drops:[3,9,12,14,17]},
 {id:'boss3',name:'Mossback Titan',icon:'🐢',color:'#a9c295',drops:[2,5,6,11,15]},
 {id:'boss4',name:'The Pale Weaver',icon:'🕷',color:'#baa4cb',drops:[4,7,8,12,16]},
 {id:'boss5',name:'Eternal Bloom',icon:'🌸',color:'#deb5ce',drops:[7,9,13,15,17]}
];

MOB_SPECIES.forEach((mob,i)=>{if(i>=4)mob.bossKind=i-4;else mob.kind=i;mob.tier=0;});
MOB_SPECIES[1].drops.push(18);MOB_SPECIES[6].drops.push(18);
for(let tier=1;tier<=2;tier++)for(let kind=0;kind<4;kind++){const base=MOB_SPECIES[kind];MOB_SPECIES.push({...base,id:'mob'+kind+'tier'+tier,name:(tier===1?'Elite ':'Champion ')+base.name,tier,kind,detail:tier===1?'An armored hunter that lunges at your flower. 3.5× health and 1.7× contact damage.':'A formidable hunter with three-way ranged attacks. 6× health and 2.4× contact damage.',color:tier===1?'#dfc189':'#c7a2de'});}
function mobSpecies(e){return MOB_SPECIES.find(m=>e.rareId?m.id===e.rareId:e.boss?m.bossKind===e.kind:!m.spawn&&m.bossKind===undefined&&m.kind===e.kind&&m.tier===(e.tier||0));}
function lootProfile(e,garden=s.garden){const tier=e.tier||0,base=Math.floor((garden-1)/2);if(e.rareId)return {floor:Math.min(MAX_RARITY,base+(e.mini?3:2)),chance:1,rolls:e.mini?3:1,bonus:.08};return {floor:Math.min(MAX_RARITY,base+(e.boss?2:tier)),chance:e.boss||tier===2?1:tier===1?.8:.65,rolls:e.boss?3+Math.min(3,Math.floor((garden-1)/3)):tier===2?2:1,bonus:e.boss?.07:tier===2?.05:tier===1?.035:.025};}
function recordMobKill(e){const id=mobSpecies(e).id;s.mobKills[id]=(s.mobKills[id]||0)+1;}
function rollMobLoot(e){const species=mobSpecies(e),profile=lootProfile(e);for(let i=0;i<profile.rolls;i++){if(Math.random()>=profile.chance)continue;const t=chooseMobPetal(species),r=Math.min(MAX_RARITY,profile.floor+(Math.random()<profile.bonus?1:0));addPetal(t,r);const log=s.mobDrops[species.id]||(s.mobDrops[species.id]={});log[t]=(log[t]||0)+1;if(e.boss||e.tier||r>1)toast('Found '+RARITIES[r]+' '+TYPES[t][0]+'!');}}
function renderGallery(){let discovered=0;
 $('mob-gallery').innerHTML=MOB_SPECIES.map(mob=>{const kills=s.mobKills[mob.id]||0,boss=mob.bossKind!==undefined,known=kills>0||(boss&&s.defeated.includes(mob.bossKind));if(known)discovered++;
 const profile=lootProfile({boss,kind:mob.bossKind??mob.kind,tier:mob.tier,rareId:mob.spawn?mob.id:undefined,mini:mob.mini}),log=s.mobDrops[mob.id]||{};
 return '<article class="card mob-card '+(known?'':'undiscovered')+'"><div class="mob-portrait" style="--mob-color:'+mob.color+'">'+(known?mob.icon:'?')+'</div><small>'+(boss?'GUARDIAN':mob.mini?'MINI-BOSS':mob.spawn?'RARE WILDLIFE':mob.tier===2?'CHAMPION':mob.tier===1?'ELITE':'WILDLIFE')+'</small><h3>'+(known?mob.name:'Unknown creature')+'</h3><p>'+(known?(mob.detail||BOSSES[mob.bossKind][2]):'Defeat this creature to reveal its drops.')+'</p><b>'+fmt(kills)+' kills recorded</b>'+(known?'<h4>Possible petal drops</h4><div class="loot-list">'+mob.drops.map(t=>'<div><span style="color:'+TYPES[t][2]+'">'+TYPES[t][1]+'</span><b>'+TYPES[t][0]+(t>=19?' · EXCLUSIVE':'')+'</b><small>'+percent(lootTypeChance(mob,profile,t))+' per kill · '+fmt(log[t]||0)+' found</small></div>').join('')+'</div><p class="loot-rate">'+profile.rolls+' independent roll(s) · '+percent(profile.chance)+' drop chance per roll.<br>Per successful roll: '+RARITIES[profile.floor]+' '+percent(profile.floor===MAX_RARITY?1:1-profile.bonus)+(profile.floor<MAX_RARITY?' / '+RARITIES[profile.floor+1]+' '+percent(profile.bonus):'')+'.<br>Type percentages mean at least one copy per kill; several types can drop together.'+(boss?'<br><strong>Mob Wand: 1% per kill, separately from petal drops.</strong>':'')+'</p>':'<p>Loot table undiscovered</p>')+'</article>';
 }).join('');$('gallery-summary').textContent=discovered+' / '+MOB_SPECIES.length+' species discovered. Rare visitors: 3% per natural spawn. Mini-bosses: 1% when none is alive. High-rarity bonuses are now rarer for every mob.';
}
