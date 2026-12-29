// =============================================================================
// Chapter IV — The Otherside (Deeper & Darker) + Parallel Gear Synergy Recipes
// Deep mechanical bridges:
//   - The Stalker's Soul Crystal -> 5th valid Deep Trophy (10 Titan pairings!)
//   - The Echo Resonator (Alchemical Resonator built in deeperdarker:otherside!)
//   - 2 Otherside XyCraft Extractors (renewable Soul Dust & Echo Shards!)
//   - Bloom Berries -> 2x Deep Astronomer's Breakfast in Cooking Pot!
//   - Anti-RNG Resonarium Smithing Template craft & protection tags!
// =============================================================================

ServerEvents.tags('item', event => {
  // 5th valid Deep Trophy for Choose Your Titans (10 total Flame x Deep pairings!)
  event.add('livingorrery:trophies/deep', 'deeperdarker:soul_crystal')

  // Protect Deeper & Darker progression/boss/unique gear from Replication scanning
  ;[
    'deeperdarker:heart_of_the_deep',
    'deeperdarker:soul_crystal',
    'deeperdarker:warden_carapace',
    'deeperdarker:reinforced_echo_shard',
    'deeperdarker:soul_elytra',
    'deeperdarker:sonorous_staff',
    '#deeperdarker:transmitter',
    'cataclysm:ignitium_block',
    'cataclysm:cursium_block',
    'cataclysm:witherite_block'
  ].forEach(id => {
    event.add('replication:cant_be_scanned', id)
    event.add('replication:cant_be_disintegrated', id)
    event.add('replication:skip_calculation', id)
  })
})

ServerEvents.tags('entity_type', event => {
  // Protect The Stalker from capture, lobotomy, Mob Crusher, Mob Duplicator & Drygmy cheese
  ;[
    'c:capturing_not_supported',
    'justdirethings:creature_catcher_deny',
    'justdirethings:no_ai_deny',
    'justdirethings:no_earthquake',
    'justdirethings:polymorphic_target_deny',
    'industrialforegoing:mob_imprisonment_tool_blacklist',
    'forbidden_arcanus:quantum_catcher_blacklisted',
    'ars_additions:source_spawner_denylist',
    'enderio:spawner_blacklist',
    'industrialforegoing:mob_crusher_blacklist',
    'industrialforegoing:mob_duplicator_blacklist',
    'oritech:spawner_blacklist',
    'ars_nouveau:drygmy_blacklist'
  ].forEach(tag => event.add(tag, 'deeperdarker:stalker'))
})

