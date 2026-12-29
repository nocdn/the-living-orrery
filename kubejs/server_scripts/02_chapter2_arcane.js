// =============================================================================
// Chapter 2: Arcane Currents & Living Alchemy — The Ring of Arcane Currents
// Interweaving: Ars Nouveau <-> Occultism <-> Theurgy <-> Just Dire Things (T1-T2)
//               <-> Botania (Rune of Alchemy!) <-> Modular Routers <-> LaserIO <-> XyCraft
// =============================================================================

ServerEvents.recipes(event => {
  // 1. Occultism Spiritfire <-> Botania Synergies (Double yields!)
  event.custom({
    type: 'occultism:spirit_fire',
    ingredient: { item: 'botania:livingrock' },
    result: { count: 2, id: 'occultism:otherstone' }
  }).id('livingorrery:ch2/spiritfire_livingrock_to_otherstone')

  event.custom({
    type: 'occultism:spirit_fire',
    ingredient: { item: 'botania:mana_diamond' },
    result: { count: 2, id: 'occultism:spirit_attuned_gem' }
  }).id('livingorrery:ch2/spiritfire_mana_diamond_to_spirit_gem')

  // 2. Theurgy <-> Botania & Ars Nouveau Alchemical Bridges
  // (Feeds directly into Theurgy's 5x Iesnium Incubation trick!)
  event.custom({
    type: 'theurgy:calcination',
    category: 'misc',
    ingredient: { count: 1, ingredient: { item: 'botania:mana_powder' } },
    result: { type: 'theurgy:item', count: 2, id: 'theurgy:alchemical_salt_mineral' },
    time: 80
  }).id('livingorrery:ch2/theurgy_calcine_mana_powder')

  event.custom({
    type: 'theurgy:distillation',
    category: 'misc',
    ingredient: { count: 2, ingredient: { item: 'ars_nouveau:sourceberry_bush' } },
    result: { type: 'theurgy:item', count: 2, id: 'theurgy:mercury_shard' },
    time: 80
  }).id('livingorrery:ch2/theurgy_distill_sourceberry')

  // 3. Ars Nouveau Imbuement Chamber: Infuse Manasteel + Gold Leaf into Source-Bound Ingot!
  event.custom({
    type: 'ars_nouveau:imbuement',
    input: { item: 'botania:manasteel_ingot' },
    output: { count: 2, id: 'kubejs:source_bound_ingot' },
    pedestalItems: [
      { item: 'ars_nouveau:source_gem' },
      { item: 'naturesaura:gold_leaf' },
      { item: 'kubejs:verdant_alloy_ingot' }
    ],
    source: 1500
  }).id('livingorrery:ch2/imbuement_source_bound_ingot')

  // 4. Alchemical Catalyst (Ars Enchanting Apparatus uniting Theurgy + Occultism + Botania + Ars!)
  event.custom({
    type: 'ars_nouveau:enchanting_apparatus',
    keepNbtOfReagent: false,
    pedestalItems: [
      { item: 'theurgy:mercury_shard' },
      { item: 'occultism:spirit_attuned_gem' },
      { item: 'ars_nouveau:source_gem' },
      { item: 'kubejs:rune_of_alchemy' }
    ],
    reagent: { item: 'kubejs:verdant_alloy_ingot' },
    result: { count: 2, id: 'kubejs:alchemical_catalyst' },
    sourceCost: 1500
  }).id('livingorrery:ch2/alchemical_catalyst')

  // 5. Just Dire Things Tiers 1-2 Awakened via Ars Enchanting Apparatus!
  event.remove({ output: 'justdirethings:gooblock_tier1' })
  event.custom({
    type: 'ars_nouveau:enchanting_apparatus',
    keepNbtOfReagent: false,
    pedestalItems: [
      { item: 'kubejs:alchemical_catalyst' },
      { item: 'botania:mana_pearl' },
      { item: 'naturesaura:gold_leaf' },
      { item: 'minecraft:clay_ball' }
    ],
    reagent: { item: 'minecraft:sugar' },
    result: { count: 1, id: 'justdirethings:gooblock_tier1' },
    sourceCost: 2000
  }).id('livingorrery:ch2/jdt_goo_tier1')

  event.remove({ output: 'justdirethings:gooblock_tier2' })
  event.custom({
    type: 'ars_nouveau:enchanting_apparatus',
    keepNbtOfReagent: false,
    pedestalItems: [
      { item: 'kubejs:source_bound_ingot' },
      { item: 'occultism:burnt_otherstone' },
      { item: 'minecraft:blaze_powder' },
      { item: 'botania:rune_fire' }
    ],
    reagent: { item: 'justdirethings:gooblock_tier1' },
    result: { count: 1, id: 'justdirethings:gooblock_tier2' },
    sourceCost: 4000
  }).id('livingorrery:ch2/jdt_goo_tier2')

  // Fast In-World JDT Goo Conversions (3x faster than plain Iron / 2.4x faster than plain Gold!)
  event.custom({
    type: 'justdirethings:goospread',
    craftingDuration: 800,
    id: 'livingorrery:manasteel_to_ferricore',
    input: { Name: 'botania:manasteel_block' },
    output: { Name: 'justdirethings:raw_ferricore_ore', Properties: { facing: 'north' } },
    tierRequirement: 1
  }).id('livingorrery:ch2/goospread_manasteel_ferricore')

  event.custom({
    type: 'justdirethings:goospread',
    craftingDuration: 1000,
    id: 'livingorrery:tainted_gold_to_blazegold',
    input: { Name: 'naturesaura:tainted_gold_block' },
    output: { Name: 'justdirethings:raw_blazegold_ore', Properties: { facing: 'north' } },
    tierRequirement: 2
  }).id('livingorrery:ch2/goospread_tainted_gold_blazegold')

  // 6. Clever Chapter 2 Logistics: Modular Routers & LaserIO (Mechanical + Crafting Bridges!)
  event.remove({ output: 'modularrouters:modular_router' })
  event.shaped('2x modularrouters:modular_router', [
    'IFI',
    'ACA',
    'IFI'
  ], {
    I: 'justdirethings:ferricore_ingot',
    F: 'kubejs:living_brass_frame',
    A: 'kubejs:alchemical_catalyst',
    C: 'modularrouters:blank_module'
  }).id('livingorrery:ch2/modular_router')

  // Optical Logic Chips prepared in Ars Enchanting Apparatus (plus crafting bootstrap!)
  event.remove({ output: 'laserio:logic_chip_raw' })
  event.shaped('4x laserio:logic_chip_raw', [
    'RSR',
    'ACA',
    'RSR'
  ], {
    R: 'minecraft:redstone',
    S: 'kubejs:source_bound_ingot',
    A: 'kubejs:alchemical_catalyst',
    C: 'justdirethings:ferricore_ingot'
  }).id('livingorrery:ch2/laserio_logic_chip_raw')

  event.custom({
    type: 'ars_nouveau:enchanting_apparatus',
    keepNbtOfReagent: false,
    pedestalItems: [
      { item: 'kubejs:source_bound_ingot' },
      { item: 'kubejs:alchemical_catalyst' },
      { item: 'justdirethings:ferricore_ingot' },
      { item: 'minecraft:redstone_block' }
    ],
    reagent: { item: 'botania:mana_glass' },
    result: { count: 8, id: 'laserio:logic_chip_raw' },
    sourceCost: 1000
  }).id('livingorrery:ch2/apparatus_laserio_chips')

  // 7. Puzzle II — Custom XyCraft Adjacency Extractors!
  event.remove({ output: 'xycraft_machines:extractor' })
  event.shaped('xycraft_machines:extractor', [
    'FLF',
    'LCL',
    'FPF'
  ], {
    F: 'justdirethings:ferricore_ingot',
    L: 'botania:livingrock',
    C: 'kubejs:alchemical_catalyst',
    P: 'minecraft:piston'
  }).id('livingorrery:ch2/xycraft_extractor')

  // Extractor Puzzle A: Livingrock + Water + Moss Block -> Clay Balls (fuels Aurelia/Foundry!)
  event.custom({
    type: 'xycraft_machines:extractor',
    target: { block: 'botania:livingrock', predicate_type: 'xycraft_core:block_rule' },
    adjacent: [
      { fluid_type: 'minecraft:water', predicate_type: 'xycraft_core:fluid_type_rule' },
      { block: 'minecraft:moss_block', predicate_type: 'xycraft_core:block_rule' }
    ],
    output: { count: 2, id: 'minecraft:clay_ball' },
    ticks: 80
  }).id('livingorrery:ch2/extractor_livingrock_clay')

  // Extractor Puzzle B: Otherstone + Calcite + Source Jar -> Otherworld Ashes (passive Occultism chalk fuel!)
  event.custom({
    type: 'xycraft_machines:extractor',
    target: { block: 'occultism:otherstone', predicate_type: 'xycraft_core:block_rule' },
    adjacent: [
      { block: 'minecraft:calcite', predicate_type: 'xycraft_core:block_rule' },
      { block: 'ars_nouveau:source_jar', predicate_type: 'xycraft_core:block_rule' }
    ],
    output: { count: 1, id: 'occultism:otherworld_ashes' },
    ticks: 120
  }).id('livingorrery:ch2/extractor_otherstone_ashes')

  // Extractor Puzzle C: Livingwood Log + Water -> Oak Leaves (feeds Nature's Aura Gold Leaf farms!)
  event.custom({
    type: 'xycraft_machines:extractor',
    target: { block: 'botania:livingwood_log', predicate_type: 'xycraft_core:block_rule' },
    adjacent: [
      { fluid_type: 'minecraft:water', predicate_type: 'xycraft_core:fluid_type_rule' }
    ],
    output: { count: 2, id: 'minecraft:oak_leaves' },
    ticks: 60
  }).id('livingorrery:ch2/extractor_livingwood_leaves')

  // 8. Balanced Tier 1 Tick Acceleration: Time in a Bottle (Ch. II Pocket-Charged Handheld!)
  // Poetic bridge: Botania Hovering Hourglass + Nature's Aura Bottle + Alchemical Catalyst + Source-Bound Ingot + Ferricore!
  event.remove({ output: 'tiab:time_in_a_bottle' })
  event.shaped('tiab:time_in_a_bottle', [
    'FSF',
    'AHA',
    'SBS'
  ], {
    F: 'justdirethings:ferricore_ingot',
    S: 'kubejs:source_bound_ingot',
    A: 'kubejs:alchemical_catalyst',
    H: 'botania:hourglass',
    B: 'naturesaura:bottle_two_the_rebottling'
  }).id('livingorrery:ch2/time_in_a_bottle')
})

// Botania Revived: Custom Rune of Living Alchemy!
BotaniaEvents.server(event => {
  event.runicAltar('2x kubejs:rune_of_alchemy', [
    'botania:rune_water',
    'botania:rune_fire',
    'theurgy:mercury_shard',
    'occultism:spirit_attuned_gem',
    'ars_nouveau:source_gem'
  ]).mana(8000).id('livingorrery:ch2/rune_of_alchemy')
})
