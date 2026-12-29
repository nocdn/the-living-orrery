// =============================================================================
// Chapter 4: Quantum Networks & The Forged Soul — Ring of Quantum Convergence
// Interweaving: AE2 <-> Forbidden & Arcanus (Hephaestus Forge + Clibano)
//               <-> Oritech (Multiblocks + Safe Calibrated Particle Accelerator)
//               <-> Replication (Non-Circular!) <-> JDT (T3-T4) <-> Cataclysm
// =============================================================================

ServerEvents.recipes(event => {
  // 1. Graduating to Applied Energistics 2 (Clean Press Engraving from Blank Matrix + Earned Pattern Provider!)
  const pressDefs = [
    ['ae2:calculation_processor_press', 'ae2:certus_quartz_crystal'],
    ['ae2:engineering_processor_press', 'actuallyadditions:diamatine_crystal'],
    ['ae2:logic_processor_press', 'enderio:energetic_alloy_ingot'],
    ['ae2:silicon_press', 'actuallyadditions:black_quartz']
  ]
  pressDefs.forEach(([press, core]) => {
    event.shapeless(press, ['kubejs:blank_press_matrix', core])
      .id(`livingorrery:ch4/engrave_${press.split(':')[1]}`)
  })

  event.remove({ output: 'ae2:controller' })
  event.shaped('ae2:controller', [
    'EHE',
    'PFP',
    'COC'
  ], {
    E: 'botania:elementium_ingot',
    H: 'kubejs:harmonic_circuit',
    P: 'actuallyadditions:empowered_palis_crystal',
    F: 'ae2:fluix_block',
    C: 'ae2:engineering_processor',
    O: 'enderio:octadic_capacitor'
  }).id('livingorrery:ch4/ae2_controller')

  // Gate full ME auto-crafting Pattern Providers with a Harmonic Circuit (controllerless early storage still works!)
  event.remove({ id: 'ae2:network/blocks/pattern_providers_interface' })
  event.shaped('ae2:pattern_provider', [
    'ICI',
    'AHE',
    'III'
  ], {
    I: 'minecraft:iron_ingot',
    C: 'minecraft:crafting_table',
    A: 'ae2:annihilation_core',
    H: 'kubejs:harmonic_circuit',
    E: 'ae2:formation_core'
  }).id('livingorrery:ch4/ae2_pattern_provider')

  // 2. Just Dire Things Tiers 3-4 (Celestigem & Eclipse Alloy)
  event.remove({ output: 'justdirethings:gooblock_tier3' })
  event.custom({
    type: 'actuallyadditions:empowering',
    base: { item: 'justdirethings:gooblock_tier2' },
    color: 9127187,
    energy: 25000,
    modifiers: [
      { item: 'botania:dragonstone' },
      { item: 'enderio:end_steel_ingot' },
      { item: 'ae2:fluix_pearl' },
      { item: 'forbidden_arcanus:mundabitur_dust' }
    ],
    result: { count: 1, id: 'justdirethings:gooblock_tier3' },
    time: 100
  }).id('livingorrery:ch4/jdt_goo_tier3')

  event.remove({ output: 'justdirethings:gooblock_tier4' })
  event.custom({
    type: 'oritech:atomic_forge',
    ingredients: [
      { item: 'justdirethings:gooblock_tier3' },
      { item: 'kubejs:astral_stabilizer' },
      { item: 'oritech:fluxite' }
    ],
    results: [
      { count: 1, id: 'justdirethings:gooblock_tier4' }
    ],
    time: 20
  }).id('livingorrery:ch4/jdt_goo_tier4')

  // 3. Forbidden & Arcanus: Preserve authentic in-world awakening + Reduce Soul-Sand tedium!
  // High-yield Magitech Mundabitur Dust (cross-mod boost!)
  event.shapeless('8x forbidden_arcanus:mundabitur_dust', [
    'forbidden_arcanus:arcane_crystal_dust',
    'naturesaura:sky_ingot',
    'occultism:iesnium_ingot',
    'minecraft:blaze_powder',
    'minecraft:redstone',
    'minecraft:bone_meal'
  ]).id('livingorrery:ch4/magitech_mundabitur_dust')

  // Soul-labor relief! Craft Enchanted Souls (worth 10 Souls each in the Hephaestus Forge!)
  // via Ender IO Soul Binder or Botania Runic Altar so you never grind 193 Soul Sand blocks!
  event.custom({
    type: 'enderio:soul_binding',
    energy: 20000,
    experience: 2,
    input: { item: 'forbidden_arcanus:soul' },
    mob_category: 'monster',
    output: { count: 2, id: 'forbidden_arcanus:enchanted_soul' }
  }).id('livingorrery:ch4/soulbind_enchanted_soul')

  // 4. Oritech Multiblock Progression (Assembler, Atomic Forge, Two-Controller Particle Accelerator!)
  event.remove({ output: 'oritech:assembler_block' })
  event.shaped('oritech:assembler_block', [
    'CHC',
    'MFA',
    'PTP'
  ], {
    C: 'justdirethings:celestigem',
    H: 'kubejs:harmonic_circuit',
    M: 'oritech:motor',
    F: 'industrialforegoing:machine_frame_advanced',
    A: 'oritech:machine_core_2',
    P: 'pneumaticcraft:reinforced_pressure_tube',
    T: 'oritech:steel_ingot'
  }).id('livingorrery:ch4/oritech_assembler')

  event.remove({ output: 'oritech:atomic_forge_block' })
  event.shaped('oritech:atomic_forge_block', [
    'SAS',
    'HCH',
    'DFD'
  ], {
    S: 'kubejs:astral_stabilizer',
    A: 'oritech:adamant_ingot',
    H: 'kubejs:harmonic_circuit',
    C: 'oritech:machine_core_4',
    D: 'oritech:duratium_ingot',
    F: 'industrialforegoing:machine_frame_advanced'
  }).id('livingorrery:ch4/oritech_atomic_forge')

  event.remove({ output: 'oritech:accelerator_controller' })
  // Controller is defined once in 09.

  // Bulk Harmonic Circuit x4 in Oritech Assembler!
  event.custom({
    type: 'oritech:assembler',
    ingredients: [
      { item: 'pneumaticcraft:printed_circuit_board' },
      { item: 'enderio:double_layer_capacitor' },
      { item: 'actuallyadditions:empowered_palis_crystal' },
      { item: 'kubejs:pressurized_mana_plate' }
    ],
    results: [
      { count: 4, id: 'kubejs:harmonic_circuit' }
    ],
    time: 100
  }).id('livingorrery:ch4/oritech_bulk_harmonic_circuit')

  // 5. Replication — FIXED! Uses Oritech Motor instead of circular Replicator Motor!
  // (The native Replicator Motor Blueprint becomes your first awesome self-printed speed upgrade!)
  event.remove({ output: 'replication:replicator' })
  event.shaped('replication:replicator', [
    'CMC',
    'EFE',
    'PRP'
  ], {
    C: 'justdirethings:celestigem',
    M: 'theurgy:mercury_crystal',
    E: 'ae2:engineering_processor',
    F: 'replication:replicator_enclosure',
    P: 'oritech:processing_unit',
    R: 'oritech:motor'
  }).id('livingorrery:ch4/replication_replicator')

  // Custom Replication Matter Values for favorite pack building/base items!
  const customMatters = [
    ['botania:livingrock', [{ type: 'replication:earth', amount: 4.0 }, { type: 'replication:organic', amount: 1.0 }]],
    ['botania:livingwood_log', [{ type: 'replication:organic', amount: 4.0 }, { type: 'replication:earth', amount: 1.0 }]],
    ['occultism:otherstone', [{ type: 'replication:earth', amount: 4.0 }, { type: 'replication:ender', amount: 1.0 }]],
    ['ars_nouveau:source_gem', [{ type: 'replication:precious', amount: 4.0 }, { type: 'replication:quantum', amount: 1.0 }]],
    ['actuallyadditions:black_quartz', [{ type: 'replication:nether', amount: 3.0 }, { type: 'replication:earth', amount: 2.0 }]],
    ['forbidden_arcanus:darkstone', [{ type: 'replication:earth', amount: 4.0 }]]
  ]
  customMatters.forEach(([itemId, matter]) => {
    event.custom({
      type: 'replication:matter_value',
      input: { item: itemId },
      matter: matter
    }).id(`livingorrery:ch4/matter_${itemId.replace(':', '_')}`)
  })

  // Seal and Crest are defined once in 11.
  // Step C: Safe Reproducible Quantum Trophy Imprint (keeps Cataclysmic Crest so Accelerator misfires NEVER eat your Crest!)
  event.shaped('2x kubejs:quantum_imprint', [
    'EFE',
    'FCF',
    'EFE'
  ], {
    E: 'justdirethings:eclipsealloy_ingot',
    F: 'oritech:fluxite',
    C: 'kubejs:cataclysmic_crest'
  }).keepIngredient('kubejs:cataclysmic_crest').id('livingorrery:ch4/quantum_imprint')

  // 7. Oritech Particle Accelerator: 2 Safe Calibration Collisions + Quantum Ring at 1,000 Energy!
  // Calibration #1 (100 energy — easy low-speed test, makes Magnetic Coils!)
  event.custom({
    type: 'oritech:particle_collision',
    ingredients: [
      { item: 'minecraft:redstone' },
      { item: 'minecraft:cobblestone' }
    ],
    results: [
      { count: 2, id: 'oritech:magnetic_coil' }
    ],
    time: 100
  }).id('livingorrery:ch4/accel_calibration_100')

  // Calibration #2 (500 energy — mid-speed test, makes Accelerator Guide Rings!)
  event.custom({
    type: 'oritech:particle_collision',
    ingredients: [
      { item: 'kubejs:pressurized_mana_plate' },
      { item: 'ae2:fluix_crystal' }
    ],
    results: [
      { count: 4, id: 'oritech:accelerator_ring' }
    ],
    time: 500
  }).id('livingorrery:ch4/accel_calibration_500')

  // Chapter 4 Milestone (1,000 energy — aligns cleanly with Sensor comparator band & uses safe Quantum Imprint!)
  event.custom({
    type: 'oritech:particle_collision',
    ingredients: [
      { item: 'ae2:singularity' },
      { item: 'kubejs:quantum_imprint' }
    ],
    results: [
      { count: 1, id: 'kubejs:quantum_ring' }
    ],
    time: 1000
  }).id('livingorrery:ch4/quantum_ring_collision')
})

// Botania Revived: Custom Rune of Convergence + Enchanted Soul Altar Route + Elven Trade bonus!
BotaniaEvents.server(event => {
  event.runicAltar('2x kubejs:rune_of_convergence', [
    'kubejs:rune_of_alchemy',
    'botania:terrasteel_ingot',
    'ae2:fluix_pearl',
    'enderio:vibrant_alloy_ingot',
    'forbidden_arcanus:arcane_crystal'
  ]).mana(16000).id('livingorrery:ch4/rune_of_convergence')

  // Magical alternative to craft Enchanted Souls (worth 10 Souls in Hephaestus Forge!)
  event.runicAltar('2x forbidden_arcanus:enchanted_soul', [
    'forbidden_arcanus:soul',
    'botania:life_essence',
    'occultism:spirit_attuned_gem',
    'ars_nouveau:source_gem'
  ]).mana(10000).id('livingorrery:ch4/runic_enchanted_soul')

  // Elven Portal trade: 2x Just Dire Things Celestigem -> 2x Botania Dragonstone + Pixie Dust!
  event.elvenTrade(['2x botania:dragonstone', 'botania:pixie_dust'], ['2x justdirethings:celestigem'])
    .id('livingorrery:ch4/elven_celestigem_trade')
})
