// =============================================================================
// Chapter 3: Pressure, Beams & Conduits — The Ring of Harmonic Pressure
// Interweaving: Actually Additions <-> Ender IO (Slice'N'Splice + Alloys)
//               <-> PneumaticCraft (Pressure + Fluid Mixer + Canola Oil)
//               <-> Industrial Foregoing <-> XNet <-> SFM <-> HNN <-> Flux Networks
// =============================================================================

ServerEvents.recipes(event => {
  // 1. Actually Additions: Atomic Reconstructor & Cross-Mod Laser Zaps!
  event.remove({ output: 'actuallyadditions:atomic_reconstructor' })
  event.shaped('actuallyadditions:atomic_reconstructor', [
    'BSB',
    'QFE',
    'BRB'
  ], {
    B: 'justdirethings:blazegold_ingot',
    S: 'kubejs:source_bound_ingot',
    Q: 'actuallyadditions:black_quartz',
    F: 'kubejs:living_brass_frame',
    E: 'actuallyadditions:iron_casing',
    R: 'minecraft:redstone_block'
  }).id('livingorrery:ch3/atomic_reconstructor')

  event.custom({
    type: 'actuallyadditions:laser',
    energy: 80,
    ingredient: { item: 'botania:manasteel_ingot' },
    result: { id: 'kubejs:twinned_enori_crystal' }
  }).id('livingorrery:ch3/laser_manasteel_enori')

  event.custom({
    type: 'actuallyadditions:laser',
    energy: 80,
    ingredient: { item: 'ars_nouveau:source_gem' },
    result: { id: 'kubejs:twinned_palis_crystal' }
  }).id('livingorrery:ch3/laser_source_palis')

  event.custom({
    type: 'actuallyadditions:laser',
    energy: 100,
    ingredient: { item: 'justdirethings:blazegold_ingot' },
    result: { id: 'kubejs:twinned_restonia_crystal' }
  }).id('livingorrery:ch3/laser_blazegold_restonia')

  // Optical Multiplier: Zap Raw LaserIO Logic Chips -> 2x Finished Logic Chips!
  event.custom({
    type: 'actuallyadditions:laser',
    energy: 120,
    ingredient: { item: 'laserio:logic_chip_raw' },
    result: { id: 'kubejs:twinned_logic_chip' }
  }).id('livingorrery:ch3/laser_logic_chip_boost')

  // 2. Ender IO: Void Chassis & Magitech Alloy Alternatives!
  event.remove({ output: 'enderio:void_chassis' })
  event.shaped('enderio:void_chassis', [
    'FVF',
    'GBG',
    'FVF'
  ], {
    F: 'justdirethings:ferricore_ingot',
    V: 'actuallyadditions:void_crystal',
    G: 'enderio:grains_of_infinity',
    B: 'kubejs:living_brass_frame'
  }).id('livingorrery:ch3/enderio_void_chassis')

  event.custom({
    type: 'enderio:alloy_smelting',
    energy: 4800,
    experience: 0.4,
    inputs: [
      { count: 1, item: 'botania:manasteel_ingot' },
      { count: 1, item: 'minecraft:redstone' },
      { count: 1, item: 'minecraft:glowstone_dust' }
    ],
    output: { count: 2, id: 'enderio:energetic_alloy_ingot' }
  }).id('livingorrery:ch3/alloy_manasteel_energetic')

  event.custom({
    type: 'enderio:alloy_smelting',
    energy: 4800,
    experience: 0.4,
    inputs: [
      { count: 1, item: 'naturesaura:infused_iron' },
      { count: 1, item: 'minecraft:coal' },
      { count: 1, tag: 'c:obsidians' }
    ],
    output: { count: 2, id: 'enderio:dark_steel_ingot' }
  }).id('livingorrery:ch3/alloy_infused_dark_steel')

  // 3. Hostile Neural Networks: Clean Mob Simulation bridged with Ender IO & Actually Additions!
  event.remove({ output: 'hostilenetworks:sim_chamber' })
  event.shaped('hostilenetworks:sim_chamber', [
    'PBP',
    'SVC',
    'POP'
  ], {
    P: 'actuallyadditions:palis_crystal',
    B: 'justdirethings:blazegold_ingot',
    S: 'enderio:soularium_ingot',
    V: 'enderio:void_chassis',
    C: 'enderio:basic_capacitor',
    O: 'minecraft:obsidian'
  }).id('livingorrery:ch3/hnn_sim_chamber')

  // 4. Puzzle V — The Refinery That Grew in a Field (PneumaticCraft Shortcuts!)
  // Refined Canola Oil + Sal Ammoniac -> LPG!
  event.custom({
    type: 'pneumaticcraft:thermo_plant',
    inputs: {
      fluid: { amount: 1000, fluid: 'actuallyadditions:refined_canola_oil' },
      item: { item: 'theurgy:sal_ammoniac_crystal' }
    },
    outputs: {
      fluid_output: { amount: 1000, id: 'pneumaticcraft:lpg' }
    },
    temperature: { min: 373 }
  }).id('livingorrery:ch3/thermo_canola_to_lpg')

  // Sal Ammoniac + IF Plastic -> Liquid Plastic!
  event.custom({
    type: 'pneumaticcraft:thermo_plant',
    inputs: {
      fluid: { amount: 500, fluid: 'theurgy:sal_ammoniac' },
      item: { item: 'industrialforegoing:plastic' }
    },
    outputs: {
      fluid_output: { amount: 1000, id: 'pneumaticcraft:plastic' }
    },
    temperature: { min: 373 }
  }).id('livingorrery:ch3/thermo_sal_ammoniac_to_plastic')

  // Fluid Mixer Lubricant Shortcut: Canola Oil + Sal Ammoniac -> PneumaticCraft Lubricant!
  event.custom({
    type: 'pneumaticcraft:fluid_mixer',
    input1: { amount: 100, fluid: 'actuallyadditions:canola_oil' },
    input2: { amount: 50, fluid: 'theurgy:sal_ammoniac' },
    fluid_output: { amount: 100, id: 'pneumaticcraft:lubricant' },
    item_output: { count: 1, id: 'pneumaticcraft:glycerol' },
    pressure: 2.0,
    time: 120
  }).id('livingorrery:ch3/fluid_mixer_canola_lubricant')

  // Pressure Chamber Implosion: Dark Steel + Manasteel + Restonia -> Pressurized Mana-Steel Plate!
  event.custom({
    type: 'pneumaticcraft:pressure_chamber',
    inputs: [
      { count: 1, item: 'enderio:dark_steel_ingot' },
      { count: 1, item: 'botania:manasteel_ingot' },
      { count: 1, item: 'actuallyadditions:restonia_crystal' }
    ],
    pressure: 2.0,
    results: [
      { count: 2, id: 'kubejs:pressurized_mana_plate' }
    ]
  }).id('livingorrery:ch3/pressure_mana_plate')

  // Clean Single-Step AE2 Blank Press Matrix (1 craft unlocks all 4 AE2 Presses cheaply in Ch. 4!)
  event.custom({
    type: 'pneumaticcraft:pressure_chamber',
    inputs: [
      { count: 2, item: 'kubejs:pressurized_mana_plate' },
      { count: 1, item: 'pneumaticcraft:printed_circuit_board' },
      { count: 1, item: 'botania:elementium_ingot' }
    ],
    pressure: 3.0,
    results: [
      { count: 4, id: 'kubejs:blank_press_matrix' }
    ]
  }).id('livingorrery:ch3/pressure_blank_press_matrix')

  // 5. Industrial Foregoing + Puzzle IV (The Haunted Circuit Board!)
  event.remove({ output: 'industrialforegoing:machine_frame_pity' })
  event.shaped('industrialforegoing:machine_frame_pity', [
    'LIL',
    'VFV',
    'LIL'
  ], {
    L: 'botania:livingwood_log',
    I: 'kubejs:verdant_alloy_ingot',
    V: 'actuallyadditions:iron_casing',
    F: 'kubejs:living_brass_frame'
  }).id('livingorrery:ch3/if_machine_frame_pity')

  // Bootstrap Harmonic Circuit (2x via Dissolution Chamber + Latex)
  event.custom({
    type: 'industrialforegoing:dissolution_chamber',
    input: [
      { item: 'pneumaticcraft:printed_circuit_board' },
      { item: 'enderio:double_layer_capacitor' },
      { item: 'actuallyadditions:empowered_palis_crystal' },
      { item: 'kubejs:pressurized_mana_plate' },
      { item: 'kubejs:pressurized_mana_plate' },
      { item: 'kubejs:alchemical_catalyst' }
    ],
    inputFluid: { amount: 500, fluid: 'industrialforegoing:latex' },
    output: { count: 2, id: 'kubejs:harmonic_circuit' },
    processingTime: 120
  }).id('livingorrery:ch3/dissolution_harmonic_circuit')

  // Puzzle IV — Haunted Circuit Board (4x yield!! Rewards Ender IO Slice'N'Splice + Guardian Diode!)
  event.custom({
    type: 'industrialforegoing:dissolution_chamber',
    input: [
      { item: 'pneumaticcraft:printed_circuit_board' },
      { item: 'enderio:guardian_diode' },
      { item: 'actuallyadditions:empowered_palis_crystal' },
      { item: 'kubejs:pressurized_mana_plate' },
      { item: 'kubejs:pressurized_mana_plate' },
      { item: 'enderio:double_layer_capacitor' }
    ],
    inputFluid: { amount: 500, fluid: 'industrialforegoing:pink_slime' },
    output: { count: 4, id: 'kubejs:harmonic_circuit' },
    processingTime: 100
  }).id('livingorrery:ch3/dissolution_haunted_circuit_4x')

  // 6. XNet, Super Factory Manager (preserving Tunnelled Manager conversion!) & Flux Networks!
  event.remove({ output: 'xnet:controller' })
  event.shaped('xnet:controller', [
    'PCP',
    'MVM',
    'PAP'
  ], {
    P: 'kubejs:pressurized_mana_plate',
    C: 'enderio:conductive_alloy_ingot',
    M: 'actuallyadditions:palis_crystal',
    V: 'enderio:void_chassis',
    A: 'kubejs:alchemical_catalyst'
  }).id('livingorrery:ch3/xnet_controller')

  // Target ONLY the base SFM Manager recipe ID so Tunnelled Manager <-> Manager stays intact!
  event.remove({ id: 'sfm:manager' })
  event.shaped('sfm:manager', [
    'PPP',
    'EVR',
    'PCP'
  ], {
    P: 'kubejs:pressurized_mana_plate',
    E: 'enderio:energetic_alloy_ingot',
    V: 'enderio:void_chassis',
    R: 'actuallyadditions:restonia_crystal',
    C: 'pneumaticcraft:plastic'
  }).id('livingorrery:ch3/sfm_manager')

  // Gate Flux Networks Flux Core cleanly into Chapter 3!
  event.remove({ output: 'fluxnetworks:flux_core' })
  event.shaped('4x fluxnetworks:flux_core', [
    'FPF',
    'PEP',
    'FPF'
  ], {
    F: 'fluxnetworks:flux_dust',
    P: 'kubejs:pressurized_mana_plate',
    E: 'enderio:vibrant_alloy_ingot'
  }).id('livingorrery:ch3/flux_core')
})
