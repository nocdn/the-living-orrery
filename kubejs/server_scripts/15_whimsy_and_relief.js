// =============================================================================
// Whimsy, Cohesion & Anti-Friction Relief (v3.2.0)
//  1. A Very Small Weather Department: Calibrated Plate + Lightning Rod (BOTH kept!)
//     under thunder in the Observatory turns 4 Amethyst into 8x Fluxite (2x Charger!)
//  2. The Great Wrong Ingredient: Scientific Pebble + Cobble in Resonator -> Glowstone Dust
//  3. Please Knock: Optional 1-wave Stalker Gateway (zero 44-vase RNG slog!)
//  4. Trial Retry Relief: Retry Astral Convergence without extra Stabilizers once Crest is earned!
//  5. Bad-Luck Warden Upgrade Template in the Echo Resonator (zero Ancient City RNG wall!)
// =============================================================================

ServerEvents.recipes(event => {
  const observatory = [['DBD', 'BCB', 'DBD'], ['G G', ' m ', 'G G']]
  const observatoryKeys = {
    D: 'forbidden_arcanus:polished_darkstone',
    B: 'naturesaura:gold_brick',
    C: 'kubejs:orrery_casing',
    G: 'botania:mana_glass'
  }

  // 1. A Very Small Weather Department — Calibrated Plate + Lightning Rod (both kept!) -> 8x Fluxite!
  event.recipes.custommachinery.custom_machine('livingorrery:astral_observatory', 100)
    .requireStructure(observatory, observatoryKeys)
    .mustSeeSky()
    .requireWeather('thunder')
    .requireSource(2000)
    .requireItem('kubejs:calibrated_plate').chance(0.0)
    .requireItem('minecraft:lightning_rod').chance(0.0)
    .requireItem('4x minecraft:amethyst_shard')
    .produceItem('8x oritech:fluxite')
    .runCommandOnEnd('particle minecraft:electric_spark ~ ~1.8 ~ 0.7 0.7 0.7 0.08 35', 2, false)
    .runCommandOnEnd('playsound minecraft:block.bell.resonate block @a[distance=..24] ~ ~ ~ 0.9 1.3', 2, false)
    .id('livingorrery:observatory/weather_dept_fluxite')

  const resonator = [['OLO', 'LIL', 'OLO'], ['   ', 'JmJ', '   ']]
  const resonatorKeys = {
    L: 'botania:livingrock_bricks',
    O: 'occultism:otherstone',
    I: 'naturesaura:infused_stone',
    J: 'ars_nouveau:source_jar'
  }

  // 2. The Great Wrong Ingredient — Scientific Pebble Resonator callback!
  event.recipes.custommachinery.custom_machine('livingorrery:alchemical_resonator', 60)
    .requireStructure(resonator, resonatorKeys)
    .requireSource(200)
    .requireItem('kubejs:scientific_pebble').chance(0.0)
    .requireItem('4x minecraft:cobblestone')
    .produceItem('4x minecraft:glowstone_dust')
    .runCommandOnEnd('particle minecraft:happy_villager ~ ~1.3 ~ 0.5 0.4 0.5 0.05 12', 2, false)
    .id('livingorrery:resonator/pebble_control_group')

  // 3. Bad-Luck Warden Upgrade Template in the Echo Resonator (deeperdarker:otherside only!)
  event.recipes.custommachinery.custom_machine('livingorrery:alchemical_resonator', 160)
    .requireStructure(resonator, resonatorKeys)
    .dimensionWhitelist(['deeperdarker:otherside'])
    .requireEnergy(20000)
    .requireSource(3000)
    .requireItem('kubejs:calibrated_plate').chance(0.0)
    .requireItem('deeperdarker:resonarium_upgrade_smithing_template')
    .requireItem('deeperdarker:warden_carapace')
    .requireItem('2x minecraft:echo_shard')
    .produceItem('deeperdarker:warden_upgrade_smithing_template')
    .runCommandOnEnd('particle minecraft:sculk_soul ~ ~1.5 ~ 0.6 0.6 0.6 0.05 20', 2, false)
    .id('livingorrery:otherside/echo_warden_template')

  // 4. Please Knock — Reliable Optional Stalker Hunt (no extra free Soul Crystal; fight the real Stalker!)
  event.shaped(
    Item.of('gateways:gate_pearl[gateways:gateway="livingorrery:stalker_knock"]'),
    ['DSD', 'BKB', 'DOD'],
    {
      D: 'deeperdarker:soul_dust',
      S: 'minecraft:sculk_sensor',
      B: 'deeperdarker:sculk_bone',
      K: 'minecraft:bell',
      O: 'kubejs:orrery_shard'
    }
  ).id('livingorrery:gateway/stalker_knock_pearl')

  // 5. Trial Retry Relief — Once you hold both the Seal AND Crest (both kept!), retrying Astral Convergence skips Stabilizer cost!
  event.shaped(
    Item.of('gateways:gate_pearl[gateways:gateway="livingorrery:astral_convergence"]'),
    ['OGE', 'TCS', 'EGO'],
    {
      O: 'kubejs:orrery_shard',
      G: 'botania:gaia_ingot',
      E: 'justdirethings:eclipsealloy_ingot',
      T: 'kubejs:titans_seal',
      C: 'kubejs:cataclysmic_crest',
      S: 'oritech:fluxite'
    }
  ).keepIngredient('kubejs:titans_seal').keepIngredient('kubejs:cataclysmic_crest')
    .id('livingorrery:gateway/astral_convergence_retry')
})
