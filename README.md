# Bloomfall

A standalone flower arena game inspired by orbiting-petal combat.

Open `dist/index.html` in a browser, or run `node serve.cjs` and visit http://127.0.0.1:4173.

- WASD / arrows: move
- Space: extend petals
- Shift: guard
- P: pause
- Touch: hold and drag toward your destination; petals extend automatically

Choose a slot under Orbit loadout, then equip a petal from Petal collection. Press C for Crafting. Select a stack, then combine five **unequipped** matching petals for a guaranteed higher rarity. Craft all processes every available batch. Research uses nectar. Rebirth unlocks at garden 4, keeping petals and research and granting permanent power and seed bonuses. Seeds passively increase nectar and XP rewards by 0.5% each. Progress is saved in this browser every five seconds.

Features nineteen petal types, thirteen rarities, six repeating boss patterns, twelve cycling garden themes, unlimited scaling gardens, twenty unlockable orbit slots, permanent research, and rebirths.

Run `node check.cjs` for a headless simulation check. Browser playtesting and long-term balance tuning are still recommended.

Press I or click Inventory to browse petals while combat pauses. Select a slot, then Equip. Inventory cards show damage per second and maximum health; orbit slots show live health and regrowth countdowns. Petals lose health from enemies and projectiles, regenerate slowly while intact, and regrow eight seconds after breaking. Swapping petals during a run also takes eight seconds.

New ability petals: Nightshade poisons for 3 seconds; Thunderbell chains through four enemies; Dandelion adds movement and orbit speed; Ramroot knocks back mobs; Broodbud summons friendly beetles. Each save receives one free copy of each. Base petal health has been reduced by roughly 55–60%. Free slots unlock every three levels using your permanent highest level, while Wider bloom research adds further slots to a total cap of 20. Rebirth keeps unlocked slots.


Balance update: passive flower healing is 6 HP/sec, Clover adds 3 HP/sec, and regeneration research adds 1.2 HP/sec per level. Petal health is halved again and regrowth / equipment swaps take 8 seconds. XP requirements are lower, rewards are larger, waves require fewer kills, and growing a random petal costs 25 nectar.

Mob gallery: press G or use the navigation tab. Each species unlocks after a kill; records and observed drop counts persist through rebirth. Existing boss discoveries carry over, while detailed kill counts begin with this update. The gallery and gameplay share one loot table. Regular mobs have a 65% petal drop chance; bosses roll three guaranteed petals. Each mob has five equally likely types. All 18 petals have at least one mob source.

Additional petals: Ember spreads burning damage nearby, Lodestone attracts distant nectar, Aegis reduces incoming player damage, Bloodroot heals on contact damage, and Starburst releases an area nova. Each save receives one of each.


Starburst now emits a visible expanding shockwave from its orbiting petal, hitting each reached enemy once for 350% petal power and repeating every 2.5 seconds while enemies are in range. Whirligig adds 35% orbit speed per active copy plus 5% per rarity, with its combined bonus capped at 300%; one copy is given to existing saves. Loadouts support 20 petals over two rings, with free slots every three highest-ever levels.

Elite variants have 3.5x health, 1.7x contact damage, and lunging attacks. Champions have 6x health, 2.4x contact damage, and triple projectiles. Elite loot gains +1 rarity; champion loot gains +2 and two guaranteed rolls. Bosses guarantee at least Rare petals, gain rarity with gardens, and drop 3–6 petals. The gallery shows the corresponding rarity floors and probabilities.


Automatic equipment upgrades: collecting or crafting a higher-rarity version of an equipped petal replaces the lowest-rarity matching slot, one slot per acquired copy. Old petals remain in inventory, and swapped petals retain the normal 8-second regrowth requirement. Regular, elite, and champion XP rewards are reduced by 40%; nectar and boss XP are unchanged. Elite drop chance is now 80% (was 90%) and bonus-rarity chance is 18% (was 25%); champion and boss loot profiles are unchanged.