ServerEvents.recipes(event => {
  // 1. THE ECHO RESONATOR — Rebuild your Alchemical Resonator inside The Otherside!
  const resonator = [['OLO', 'LIL', 'OLO'], ['   ', 'JmJ', '   ']]
  const resonatorKeys = {
    L: 'botania:livingrock_bricks',
    O: 'occultism:otherstone',
    I: 'naturesaura:infused_stone',
    J: 'ars_nouveau:source_jar'
  }
  const echoRes = (time, id) => event.recipes.custommachinery.custom_machine('livingorrery:alchemical_resonator', time)
    .requireStructure(resonator, resonatorKeys)
    .dimensionWhitelist(['deeperdarker:otherside'])
    .id(`livingorrery:otherside/${id}`)

  // Recipe A: Echo Choir of Souls -> 6x F&A Enchanted Souls (60 Hephaestus Souls from Otherside Soul Dust!)
  echoRes(140, 'echo_choir_of_souls')
    .requireSource(2500)
    .requireItem('2x deeperdarker:soul_dust')
    .requireItem('2x minecraft:sculk')
    .requireItem('2x forbidden_arcanus:soul')
    .produceItem('6x forbidden_arcanus:enchanted_soul')
    .runCommandOnEnd('particle minecraft:sculk_soul ~ ~1.4 ~ 0.6 0.6 0.6 0.04 20', 2, false)

  // Recipe B: Resonant Echo Forging -> 2x Reinforced Echo Shards (doubles Warden Carapace yield!)
  echoRes(180, 'resonant_echo_forging')
    .requireEnergy(20000)
    .requireSource(3000)
    .requireItem('deeperdarker:warden_carapace')
    .requireItem('4x minecraft:echo_shard')
    .requireItem('2x deeperdarker:sculk_bone')
    .requireItem('2x minecraft:phantom_membrane')
    .produceItem('2x deeperdarker:reinforced_echo_shard')
    .runCommandOnEnd('particle minecraft:sonic_boom ~ ~1.5 ~ 0 0 0 0 1', 2, false)

  // Recipe C: Alchemical Resonarium Plating -> 2x Resonarium Plates (no turtle/armadillo scute wait!)
  echoRes(140, 'alchemical_resonarium_plate')
    .requireSource(2500)
    .requireItem('2x deeperdarker:resonarium')
    .requireItem('2x occultism:iesnium_ingot')
    .requireItem('kubejs:alchemical_catalyst')
    .produceItem('2x deeperdarker:resonarium_plate')
    .runCommandOnEnd('particle minecraft:sculk_charge_pop ~ ~1.4 ~ 0.5 0.5 0.5 0.04 18', 2, false)

  // 2. Otherside XyCraft Extractors (Renewable Soul Dust & Echo Shards!)
  event.custom({
    type: 'xycraft_machines:extractor',
    target: { block: 'deeperdarker:sculk_stone', predicate_type: 'xycraft_core:block_rule' },
    adjacent: [
      { block: 'minecraft:sculk', predicate_type: 'xycraft_core:block_rule' },
      { block: 'deeperdarker:gloomslate', predicate_type: 'xycraft_core:block_rule' }
    ],
    output: { count: 1, id: 'deeperdarker:soul_dust' },
    ticks: 180
  }).id('livingorrery:otherside/extractor_soul_dust')

  event.custom({
    type: 'xycraft_machines:extractor',
    target: { block: 'deeperdarker:gloomslate', predicate_type: 'xycraft_core:block_rule' },
    adjacent: [
      { block: 'minecraft:sculk_catalyst', predicate_type: 'xycraft_core:block_rule' },
      { block: 'botania:mana_glass', predicate_type: 'xycraft_core:block_rule' }
    ],
    output: { count: 1, id: 'minecraft:echo_shard' },
    ticks: 240
  }).id('livingorrery:otherside/extractor_echo_shard')

  // 3. Anti-RNG Fallback: Craft a Resonarium Upgrade Template if Ancient Temple chests run dry!
  event.shaped('deeperdarker:resonarium_upgrade_smithing_template', [
    'DRD',
    'RSR',
    'DOD'
  ], {
    D: 'minecraft:diamond',
    R: 'deeperdarker:resonarium',
    S: 'deeperdarker:sculk_stone',
    O: 'kubejs:orrery_shard'
  }).id('livingorrery:otherside/resonarium_template_fallback')

  // 4. Four-Realm Kitchen: Bloom Berries from Blooming Caverns brew 2x Astronomer's Breakfast!
  event.custom({
    type: 'farmersdelight:cooking',
    cookingtime: 180,
    experience: 1.5,
    ingredients: [
      { tag: 'c:eggs' },
      { item: 'minecraft:bread' },
      { item: 'deeperdarker:bloom_berries' },
      { item: 'deeperdarker:bloom_berries' },
      { item: 'minecraft:honey_bottle' }
    ],
    recipe_book_tab: 'meals',
    result: { count: 2, id: 'kubejs:astronomers_breakfast' }
  }).id('livingorrery:otherside/bloom_astronomers_breakfast')

  // 5. Cross-Mod Soul Synergy: Ender IO Soul Binder can also imbue Otherside Soul Dust into Enchanted Souls!
  event.custom({
    type: 'enderio:soul_binding',
    energy: 18000,
    experience: 2,
    input: { item: 'deeperdarker:soul_dust' },
    mob_category: 'monster',
    output: { count: 2, id: 'forbidden_arcanus:enchanted_soul' }
  }).id('livingorrery:otherside/souldust_to_enchanted_soul')
})

// A quarter of incoming armor-sensitive damage is absorbed for EACH tagged piece.
// Keep one sacrificial breastplate. Other pieces still have their native material perks.
ServerEvents.tags('item', event => {
  ;['helmet', 'chestplate', 'leggings', 'boots'].forEach(slot => {
    const piece = 'deeperdarker:resonarium_' + slot
    event.add('forbidden_arcanus:modifier/eternal_incompatible', piece)
    if (slot !== 'chestplate') event.remove('deeperdarker:resonarium_armor', piece)
  })
})

// A fountain is a clue to the Stalker, never a kill receipt.
LootJS.modifiers(event => {
  event.addTableModifier('deeperdarker:chests/ancient_temple_fountain')
    .replaceLoot('deeperdarker:soul_crystal', 'deeperdarker:resonarium')
})
