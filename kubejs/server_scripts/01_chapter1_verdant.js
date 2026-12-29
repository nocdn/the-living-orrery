// =============================================================================
// Chapter 1: Verdant Foundations — The Ring of Verdant Roots
// Interweaving: Botania Revived <-> Nature's Aura <-> Productive Metalworks
//               <-> Tom's Simple Storage <-> Farmer's Delight <-> GeOre
// =============================================================================

ServerEvents.recipes(event => {
  // 1. Aurelia Clay -> Pack into Block -> Purify via Botania Pure Daisy -> Aurelia Refractory Heart!
  // (No smelting shortcut bypassing the Pure Daisy — ordinary Fire Clay builds walls/coils/drains,
  //  while the Foundry Controller itself requires the Daisy-purified Aurelia Refractory Heart!)
  event.shaped('4x kubejs:aurelia_clay', [
    'GPG',
    'CMC',
    'GCG'
  ], {
    G: 'naturesaura:gold_powder',
    P: '#botania:petals',
    C: 'minecraft:clay_ball',
    M: 'minecraft:magma_cream'
  }).id('livingorrery:ch1/aurelia_clay_magma')

  event.shaped('4x kubejs:aurelia_clay', [
    'GPG',
    'CSC',
    'GFG'
  ], {
    G: 'naturesaura:gold_powder',
    P: '#botania:petals',
    C: 'minecraft:clay_ball',
    S: '#minecraft:sand',
    F: 'minecraft:charcoal'
  }).id('livingorrery:ch1/aurelia_clay_early')

  event.shaped('kubejs:aurelia_clay_block', [
    'AA',
    'AA'
  ], { A: 'kubejs:aurelia_clay' }).id('livingorrery:ch1/aurelia_clay_block')

  event.shapeless('4x kubejs:aurelia_clay', ['kubejs:aurelia_clay_block'])
    .id('livingorrery:ch1/aurelia_clay_unpack')

  // 2. Productive Metalworks Foundry Controller — requires the Pure-Daisy-fired Aurelia Refractory Heart!
  event.remove({ output: 'productivemetalworks:black_foundry_controller' })
  event.shaped('productivemetalworks:black_foundry_controller', [
    'BFB',
    'LHL',
    'BIB'
  ], {
    B: 'productivemetalworks:black_fire_bricks',
    F: 'minecraft:blast_furnace',
    L: 'botania:livingrock',
    H: 'kubejs:aurelia_heart',
    I: 'naturesaura:infused_iron'
  }).id('livingorrery:ch1/foundry_controller')

  // 3. Cast Verdant Alloy Ingot in Productive Metalworks Foundry (2 balanced paths!)
  event.custom({
    type: 'productivemetalworks:item_casting',
    cast: { item: 'naturesaura:infused_iron' },
    consume_cast: true,
    fluid: { amount: 180, fluid: 'productivemetalworks:molten_gold' },
    result: { count: 2, id: 'kubejs:verdant_alloy_ingot' }
  }).id('livingorrery:ch1/casting_verdant_alloy_gold')

  event.custom({
    type: 'productivemetalworks:item_casting',
    cast: { item: 'botania:manasteel_ingot' },
    consume_cast: true,
    fluid: { amount: 270, fluid: 'productivemetalworks:molten_copper' },
    result: { count: 2, id: 'kubejs:verdant_alloy_ingot' }
  }).id('livingorrery:ch1/casting_verdant_alloy_copper')

  // 4. Living Brass Frame — Puzzle II: Foundry Block/Item Casting around Livingwood (plus table craft!)
  event.custom({
    type: 'productivemetalworks:item_casting',
    cast: { item: 'botania:livingwood_planks' },
    consume_cast: true,
    fluid: { amount: 180, fluid: 'productivemetalworks:molten_gold' },
    result: { count: 2, id: 'kubejs:living_brass_frame' }
  }).id('livingorrery:ch1/casting_living_brass_frame')

  event.shaped('2x kubejs:living_brass_frame', [
    'VLV',
    'LRL',
    'VLV'
  ], {
    V: 'kubejs:verdant_alloy_ingot',
    L: 'botania:livingwood_planks',
    R: 'botania:livingrock'
  }).id('livingorrery:ch1/living_brass_frame')

  // 5. Tom's Simple Storage — Chapter 1 Early Searchable Network!
  event.remove({ output: 'toms_storage:inventory_connector' })
  event.shaped('toms_storage:inventory_connector', [
    'LFL',
    'GCG',
    'LFL'
  ], {
    L: 'botania:livingwood_planks',
    F: 'kubejs:living_brass_frame',
    G: 'naturesaura:gold_leaf',
    C: '#c:chests/wooden'
  }).id('livingorrery:ch1/toms_inventory_connector')

  event.remove({ output: 'toms_storage:storage_terminal' })
  event.shaped('toms_storage:storage_terminal', [
    'LGL',
    'DFD',
    'LML'
  ], {
    L: 'botania:livingwood_planks',
    G: '#c:glass_blocks',
    D: 'botania:mana_glass',
    F: 'kubejs:living_brass_frame',
    M: 'botania:manasteel_ingot'
  }).id('livingorrery:ch1/toms_storage_terminal')

  event.remove({ output: 'toms_storage:crafting_terminal' })
  event.shaped('toms_storage:crafting_terminal', [
    'VTV',
    'WFW',
    'VGV'
  ], {
    V: 'kubejs:verdant_alloy_ingot',
    T: 'toms_storage:storage_terminal',
    W: 'minecraft:crafting_table',
    F: 'kubejs:living_brass_frame',
    G: 'naturesaura:gold_leaf'
  }).id('livingorrery:ch1/toms_crafting_terminal')

  // 6. Nature's Aura Natural Altar & Tree Ritual Synergies (2x Budding Iron & Budding Black Quartz!)
  event.custom({
    type: 'naturesaura:altar',
    input: { item: 'botania:livingrock' },
    output: { id: 'naturesaura:infused_stone', count: 2 },
    aura: 6000,
    time: 60
  }).id('livingorrery:ch1/infused_stone_from_livingrock')

  // Gives 2x Budding Iron so you can awaken 1 into a GeOre Iron Golem and farm the other!
  event.custom({
    type: 'naturesaura:tree_ritual',
    ingredients: [
      { item: 'minecraft:amethyst_block' },
      { item: 'minecraft:iron_block' },
      { item: 'kubejs:verdant_alloy_ingot' },
      { item: 'botania:manasteel_ingot' },
      { item: 'naturesaura:gold_leaf' }
    ],
    sapling: { item: 'minecraft:oak_sapling' },
    output: { id: 'geore:budding_iron', count: 2 },
    time: 160
  }).id('livingorrery:ch1/tree_ritual_budding_iron')

  // Guaranteed Budding Black Quartz ritual for GeOre Nouveau + Actually Additions!
  event.custom({
    type: 'naturesaura:tree_ritual',
    ingredients: [
      { item: 'minecraft:amethyst_block' },
      { item: 'actuallyadditions:black_quartz_block' },
      { item: 'kubejs:verdant_alloy_ingot' },
      { item: 'naturesaura:infused_iron' },
      { item: 'naturesaura:gold_leaf' }
    ],
    sapling: { item: 'minecraft:oak_sapling' },
    output: { id: 'geore:budding_black_quartz', count: 2 },
    time: 160
  }).id('livingorrery:ch1/tree_ritual_budding_black_quartz')

  // 7. Puzzle I — Seven-Course Engine: Custom Farmer's Delight Cooking Pot Dishes!
  // The Astronomer's Breakfast (delightful custom food + prime Gourmaryllis meal!)
  event.custom({
    type: 'farmersdelight:cooking',
    experience: 1.5,
    ingredients: [
      { item: 'minecraft:egg' },
      { item: 'minecraft:bread' },
      { item: 'ars_nouveau:sourceberry_bush' },
      { item: 'minecraft:honey_bottle' }
    ],
    recipe_book_tab: 'meals',
    result: { count: 2, id: 'kubejs:astronomers_breakfast' }
  }).id('livingorrery:ch1/cooking_astronomers_breakfast')

  // Essence of Hearth & Bloom — actually simmered in a Farmer's Delight Cooking Pot!
  event.custom({
    type: 'farmersdelight:cooking',
    experience: 2.0,
    ingredients: [
      { tag: 'livingorrery:hearty_feasts' },
      { item: 'botania:mana_powder' },
      { item: 'naturesaura:gold_leaf' },
      { item: 'farmersdelight:rich_soil' }
    ],
    recipe_book_tab: 'misc',
    result: { count: 2, id: 'kubejs:verdant_feast_essence' }
  }).id('livingorrery:ch1/cooking_verdant_feast_essence')

  // 8. Gilded Orrery Frame, Calibration Plate & The Living Orrery Controller!
  // NOTE: Controller uses .keepIngredient('kubejs:verdant_ring') so your Chapter 1 Ring stays intact!
  // And uses Infused Iron Block instead of making you smash your working Natural Altar!
  event.shaped('4x kubejs:orrery_casing', [
    'VLV',
    'RBR',
    'VLV'
  ], {
    V: 'kubejs:verdant_alloy_ingot',
    L: 'minecraft:lapis_lazuli',
    R: 'botania:livingrock_bricks',
    B: 'naturesaura:gold_brick'
  }).id('livingorrery:ch1/orrery_casing')

  event.shaped('kubejs:calibration_plate', [
    ' V ',
    'VRV',
    ' V '
  ], {
    V: 'kubejs:verdant_alloy_ingot',
    R: 'botania:livingrock'
  }).id('livingorrery:ch1/calibration_plate')

  event.shaped(
    Item.of('custommachinery:custom_machine_item[custommachinery:machine="livingorrery:living_orrery"]'),
    [
      'CPC',
      'FVF',
      'CIC'
    ],
    {
      C: 'kubejs:orrery_casing',
      P: 'botania:mana_pylon',
      F: 'kubejs:living_brass_frame',
      V: 'kubejs:verdant_ring',
      I: 'naturesaura:infused_iron_block'
    }
  ).keepIngredient('kubejs:verdant_ring').id('livingorrery:ch1/living_orrery_controller')
})