Equipment cap: a maximum of 20 petals can be equipped. Older saves with larger loadouts keep their first 20 equipped petals; the rest become available in inventory, with no owned petals lost. Slot research stops at the cap.


Difficulty increase: all enemies have 50% more health and 20% more movement speed. Contact and projectile damage are higher, elites charge faster and more often, champions fire faster and more often, and bosses attack more frequently with faster projectiles. Petal loot tables, rarity chances, quantities, nectar, and XP rewards are unchanged by this difficulty update.


Progressive challenge: enemy health grows by 85% per garden and 10% per wave; damage grows by 32% per garden and 6% per wave. Movement and special-attack frequency also rise, capped at 2.25x and 2.5x respectively. Bloomfall now appears as the large main page title. Loot tables and reward formulas are unchanged.


Contact-triggered specials: Thunderbell starts its lightning chain on the enemy physically hit by the petal (1.2-second cooldown). Starburst releases its expanding shockwave at the petal contact point (2.5-second cooldown). Neither activates just because a mob is nearby, and broken petals cannot trigger either effect.


Thunderbell now has no lightning cooldown and can trigger on every petal contact. Whirligig has infinite health, cannot break from mobs or projectiles, and shows ∞ HP with a full health bar. The normal equipment-swap delay still applies.


Cache refresh: Pages deployments now stamp JavaScript and stylesheet URLs with the deployed commit, so browsers fetch fresh code after each update. The heading confirms Thunderbell's no-cooldown lightning and Whirligig's infinite health.

Starburst now triggers on every hit without a special cooldown, and has exactly 1 HP at every rarity. The normal petal regrowth timer still applies.
Starburst now has 100 base HP with normal rarity scaling and a 10% chance to release its shockwave on contact.
Starburst now has a 20% explosion chance on hit. Each wave rolls one modifier: Horde, Armored, Rush, Frenzy, or Elite Surge. The current modifier is saved with progress and shown next to the wave objective.
Starburst now has 25 base HP and retains its 20% on-hit explosion chance. The arena uses six vibrant garden palettes, a floral border, and drifting pollen.
Horde waves spawn three mobs per batch, up to 48 active enemies. Bosses have about 38% more health, deal 30% more damage, and use special attacks more often.
Bosses now have four times their previous health. Their arrival, special attacks, and defeat trigger bursts of sparks and arena shake. Effects intensify in later gardens and as bosses lose health. Reduced-motion mode disables shake and limits sparks.
Each enemy can hurt the player once per second, independently of other enemies. Contact and projectiles share the same timer for their source enemy. Starburst now has 12.5 base HP and a 30% explosion chance on hit.

Inventory refresh: petals have large illustrated symbols, bold names, and rarity-colored cards and equipped slots. Five available unequipped copies glow and show Ready to merge. Crafting stacks also glow when ready. Added Celestial, Astral, Cosmic, Eternal, and Singularity above Transcendent, with crafting and late-garden loot supporting all thirteen rarities. Bugs now have richer shell colors, wing veins, facial details, and highlights.

