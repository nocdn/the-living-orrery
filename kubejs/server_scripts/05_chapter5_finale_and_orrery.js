// =============================================================================
// Chapter 5 & Grand Finale: The Living Orrery — Live Harmonic Convergence
// + Fixed Bottom-Up Multiblock Structures + Recurring Orrery Utility Recipes
// + Alchemical Resonator + All 4 Gateways + Gaia II Dice Gate + Epilogue Creative Toys!
// =============================================================================

ServerEvents.recipes(event => {
  // ---------------------------------------------------------------------------
  // 0. REMOVE PRE-VICTORY BOTANIA CREATIVE RECIPES (Gated properly behind Seed!)
  // ---------------------------------------------------------------------------
  event.remove({ id: /^botania:creative\// })

  // ---------------------------------------------------------------------------
  // 1. ALCHEMICAL RESONATOR MULTIBLOCK (Bottom-Up Layer Order: index 0 = floor!)
  // ---------------------------------------------------------------------------
  event.shaped(
    Item.of('custommachinery:custom_machine_item[custommachinery:machine="livingorrery:alchemical_resonator"]'),
    [
      'ROR',
      'SFS',
      'MBM'
    ],
    {
      R: 'botania:livingrock_bricks',
      O: 'occultism:otherstone',
      S: 'ars_nouveau:source_gem_block',
      F: 'kubejs:living_brass_frame',
      M: 'theurgy:mercury_crystal',
      B: 'naturesaura:infused_stone'
    }
  ).id('livingorrery:ch2/alchemical_resonator_controller')

  // Bottom Layer (y=-1): 3x3 Livingrock Bricks + Otherstone corners + Infused Stone center
  // Top Layer (y=0): Resonator center flanked left & right by 2 Ars Source Jars!
  const resonatorPattern = [
    ['OLO', 'LIL', 'OLO'],
    ['   ', 'JmJ', '   ']
  ]
  const resonatorKeys = {
    L: 'botania:livingrock_bricks',
    O: 'occultism:otherstone',
    I: 'naturesaura:infused_stone',
    J: 'ars_nouveau:source_jar'
  }

  // Resonator Recipe 1: Bulk Alchemical Catalysts (4x yield using live Sal Ammoniac + Source!)
  event.recipes.custommachinery.custom_machine('livingorrery:alchemical_resonator', 120)
    .requireStructure(resonatorPattern, resonatorKeys)
    .requireSource(2000)
    .requireFluid(Fluid.of('theurgy:sal_ammoniac', 500))
    .requireItem('theurgy:mercury_shard')
    .requireItem('occultism:spirit_attuned_gem')
    .requireItem('ars_nouveau:source_gem')
    .requireItem('kubejs:verdant_alloy_ingot')
    .produceItem('4x kubejs:alchemical_catalyst')
    .id('livingorrery:resonator/bulk_alchemical_catalyst')

  // Resonator Recipe 2: Bulk Source-Bound Ingots (4x yield!)
  event.recipes.custommachinery.custom_machine('livingorrery:alchemical_resonator', 100)
    .requireStructure(resonatorPattern, resonatorKeys)
    .requireSource(2000)
    .requireItem('2x botania:manasteel_ingot')
    .requireItem('2x naturesaura:gold_leaf')
    .requireItem('ars_nouveau:source_gem')
    .produceItem('4x kubejs:source_bound_ingot')
    .id('livingorrery:resonator/bulk_source_bound_ingot')

  // Resonator Recipe 3: Orrery Shard Resonance -> Stellarite Piece!
  event.recipes.custommachinery.custom_machine('livingorrery:alchemical_resonator', 140)
    .requireStructure(resonatorPattern, resonatorKeys)
    .requireEnergy(20000)
    .requireSource(3000)
    .requireItem('4x kubejs:orrery_shard')
    .requireItem('forbidden_arcanus:arcane_crystal')
    .requireItem('botania:mana_diamond')
    .produceItem('forbidden_arcanus:stellarite_piece')
    .id('livingorrery:resonator/shard_to_stellarite')

  // Resonator Recipe 4: Deterministic Artisan Relic (ZERO village chest RNG softlock for F&A Clibano!)
  event.recipes.custommachinery.custom_machine('livingorrery:alchemical_resonator', 180)
    .requireStructure(resonatorPattern, resonatorKeys)
    .requireEnergy(40000)
    .requireSource(5000)
    .requireFluid(Fluid.of('theurgy:sal_ammoniac', 1000))
    .requireItem('8x kubejs:orrery_shard')
    .requireItem('4x forbidden_arcanus:deorum_ingot')
    .requireItem('2x kubejs:alchemical_catalyst')
    .requireItem('minecraft:smithing_table')
    .produceItem('forbidden_arcanus:artisan_relic')
    .id('livingorrery:resonator/deterministic_artisan_relic')

  // ---------------------------------------------------------------------------
  // 1B. CUSTOM MULTIBLOCK #3: THE ASTRAL OBSERVATORY (Open-Sky Starlight Dome!)
  // ---------------------------------------------------------------------------
  event.shaped(
    Item.of('custommachinery:custom_machine_item[custommachinery:machine="livingorrery:astral_observatory"]'),
    [
      'GMG',
      'CFC',
      'DBD'
    ],
    {
      G: 'botania:mana_glass',
      M: 'minecraft:spyglass',
      C: 'kubejs:orrery_casing',
      F: 'kubejs:living_brass_frame',
      D: 'forbidden_arcanus:polished_darkstone',
      B: 'naturesaura:gold_brick'
    }
  ).id('livingorrery:ch3/astral_observatory_controller')

  // Bottom-Up 3x3x2 Sky-Facing Observatory Dome:
  // Layer 0 (y=-1): 3x3 Polished Darkstone corners, Gold Brick edges, Gilded Orrery Frame center
  // Layer 1 (y=0): Observatory center framed by 4 corner Mana Glass aperture lenses!
  const observatoryPattern = [
    ['DBD', 'BCB', 'DBD'],
    ['G G', ' m ', 'G G']
  ]
  const observatoryKeys = {
    D: 'forbidden_arcanus:polished_darkstone',
    B: 'naturesaura:gold_brick',
    C: 'kubejs:orrery_casing',
    G: 'botania:mana_glass'
  }

  // Observatory Recipe 1: Starlight Time Crystallization (feeds JDT Time Wand fuel cleanly!)
  event.recipes.custommachinery.custom_machine('livingorrery:astral_observatory', 140)
    .requireStructure(observatoryPattern, observatoryKeys)
    .mustSeeSky()
    .requireEnergy(25000)
    .requireSource(3000)
    .requireItem('botania:hourglass')
    .requireItem('2x kubejs:orrery_shard')
    .requireItem('justdirethings:celestigem')
    .produceItem('4x justdirethings:time_crystal')
    .runCommandOnEnd('particle minecraft:end_rod ~ ~1.5 ~ 0.6 0.6 0.6 0.04 20', 2, false)
    .id('livingorrery:observatory/starlight_time_crystals')

  // Observatory Recipe 2: Cheaper Open-Sky Artisan Relic (6 Shards instead of 8!)
  event.recipes.custommachinery.custom_machine('livingorrery:astral_observatory', 160)
    .requireStructure(observatoryPattern, observatoryKeys)
    .mustSeeSky()
    .requireEnergy(30000)
    .requireSource(4000)
    .requireItem('6x kubejs:orrery_shard')
    .requireItem('2x forbidden_arcanus:deorum_ingot')
    .requireItem('minecraft:smithing_table')
    .produceItem('forbidden_arcanus:artisan_relic')
    .runCommandOnEnd('particle minecraft:enchant ~ ~1.5 ~ 0.6 0.6 0.6 0.5 30', 2, false)
    .id('livingorrery:observatory/sky_artisan_relic')

  // Observatory Recipe 3: High-Yield Safe Boss Trophy Imprints (3x Quantum Imprints!)
  event.recipes.custommachinery.custom_machine('livingorrery:astral_observatory', 120)
    .requireStructure(observatoryPattern, observatoryKeys)
    .mustSeeSky()
    .requireEnergy(40000)
    .requireSource(3000)
    .requireItem('kubejs:cataclysmic_crest').chance(0.0)
    .requireItem('2x justdirethings:eclipsealloy_ingot')
    .requireItem('2x oritech:fluxite')
    .produceItem('3x kubejs:quantum_imprint')
    .runCommandOnEnd('particle minecraft:end_rod ~ ~1.5 ~ 0.7 0.7 0.7 0.05 25', 2, false)
    .id('livingorrery:observatory/quantum_imprint_3x')

  // Observatory Recipes 4-6: Geode Prediction (Budding Diamond, Emerald, Redstone under open sky!)
  ;[
    ['diamond', 'minecraft:diamond_block', 'geore:budding_diamond'],
    ['emerald', 'minecraft:emerald_block', 'geore:budding_emerald'],
    ['redstone', 'minecraft:redstone_block', 'geore:budding_redstone']
  ].forEach(([name, blockId, outId]) => {
    event.recipes.custommachinery.custom_machine('livingorrery:astral_observatory', 140)
      .requireStructure(observatoryPattern, observatoryKeys)
      .mustSeeSky()
      .requireSource(3000)
      .requireItem('4x kubejs:orrery_shard')
      .requireItem('minecraft:amethyst_block')
      .requireItem(blockId)
      .produceItem(`2x ${outId}`)
      .runCommandOnEnd('particle minecraft:wax_on ~ ~1.5 ~ 0.6 0.6 0.6 0.05 20', 2, false)
      .id(`livingorrery:observatory/predict_budding_${name}`)
  })

  // ---------------------------------------------------------------------------
  // 2. THE LIVING ORRERY — 3 EVOLVING STAGES (Bottom-Up Layer Order!)
  //    Each stage visibly preserves & expands the previous stage!
  // ---------------------------------------------------------------------------

  // Stage I (Ch. 2): 3x3 Gilded Orrery Frame floor + 4 corner Botania Mana Pylons
  const orreryStage1Pattern = [
    ['CCC', 'CCC', 'CCC'],
    ['P P', ' m ', 'P P']
  ]
  const orreryStage1Keys = {
    C: 'kubejs:orrery_casing',
    P: 'botania:mana_pylon'
  }

  // Stage II (Ch. 3): Preserves Stage I + adds 4 cardinal Actually Additions Palis Crystal Blocks!
  const orreryStage2Pattern = [
    ['     ', ' CCC ', ' CCC ', ' CCC ', '     '],
    ['  A  ', ' P P ', 'A m A', ' P P ', '  A  ']
  ]
  const orreryStage2Keys = {
    C: 'kubejs:orrery_casing',
    P: 'botania:mana_pylon',
    A: 'actuallyadditions:palis_crystal_block'
  }

  // Stage III Awakened Shrine (Ch. 5): 5x5 Grand Shrine — preserves Casing & Palis accents,
  // expands with Fluix ring, 4 cardinal Dark Rune Blocks, and 4 supported Oritech Fluxite corner pillars under Natura Pylons!
  const orreryStage3Pattern = [
    ['OFDFO', 'FCCCF', 'DCCCD', 'FCCCF', 'OFDFO'],
    ['N A N', ' P P ', 'A m A', ' P P ', 'N A N']
  ]
  const orreryStage3Keys = {
    C: 'kubejs:orrery_casing',
    O: 'oritech:fluxite_block',
    D: 'forbidden_arcanus:rune_block',
    F: 'ae2:fluix_block',
    A: 'actuallyadditions:palis_crystal_block',
    P: 'botania:mana_pylon',
    N: 'botania:natura_pylon'
  }

  // --- SAFE COMMISSIONING & WHIMSICAL "FIRST FAILED EXPERIMENT" ---
  event.recipes.custommachinery.custom_machine('livingorrery:living_orrery', 60)
    .requireStructure(orreryStage1Pattern, orreryStage1Keys)
    .requireEnergy(500)
    .requireSource(100)
    .requireItem('kubejs:calibration_plate')
    .produceItem('kubejs:calibrated_plate')
    .id('livingorrery:orrery/commissioning_calibration')

  event.recipes.custommachinery.custom_machine('livingorrery:living_orrery', 40)
    .requireStructure(orreryStage1Pattern, orreryStage1Keys)
    .requireSource(200)
    .requireItem('minecraft:cobblestone')
    .requireItem('kubejs:orrery_shard')
    .produceItem('kubejs:scientific_pebble')
    .id('livingorrery:orrery/first_failed_experiment')

  // --- RECURRING USEFUL STAGE I & STAGE II ORRERY RECIPES (Live With Your Monument!) ---
  // Stage I Utility: Bulk Gilded Orrery Frames (8x cheaply via Source!)
  event.recipes.custommachinery.custom_machine('livingorrery:living_orrery', 80)
    .requireStructure(orreryStage1Pattern, orreryStage1Keys)
    .requireSource(1000)
    .requireItem('4x botania:livingrock_bricks')
    .requireItem('2x kubejs:verdant_alloy_ingot')
    .requireItem('2x minecraft:lapis_lazuli')
    .produceItem('8x kubejs:orrery_casing')
    .id('livingorrery:orrery/stage1_bulk_casings')

  // Stage I Utility: Scientific Pebble (reusable!) + Orrery Shards -> Nature's Aura Sky Ingots!
  event.recipes.custommachinery.custom_machine('livingorrery:living_orrery', 100)
    .requireStructure(orreryStage1Pattern, orreryStage1Keys)
    .requireSource(2000)
    .requireItem('kubejs:scientific_pebble').chance(0.0)
    .requireItem('2x kubejs:orrery_shard')
    .requireItem('2x naturesaura:infused_iron')
    .produceItem('4x naturesaura:sky_ingot')
    .id('livingorrery:orrery/stage1_sky_ingot_resonance')

  // Stage II Utility: Bulk Empowered Diamatine Crystals (4x using FE + Source + Pink Slime!)
  event.recipes.custommachinery.custom_machine('livingorrery:living_orrery', 120)
    .requireStructure(orreryStage2Pattern, orreryStage2Keys)
    .requireEnergy(20000)
    .requireSource(2500)
    .requireFluid(Fluid.of('industrialforegoing:pink_slime', 250))
    .requireItem('4x actuallyadditions:diamatine_crystal')
    .requireItem('kubejs:alchemical_catalyst')
    .produceItem('4x actuallyadditions:empowered_diamatine_crystal')
    .id('livingorrery:orrery/stage2_bulk_empowered_diamatine')

  // Stage II Utility: Repeatable Wilden Tribute Echo (requires keeping your earned Arcane Ring!)
  event.recipes.custommachinery.custom_machine('livingorrery:living_orrery', 140)
    .requireStructure(orreryStage2Pattern, orreryStage2Keys)
    .requireEnergy(30000)
    .requireSource(4000)
    .requireItem('kubejs:arcane_ring').chance(0.0)
    .requireItem('ars_nouveau:wilden_horn')
    .requireItem('ars_nouveau:wilden_spike')
    .requireItem('ars_nouveau:wilden_wing')
    .requireItem('occultism:spirit_attuned_gem')
    .produceItem('ars_nouveau:wilden_tribute')
    .id('livingorrery:orrery/stage2_repeatable_wilden_tribute')

  // --- MAIN STORY RING MILESTONES ---
  // Chapter II uses the Nether bottle recipe in 11.

  // CHAPTER 3 MILESTONE: Ring of Harmonic Pressure (Stage II Orrery + FE + Source + Pink Slime + Gaia I!)
  event.recipes.custommachinery.custom_machine('livingorrery:living_orrery', 240)
    .requireStructure(orreryStage2Pattern, orreryStage2Keys)
    .requireEnergy(100000)
    .requireSource(10000)
    .requireFluid(Fluid.of('industrialforegoing:pink_slime', 1000))
    .requireItem('2x kubejs:harmonic_circuit')
    .requireItem('2x enderio:vibrant_alloy_ingot')
    .requireItem('actuallyadditions:empowered_diamatine_crystal')
    .requireItem('4x botania:life_essence')
    .requireItem('industrialforegoing:machine_frame_advanced')
    // Recovery can only go backward once the next milestone has seen the previous Ring.
    .requireItem('kubejs:arcane_ring').chance(0.0)
    .produceItem('kubejs:pressure_ring')
    .runCommandOnEnd('particle minecraft:end_rod ~ ~1.5 ~ 1.2 1.2 1.2 0.06 55', 2, false)
    .runCommandOnEnd('playsound minecraft:block.beacon.power_select block @a[distance=..24] ~ ~ ~ 0.9 1.35', 2, false)
    .id('livingorrery:orrery/ch3_pressure_ring')

  // GRAND FINALE: THE SEED OF A NEW DAWN — TRUE LIVE PER-TICK CONVERGENCE!
  // 250 ticks * (2,000 FE/t + 100 Source/t + 16 mB/t Ether Gas) = 500k FE, 25k Source, 4,000 mB Ether Gas.
  // Exceeds the Orrery's working buffers (200k FE, 12k Source, 3,000 mB Fluid) so ALL THREE LINES MUST RUN LIVE!
  event.recipes.custommachinery.custom_machine('livingorrery:living_orrery', 250)
    .requireStructure(orreryStage3Pattern, orreryStage3Keys)
    .requireEnergyPerTick(2000)
    .requireSourcePerTick(100)
    .requireFluidPerTick(Fluid.of('industrialforegoing:ether_gas', 16))
    .requireItem('kubejs:verdant_ring')
    .requireItem('kubejs:arcane_ring')
    .requireItem('kubejs:pressure_ring')
    .requireItem('kubejs:quantum_ring')
    .requireItem('kubejs:celestial_ring')
    .requireItem('kubejs:celestial_keystone')
    .produceItem('kubejs:seed_of_new_dawn')
    .runCommandOnEnd('particle minecraft:totem_of_undying ~ ~2.0 ~ 1.5 1.5 1.5 0.12 120', 2, false)
    .runCommandOnEnd('particle minecraft:end_rod ~ ~2.0 ~ 1.8 1.5 1.8 0.08 80', 2, false)
    .runCommandOnEnd('playsound minecraft:ui.toast.challenge_complete block @a[distance=..48] ~ ~ ~ 1.0 1.0', 2, false)
    .id('livingorrery:orrery/finale_seed_of_new_dawn')

  // ---------------------------------------------------------------------------
  // 3. ALL 4 CUSTOM GATEWAYS TO ETERNITY PEARL RECIPES (Zero Boss Bypasses!)
  // ---------------------------------------------------------------------------
  // Ch. 1-2: Gateway of the Verdant Grove
  event.custom({
    type: 'gateways:gate_recipe',
    group: 'gateways',
    pattern: ['PGP', 'GEG', 'LVL'],
    key: {
      P: { tag: 'botania:petals' },
      G: { item: 'naturesaura:gold_leaf' },
      E: { item: 'minecraft:ender_pearl' },
      L: { item: 'botania:livingrock' },
      V: { item: 'kubejs:verdant_alloy_ingot' }
    },
    result: { id: 'gateways:gate_pearl' },
    gateway: 'livingorrery:verdant_trial'
  }).id('livingorrery:gateway/verdant_trial_pearl')

  // Ch. 3: Gateway of the Pressurized Vault (rewards PCB Blueprint, Prismarine, Lubricant & Empowered Crystals!)
  event.custom({
    type: 'gateways:gate_recipe',
    group: 'gateways',
    pattern: ['PMP', 'RCR', 'PMP'],
    key: {
      P: { item: 'kubejs:pressurized_mana_plate' },
      M: { item: 'pneumaticcraft:ingot_iron_compressed' },
      R: { item: 'actuallyadditions:palis_crystal' },
      C: { item: 'enderio:void_chassis' }
    },
    result: { id: 'gateways:gate_pearl' },
    gateway: 'livingorrery:pressurized_vault'
  }).id('livingorrery:gateway/pressurized_vault_pearl')

  // Ch. 4: Echo of the Cataclysm — requires reusable Seal of the Fallen Titans (net-positive Ignitium/Witherite/Ashes!)
  event.shaped(
    Item.of('gateways:gate_pearl[gateways:gateway="livingorrery:cataclysm_echo"]'),
    ['SBS', 'NTN', 'SOS'],
    {'S': 'kubejs:orrery_shard', 'B': 'cataclysm:burning_ashes', 'N': 'minecraft:nether_star', 'T': 'kubejs:titans_seal', 'O': 'kubejs:alchemical_catalyst'}
  ).keepIngredient('kubejs:titans_seal').id('livingorrery:gateway/cataclysm_echo_pearl')

  // Ch. 5: Trial of the Astral Convergence — REQUIRES Seal of the Fallen Titans (cannot bypass Cataclysm!)
  // Rewards exclusive Heart of the Astral Convergence for the Celestial Keystone!
  event.shaped(
    Item.of('gateways:gate_pearl[gateways:gateway="livingorrery:astral_convergence"]'),
    ['GCG', 'STS', 'EOE'],
    {'G': 'botania:gaia_ingot', 'C': 'kubejs:rune_of_convergence', 'S': 'kubejs:astral_stabilizer', 'T': 'kubejs:titans_seal', 'E': 'justdirethings:eclipsealloy_ingot', 'O': 'oritech:fluxite'}
  ).keepIngredient('kubejs:titans_seal').id('livingorrery:gateway/astral_convergence_pearl')

  // ---------------------------------------------------------------------------
  // 4. EXPLORATION REWARD: ASTRONOMER'S ORRERY SHARD CHOICES
  // ---------------------------------------------------------------------------
  event.shapeless('2x ars_nouveau:source_gem', ['kubejs:orrery_shard', 'minecraft:amethyst_shard'])
    .id('livingorrery:shards/to_source_gems')
  event.shapeless('2x theurgy:sal_ammoniac_crystal', ['kubejs:orrery_shard', 'minecraft:quartz'])
    .id('livingorrery:shards/to_sal_ammoniac')
  event.shapeless('2x forbidden_arcanus:arcane_crystal', ['kubejs:orrery_shard', 'minecraft:lapis_lazuli'])
    .id('livingorrery:shards/to_arcane_crystal')
  event.custom({
    type: 'occultism:spirit_fire',
    ingredient: { item: 'kubejs:orrery_shard' },
    result: { count: 2, id: 'occultism:spirit_attuned_gem' }
  }).id('livingorrery:shards/spiritfire_to_spirit_gem')

  // ---------------------------------------------------------------------------
  // 5. BUREAU OF MISPLACED INGREDIENTS (Recover a lost Ring once you've surpassed it!)
  // ---------------------------------------------------------------------------
  event.shapeless('kubejs:verdant_ring', ['kubejs:arcane_ring', '2x kubejs:verdant_alloy_ingot', 'kubejs:orrery_shard'])
    .keepIngredient('kubejs:arcane_ring').id('livingorrery:recovery/verdant_ring')
  event.shapeless('kubejs:arcane_ring', ['kubejs:pressure_ring', '2x kubejs:source_bound_ingot', 'kubejs:orrery_shard'])
    .keepIngredient('kubejs:pressure_ring').id('livingorrery:recovery/arcane_ring')
  event.shapeless('kubejs:pressure_ring', ['kubejs:quantum_ring', '2x kubejs:harmonic_circuit', 'kubejs:orrery_shard'])
    .keepIngredient('kubejs:quantum_ring').id('livingorrery:recovery/pressure_ring')

  // ---------------------------------------------------------------------------
  // 6. EPILOGUE CREATIVE SANDBOX REWARDS (Seed of a New Dawn is REUSABLE!)
  // ---------------------------------------------------------------------------
  event.shaped('botania:creative_pool', [
    'GFG',
    'MSM',
    'GFG'
  ], {
    G: 'botania:gaia_ingot',
    F: 'botania:fabulous_pool',
    M: 'botania:mana_diamond_block',
    S: 'kubejs:seed_of_new_dawn'
  }).keepIngredient('kubejs:seed_of_new_dawn').id('livingorrery:epilogue/creative_mana_pool')

  event.shaped(
    Item.of('botania:mana_tablet[minecraft:custom_data={creative:1,mana:500000},minecraft:rarity="epic"]'),
    [
      'GTG',
      'RSR',
      'GTG'
    ],
    {
      G: 'botania:gaia_ingot',
      T: 'botania:mana_tablet',
      R: 'kubejs:rune_of_convergence',
      S: 'kubejs:seed_of_new_dawn'
    }
  ).keepIngredient('kubejs:seed_of_new_dawn').id('livingorrery:epilogue/creative_mana_tablet')

  event.shaped('botania:corporea_spark_creative', [
    'GCG',
    'CSC',
    'GCG'
  ], {
    G: 'botania:gaia_ingot',
    C: 'botania:corporea_spark_master',
    S: 'kubejs:seed_of_new_dawn'
  }).keepIngredient('kubejs:seed_of_new_dawn').id('livingorrery:epilogue/creative_corporea_spark')

  event.shaped('ars_nouveau:creative_source_jar', [
    'GWG',
    'JSJ',
    'GWG'
  ], {
    G: 'ars_nouveau:source_gem_block',
    W: 'ars_nouveau:wilden_tribute',
    J: 'ars_nouveau:source_jar',
    S: 'kubejs:seed_of_new_dawn'
  }).keepIngredient('kubejs:seed_of_new_dawn').id('livingorrery:epilogue/creative_source_jar')

  event.shaped('ae2:creative_energy_cell', [
    'QFQ',
    'ESE',
    'QFQ'
  ], {
    Q: 'oritech:fluxite_block',
    F: 'ae2:fluix_block',
    E: 'justdirethings:eclipsealloy_block',
    S: 'kubejs:seed_of_new_dawn'
  }).keepIngredient('kubejs:seed_of_new_dawn').id('livingorrery:epilogue/creative_ae2_energy')

  event.shaped('replication:creative_matter_tank', [
    'RMR',
    'TST',
    'RMR'
  ], {
    R: 'replication:replica_ingot',
    M: 'theurgy:mercury_crystal',
    T: 'replication:matter_tank',
    S: 'kubejs:seed_of_new_dawn'
  }).keepIngredient('kubejs:seed_of_new_dawn').id('livingorrery:epilogue/creative_matter_tank')
})

// Botania Revived: Chapter 5 Ring of Celestial Harmony (Requires Gaia II's exclusive Dice of Fate!)
BotaniaEvents.server(event => {
  event.manaInfusion('botania:black_lotus', 'kubejs:orrery_shard')
    .mana(1000)
    .id('livingorrery:shards/mana_to_black_lotus')

  event.terraPlate('kubejs:celestial_ring', [
    'botania:dice',
    'botania:gaia_ingot',
    'botania:terrasteel_ingot',
    'kubejs:rune_of_convergence',
    'kubejs:astral_stabilizer',
    'naturesaura:sky_ingot',
    'justdirethings:eclipsealloy_ingot'
  ]).mana(500000).id('livingorrery:ch5/celestial_ring')
})