// Botania Revived native KubeJS integration for Chapter 1!
BotaniaEvents.server(event => {
  // Exclusive Pure Daisy Heart for the Productive Metalworks Foundry Controller!
  event.pureDaisy('kubejs:aurelia_clay_block', 'kubejs:aurelia_heart')
    .time(80)
    .id('livingorrery:ch1/pure_daisy_aurelia_heart')

  // Convenient Pure Daisy bulk Fire Bricks directly from plain Clay blocks!
  event.pureDaisy('minecraft:clay', 'productivemetalworks:black_fire_bricks')
    .time(100)
    .id('livingorrery:ch1/pure_daisy_clay_to_fire_bricks')

  // Mana Pool Synergy: Nature's Aura Infused Iron -> 2x Manasteel!
  event.manaInfusion('2x botania:manasteel_ingot', 'naturesaura:infused_iron')
    .mana(2000)
    .id('livingorrery:ch1/mana_infusion_double_manasteel')

  // Mana Pool Synergy: Podzol -> 2x Farmer's Delight Rich Soil!
  event.manaInfusion('2x farmersdelight:rich_soil', 'minecraft:podzol')
    .mana(1500)
    .id('livingorrery:ch1/mana_infusion_rich_soil')

  // Chapter 1 Milestone: Ring of Verdant Roots forged on Botania's Runic Altar!
  event.runicAltar('kubejs:verdant_ring', [
    'botania:rune_earth',
    'botania:rune_spring',
    'naturesaura:token_joy',
    '2x kubejs:verdant_alloy_ingot',
    'kubejs:verdant_feast_essence',
    'kubejs:living_brass_frame'
  ]).mana(12000).id('livingorrery:ch1/verdant_ring')
})