Charging bosses only start a dash within 240 pixels of the flower. They stop for half a second and show a warning line before launching toward the position they targeted, giving the player time to dodge.
Petal identity update: Cactus adds 35 maximum HP per equipped copy, doubled each rarity. Rose consumes itself at 70% player health or lower to restore 35% maximum HP, then regrows; the inventory copy is retained. Rose and Bloodroot reload in four seconds, including equipment swaps. Broodbud summons 18-radius, mass-6 beetles with 72 base HP and stronger attacks; their mass lets them shove smaller mobs. Craftable petals have a brighter double glow and a gold sparkle.
Added Prismatic, Empyrean, Omniversal, Paradox, and Genesis above Singularity, for 18 rarities. All support crafting and late-game drops. Enemy contact range is extended by one pixel. Broodbud summons stop at enemy surfaces and resolve body collisions using mass, including overlap correction near arena walls.
Mob contact range is restored to its original size. Each enemy can damage you once per half-second; its contact attacks and projectiles share that timer, independently of other enemies.
Boss identity update: the Guardian charges with a shockwave; the Thorn Queen grows damaging patches; the Empress summons elite-led swarms and slowing honey; the Titan heals its shell and stomps; the Weaver lays slowing webs; Eternal Bloom cycles through volleys, thorn blooms, and shockwaves. Hazards warn before activating and disappear when their owner dies. Each enemy can hit every 0.2 seconds. Its successful hits deal 1x, 2x, 4x, 8x, and 16x damage within a one-second window, then reset. Contact, projectiles, and hazards from the same enemy share that timer and combo. Bug art now uses cleaner, vivid solid shells and anatomical legs and wings.
Multihit now adds one base-damage unit on each successive hit: 1x, 2x, 3x, 4x, 5x. The per-enemy five-hit-per-second limit and one-second reset remain. Enemy bodies now separate from the flower based on mass, and fast dash movement is stopped at contact to prevent tunneling.
Hit sounds are now softer mulch-like crunches, synthesized from short noise grains with a warm low-pass filter. Master hit volume is reduced from 0.16 to 0.055. Mute controls are unchanged.
Sound is quieter again: master level is 0.025. Petal breaks now play a brief falling electronic tone; ordinary hits retain the soft mulch crunch. Muting silences both.
Mossback Titan knockback now adds 5 base impact damage to its contact shoves and stomp shockwaves, scaled by garden difficulty. The bonus is part of the same hit and respects the existing per-enemy hit timer and additive multihit rules.
Enemy knockback resistance now grows with body size, maximum health, elite/champion tier, and boss status. Ramroot ignores half of this resistance while retaining its stronger base shove. Wounding a mob does not reduce its resistance.

Queen of Thorns ground thorns and thorn projectiles now deal twice their previous damage. Enemy projectiles pass through petals without damaging or being blocked by them, and still hit the flower.

All enemy projectile damage is increased by 50%; projectiles pass through petals. The Instructions tab explains experimenting with equipped petals at the start, movement, combat, inventory, crafting, progression, and dodging, and pauses combat while open.

Enemy projectiles have 3 health and lose one per successful player hit. They survive to multihit while overlapping the flower, respect the existing per-owner 0.2-second hit timer and additive combos, and break at zero health or expire normally. Three health dots show durability; petals still cannot block them.

An Instructions shortcut now sits directly above Craft petals beside the arena. The guide emphasizes using inventory to experiment with loadouts and crafting to progress, with direct links to both and the movement, attack, guard, and survival controls.

Rare loot and companions update:
- Research now has a sidebar shortcut, Quick regrowth (5% faster reloads per level, capped at 50%), and Companion bond (+15% pet health/damage per level). Older saves receive the new research defaults.
- Bonus rarity odds per successful roll: regular 2.5%, elite 3.5%, champion 5%, boss 7% (previously 15%, 18%, 25%, 35%). Rarity floors and roll counts remain intact. Strong special petal types have lower weights. The gallery displays exact per-kill type chances and conditional rarity percentages from the actual loot tables.
- Every guardian independently rolls a 1% chance for its matching permanent Mob Wand. Equip one in Inventory to summon a weaker version of the boss (10% base health, weaker attacks, friendly special abilities). It revives 20 seconds after defeat. Wands and their selection persist through rebirth.
- Natural spawns: 3% rare wildlife (Glasswing Bee, Sunscarab, Mooncap Spider) and 1% mini-bosses (Crystal Matriarch, Gilded Colossus, Lunar Widow), with at most one living mini-boss. They drop higher rarity loot and exclusively supply Mistglass (chill), Sunspike (extra damage), and Mooncap (summon healing). The nectar random-petal shop cannot produce exclusive petals.
