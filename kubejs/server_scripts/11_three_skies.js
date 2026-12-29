// =============================================================================
// The Three Skies: the Nether and the End become places you go back to.
//  - Bottled Ghosts (Nether aura) -> Ring of Arcane Currents
//  - Bottled Darkness (End aura)  -> Astral Stabilizers (now 4 per ritual)
//  - Alchemical Resonator built IN THE NETHER and Astral Observatory built IN THE END unlock extra recipes
//  - The Observatory reads weather: thunderstorms charge Fluxite
//  - Choose Your Titans: any Flame trophy + any Deep trophy forge the Seal
// =============================================================================
const ORRERY_BREATH = type => `naturesaura:aura_bottle[naturesaura:aura_bottle_data={aura_type:"naturesaura:${type}"}]`

ServerEvents.tags('item', event => {
  ;['cataclysm:ignitium_ingot', 'cataclysm:monstrous_horn'].forEach(id => event.add('livingorrery:trophies/flame', id))
  ;['cataclysm:witherite_ingot', 'cataclysm:cursium_ingot', 'cataclysm:void_core', 'cataclysm:essence_of_the_storm']
    .forEach(id => event.add('livingorrery:trophies/deep', id))
})

ServerEvents.recipes(event => {
  // --- Choose Your Titans -------------------------------------------------------------------------
  event.shaped('kubejs:titans_seal', [' G ', 'ISW', 'AGA'], {
    G: 'botania:gaia_ingot', I: '#livingorrery:trophies/flame', S: 'forbidden_arcanus:stellarite_piece',
    W: '#livingorrery:trophies/deep', A: 'kubejs:astral_stabilizer'
  }).id('livingorrery:ch4/titans_seal_v2')
  event.shaped('kubejs:cataclysmic_crest', ['ATA', 'ISW', ' G '], {
    A: 'kubejs:astral_stabilizer', T: 'kubejs:titans_seal', I: '#livingorrery:trophies/flame',
    S: 'forbidden_arcanus:stellarite_piece', W: '#livingorrery:trophies/deep', G: 'botania:gaia_ingot'
  }).keepIngredient('kubejs:titans_seal').id('livingorrery:ch4/cataclysmic_crest_v2')

  // --- Ch.II ring breathes Nether air (replaces the Spirit Gem slot; same slot count) ---------------
  const stage1 = [['CCC', 'CCC', 'CCC'], ['P P', ' m ', 'P P']]
  const stage1Keys = { C: 'kubejs:orrery_casing', P: 'botania:mana_pylon' }
  event.recipes.custommachinery.custom_machine('livingorrery:living_orrery', 200)
    .requireStructure(stage1, stage1Keys)
    .requireSource(5000)
    .requireItem('2x kubejs:source_bound_ingot')
    .requireItem('2x kubejs:alchemical_catalyst')
    .requireItem('ars_nouveau:wilden_tribute')
    .requireItem('2x justdirethings:blazegold_ingot')
    .requireItem(ORRERY_BREATH('nether'))
    .requireItem('kubejs:rune_of_alchemy')
    .produceItem('kubejs:arcane_ring')
    .runCommandOnEnd('particle minecraft:end_rod ~ ~1.5 ~ 1.0 1.0 1.0 0.05 40', 2, false)
    .runCommandOnEnd('playsound minecraft:block.beacon.power_select block @a[distance=..24] ~ ~ ~ 0.8 1.2', 2, false)
    .id('livingorrery:orrery/ch2_arcane_ring_v2')

  // --- Ember Resonator: same multiblock, built in the Nether -----------------------------------------
  const resonator = [['OLO', 'LIL', 'OLO'], ['   ', 'JmJ', '   ']]
  const resonatorKeys = { L: 'botania:livingrock_bricks', O: 'occultism:otherstone', I: 'naturesaura:infused_stone', J: 'ars_nouveau:source_jar' }
  const ember = (time, id) => event.recipes.custommachinery.custom_machine('livingorrery:alchemical_resonator', time)
    .requireStructure(resonator, resonatorKeys).dimensionWhitelist(['minecraft:the_nether']).id(`livingorrery:ember/${id}`)
  ember(160, 'choir_of_souls').requireSource(2500)
    .requireItem('2x forbidden_arcanus:soul').requireItem(ORRERY_BREATH('nether')).requireItem('occultism:spirit_attuned_gem')
    .produceItem('4x forbidden_arcanus:enchanted_soul')
  ember(200, 'withered_skull').requireSource(3000)
    .requireItem('minecraft:skeleton_skull').requireItem('2x minecraft:coal_block').requireItem(ORRERY_BREATH('nether'))
    .produceItem('minecraft:wither_skeleton_skull')
  ember(120, 'emberforged_blazegold').requireSource(2000)
    .requireItem('4x naturesaura:tainted_gold').requireItem('justdirethings:blazegold_ingot').requireItem('minecraft:blaze_rod')
    .produceItem('4x justdirethings:blazegold_ingot')

  // --- Void Observatory: same multiblock, built in the End (no sky check: the End has no sky light) ----
  const observatory = [['DBD', 'BCB', 'DBD'], ['G G', ' m ', 'G G']]
  const observatoryKeys = { D: 'forbidden_arcanus:polished_darkstone', B: 'naturesaura:gold_brick', C: 'kubejs:orrery_casing', G: 'botania:mana_glass' }
  const voidSky = (time, id) => event.recipes.custommachinery.custom_machine('livingorrery:astral_observatory', time)
    .requireStructure(observatory, observatoryKeys).dimensionWhitelist(['minecraft:the_end']).id(`livingorrery:void/${id}`)
  voidSky(140, 'starfall_time_crystals').requireEnergy(25000).requireSource(3000)
    .requireItem('botania:hourglass').requireItem('kubejs:orrery_shard').requireItem('justdirethings:celestigem')
    .produceItem('8x justdirethings:time_crystal')
  voidSky(160, 'stellarite_condensation').requireEnergy(20000).requireSource(3000)
    .requireItem('2x kubejs:orrery_shard').requireItem('forbidden_arcanus:arcane_crystal').requireItem(ORRERY_BREATH('end'))
    .produceItem('2x forbidden_arcanus:stellarite_piece')
  voidSky(200, 'shed_dragon_scale').requireEnergy(30000).requireSource(4000)
    .requireItem('minecraft:dragon_breath').requireItem('2x minecraft:phantom_membrane').requireItem(ORRERY_BREATH('end'))
    .produceItem('2x forbidden_arcanus:dragon_scale')

  // --- Stormglass lives in 15_whimsy_and_relief.js (Calibrated Plate + Lightning Rod, both kept -> 8x Fluxite!) ---

  // --- XyCraft extractors for the other two worlds --------------------------------------------------
  event.custom({
    type: 'xycraft_machines:extractor',
    target: { block: 'minecraft:magma_block', predicate_type: 'xycraft_core:block_rule' },
    adjacent: [
      { fluid_type: 'minecraft:lava', predicate_type: 'xycraft_core:fluid_type_rule' },
      { block: 'minecraft:soul_soil', predicate_type: 'xycraft_core:block_rule' }
    ],
    output: { count: 1, id: 'minecraft:blaze_powder' }, ticks: 160
  }).id('livingorrery:skies/extractor_blaze_powder')
  event.custom({
    type: 'xycraft_machines:extractor',
    target: { block: 'minecraft:end_stone', predicate_type: 'xycraft_core:block_rule' },
    adjacent: [
      { block: 'minecraft:chorus_flower', predicate_type: 'xycraft_core:block_rule' },
      { block: 'botania:mana_glass', predicate_type: 'xycraft_core:block_rule' }
    ],
    output: { count: 1, id: 'minecraft:ender_pearl' }, ticks: 200
  }).id('livingorrery:skies/extractor_ender_pearl')
})
