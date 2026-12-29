// =============================================================================
// The Living Orrery — Custom 3D Interactive Ponder Tutorials (PonderJS 2.4.0)
// Hold [W] on any custom multiblock, magic altar, tech machine, or workshop
// centerpiece to watch step-by-step animated 3D blueprints & tips!
// (Also unlocks built-in 3D Ponders for Botania Revived, F&A & Metalworks!)
// =============================================================================

Ponder.tags(event => {
  event.createTag(
    'livingorrery:multiblocks',
    'kubejs:orrery_casing',
    'The Living Orrery Multiblocks',
    'Animated 3D blueprints for our 3 custom multiblocks & their Four-Realm variants!',
    [
      'custommachinery:custom_machine_item',
      'kubejs:orrery_casing',
      'kubejs:calibration_plate',
      'kubejs:calibrated_plate',
      'kubejs:alchemical_catalyst',
      'kubejs:seed_of_new_dawn',
      'minecraft:spyglass'
    ]
  )

  event.createTag(
    'livingorrery:magic_systems',
    'kubejs:aurelia_heart',
    'Natural Magic & Alchemy',
    'Pure Daisy awakening, Nature\'s Aura rituals, Theurgy 5x incubation, Ars Source links & F&A Obelisks.',
    [
      'kubejs:aurelia_clay',
      'kubejs:aurelia_clay_block',
      'kubejs:aurelia_heart',
      'naturesaura:gold_powder',
      'naturesaura:wood_stand',
      'naturesaura:offering_table',
      'naturesaura:bottle_two_the_rebottling',
      'theurgy:sal_ammoniac_accumulator',
      'theurgy:incubator',
      'theurgy:liquefaction_cauldron',
      'theurgy:pyromantic_brazier',
      'theurgy:logistics_item_extractor',
      'theurgy:logistics_item_inserter',
      'theurgy:copper_wire',
      'theurgy:mercurial_wand',
      'ars_nouveau:imbuement_chamber',
      'ars_nouveau:enchanting_apparatus',
      'ars_nouveau:dominion_wand',
      'ars_nouveau:source_jar',
      'forbidden_arcanus:arcane_crystal_obelisk',
      'forbidden_arcanus:clibano_core',
      'forbidden_arcanus:blood_test_tube',
      'forbidden_arcanus:mundabitur_dust'
    ]
  )

  event.createTag(
    'livingorrery:tech_systems',
    'oritech:accelerator_controller',
    'Tactile Tech & Automation',
    '4-Stand Empowerer, 4-Realm XyCraft Extractors, Wither/Warden Stasis Lasers & Two-Controller Accelerators.',
    [
      'actuallyadditions:atomic_reconstructor',
      'actuallyadditions:empowerer',
      'actuallyadditions:display_stand',
      'xycraft_machines:extractor',
      'industrialforegoing:stasis_chamber',
      'industrialforegoing:fluid_laser_base',
      'industrialforegoingsouls:soul_laser_base',
      'industrialforegoingsouls:soul_surge',
      'oritech:accelerator_controller',
      'oritech:accelerator_ring',
      'oritech:accelerator_motor',
      'oritech:accelerator_sensor'
    ]
  )

  event.createTag(
    'livingorrery:progression_secrets',
    'tiab:time_in_a_bottle',
    'Storage, Time & Workshop Tips',
    'Controllerless AE2 starter grids, balanced 3-tier tick acceleration & Four-Realm secrets.',
    [
      'ae2:energy_acceptor',
      'ae2:controller',
      'tiab:time_in_a_bottle',
      'justdirethings:time_wand'
    ]
  )
})

Ponder.registry(event => {
  // Floor-only NBT files leave the world at maxY=0. Expand its bounds before setBlock.
  const st = id => id.indexOf('[') >= 0 ? id : Block.getBlock(id).defaultBlockState()
  const put = (scene, util, x, y, z, id) => scene.world.setBlock(util.grid.at(x, y, z), st(id), false)
  const putCM = (scene, util, x, y, z, machineId) => {
    scene.world.setBlock(util.grid.at(x, y, z), st('custommachinery:custom_machine_block'), true)
    scene.world.modifyBlockEntityNBT(util.select.position(x, y, z), nbt => {
      nbt.putString('machineID', machineId)
    })
  }

  // ===========================================================================
  // SCENE 1: THE LIVING ORRERY — EVOLVING STAGES I -> II -> III (7x7 Baseplate)
  // ===========================================================================
  const orreryScene = (scene, util) => {
    scene.configureBasePlate(0, 0, 7)
    scene.scaleSceneView(0.85)
    scene.encapsulateBounds(util.grid.at(0, 7, 0))
    scene.showStructure()
    scene.idle(10)

    // Stage I Floor (3x3 Gilded Orrery Frames at x=2..4, z=2..4, y=1)
    for (let x = 2; x <= 4; x++) {
      for (let z = 2; z <= 4; z++) {
        put(scene, util, x, 1, z, 'kubejs:orrery_casing')
      }
    }
    scene.idle(10)
    putCM(scene, util, 3, 2, 3, 'livingorrery:living_orrery')
    scene.idle(8)
    ;[[2, 2], [4, 2], [2, 4], [4, 4]].forEach(([x, z]) => put(scene, util, x, 2, z, 'botania:mana_pylon'))

    scene.text(75, 'Stage I (Ch. I–II): 3×3 Gilded Orrery Frames, Controller center, and 4 corner Mana Pylons.', util.vector.of(3.5, 2.5, 3.5))
      .colored(PonderPalette.GREEN)
      .attachKeyFrame()
      .placeNearTarget()
    scene.idle(85)

    // Source Jar + Dominion Wand link
    put(scene, util, 6, 1, 3, 'ars_nouveau:source_jar')
    scene.overlay.showBigLine(PonderPalette.MEDIUM, util.vector.of(6.5, 1.6, 3.5), util.vector.of(3.5, 2.5, 3.5), 70)
    scene.text(75, 'Dominion Wand: click the charged Source Jar, then this controller. Supply 500 FE and 100 Source for the Calibration Plate.', util.vector.of(5.5, 2.0, 3.5))
      .colored(PonderPalette.MEDIUM)
      .attachKeyFrame()
      .placeNearTarget()
    scene.idle(85)

    // Stage II Upgrade (4 outer cardinal Palis Crystal Blocks at distance 2 — Stage I stays untouched!)
    ;[[3, 1], [3, 5], [1, 3], [5, 3]].forEach(([x, z]) => put(scene, util, x, 2, z, 'actuallyadditions:palis_crystal_block'))
    scene.overlay.showOutline(PonderPalette.BLUE, 'stage2_palis', util.select.fromTo(1, 2, 1, 5, 2, 5), 75)
    scene.text(80, 'Stage II (Ch. III): Add 4 outer cardinal Palis Crystal Blocks! Your Stage I Pylons stay right where they are.', util.vector.of(3.5, 2.5, 1.5))
      .colored(PonderPalette.BLUE)
      .attachKeyFrame()
      .placeNearTarget()
    scene.idle(90)

    // Stage III Awakened Shrine (5x5 outer floor ring + 4 corner Natura Pylons — ZERO Stage II blocks move!)
    const ringFloor = [
      [1, 1, 'oritech:fluxite_block'], [5, 1, 'oritech:fluxite_block'], [1, 5, 'oritech:fluxite_block'], [5, 5, 'oritech:fluxite_block'],
      [3, 1, 'forbidden_arcanus:rune_block'], [3, 5, 'forbidden_arcanus:rune_block'], [1, 3, 'forbidden_arcanus:rune_block'], [5, 3, 'forbidden_arcanus:rune_block'],
      [2, 1, 'ae2:fluix_block'], [4, 1, 'ae2:fluix_block'], [2, 5, 'ae2:fluix_block'], [4, 5, 'ae2:fluix_block'],
      [1, 2, 'ae2:fluix_block'], [1, 4, 'ae2:fluix_block'], [5, 2, 'ae2:fluix_block'], [5, 4, 'ae2:fluix_block']
    ]
    ringFloor.forEach(([x, z, id]) => put(scene, util, x, 1, z, id))
    scene.idle(12)
    ;[[1, 1], [5, 1], [1, 5], [5, 5]].forEach(([x, z]) => put(scene, util, x, 2, z, 'botania:natura_pylon'))
    scene.rotateCameraY(35)

    scene.text(90, 'Stage III Awakened Shrine (Ch. V): Expand the 5×5 floor with Fluix, Dark Rune & corner Fluxite Blocks under 4 Natura Pylons — ZERO Stage II blocks move!', util.vector.of(3.5, 2.8, 3.5))
      .colored(PonderPalette.OUTPUT)
      .attachKeyFrame()
      .placeNearTarget()
    scene.idle(100)

    scene.text(90, 'Grand Finale drains 2,000 FE/t + 100 Source/t + 16 mB/t Ether Gas live for 250 ticks! Keep the jar fed. Refill a stalled line in place. Do not break the controller.', util.vector.of(3.5, 2.5, 3.5))
      .colored(PonderPalette.RED)
      .attachKeyFrame()
      .placeNearTarget()
    scene.idle(95)
  }

  // ===========================================================================
  // SCENE 2: THE ALCHEMICAL / EMBER / ECHO RESONATOR (5x5 Baseplate)
  // ===========================================================================
  const resonatorScene = (scene, util) => {
    scene.configureBasePlate(0, 0, 5)
    scene.encapsulateBounds(util.grid.at(0, 7, 0))
    scene.showStructure()
    scene.idle(10)

    // 3x3 base: Otherstone corners, Livingrock Bricks edges, Infused Stone center
    ;[[1, 1], [3, 1], [1, 3], [3, 3]].forEach(([x, z]) => put(scene, util, x, 1, z, 'occultism:otherstone'))
    ;[[2, 1], [2, 3], [1, 2], [3, 2]].forEach(([x, z]) => put(scene, util, x, 1, z, 'botania:livingrock_bricks'))
    put(scene, util, 2, 1, 2, 'naturesaura:infused_stone')
    scene.idle(12)

    putCM(scene, util, 2, 2, 2, 'livingorrery:alchemical_resonator')
    put(scene, util, 1, 2, 2, 'ars_nouveau:source_jar')
    put(scene, util, 3, 2, 2, 'ars_nouveau:source_jar')

    scene.text(75, 'Alchemical Resonator: 3×3 floor of Otherstone corners, Livingrock Brick edges & Infused Stone center — flanked by 2 Ars Source Jars!', util.vector.of(2.5, 2.5, 2.5))
      .colored(PonderPalette.GREEN)
      .attachKeyFrame()
      .placeNearTarget()
    scene.idle(85)

    scene.text(75, 'Any realm: Bulk 4× Alchemical Catalysts, 4× Source-Bound Ingots, Stellarite, and a deterministic Artisan Relic (zero village RNG!).', util.vector.of(2.5, 2.5, 2.5))
      .colored(PonderPalette.BLUE)
      .attachKeyFrame()
      .placeNearTarget()
    scene.idle(85)

    // Dimensional Bonus Callouts (Nether & Otherside!)
    scene.overlay.showOutline(PonderPalette.RED, 'res_nether', util.select.fromTo(1, 1, 1, 3, 2, 3), 75)
    scene.text(80, 'Build it in THE NETHER (Ember Resonator): Unlocks 4× Enchanted Souls, Wither Skeleton Skulls & 4× Blazegold!', util.vector.of(2.5, 2.5, 2.5))
      .colored(PonderPalette.RED)
      .attachKeyFrame()
      .placeNearTarget()
    scene.idle(90)

    scene.overlay.showOutline(PonderPalette.MEDIUM, 'res_otherside', util.select.fromTo(1, 1, 1, 3, 2, 3), 80)
    scene.text(85, 'Build it in THE OTHERSIDE (Echo Resonator): Unlocks 6× Enchanted Souls, 2× Reinforced Echo Shards (8× per Carapace!), 2× Resonarium Plates & bad-luck Warden Templates!', util.vector.of(2.5, 2.5, 2.5))
      .colored(PonderPalette.MEDIUM)
      .attachKeyFrame()
      .placeNearTarget()
    scene.idle(95)
  }

  // ===========================================================================
  // SCENE 3: THE ASTRAL / VOID OBSERVATORY + WEATHER DEPT (5x5 Baseplate)
  // ===========================================================================
  const observatoryScene = (scene, util) => {
    scene.configureBasePlate(0, 0, 5)
    scene.encapsulateBounds(util.grid.at(0, 7, 0))
    scene.showStructure()
    scene.idle(10)

    // 3x3 base: Polished Darkstone corners, Gold Brick edges, Gilded Orrery Frame center
    ;[[1, 1], [3, 1], [1, 3], [3, 3]].forEach(([x, z]) => put(scene, util, x, 1, z, 'forbidden_arcanus:polished_darkstone'))
    ;[[2, 1], [2, 3], [1, 2], [3, 2]].forEach(([x, z]) => put(scene, util, x, 1, z, 'naturesaura:gold_brick'))
    put(scene, util, 2, 1, 2, 'kubejs:orrery_casing')
    scene.idle(12)

    putCM(scene, util, 2, 2, 2, 'livingorrery:astral_observatory')
    ;[[1, 1], [3, 1], [1, 3], [3, 3]].forEach(([x, z]) => put(scene, util, x, 2, z, 'botania:mana_glass'))

    scene.text(75, 'The Astral Observatory: Polished Darkstone corners, Gold Brick edges, Gilded Orrery Frame center, and 4 corner Mana Glass aperture lenses!', util.vector.of(2.5, 2.5, 2.5))
      .colored(PonderPalette.BLUE)
      .attachKeyFrame()
      .placeNearTarget()
    scene.idle(85)

    scene.text(80, 'Open Sky Required! In the Overworld it predicts Budding Diamond/Emerald/Redstone Geodes, crystallizes 4× Time Crystals, and stamps 3× safe Quantum Imprints.', util.vector.of(2.5, 3.0, 2.5))
      .colored(PonderPalette.GREEN)
      .attachKeyFrame()
      .placeNearTarget()
    scene.idle(90)

    scene.text(80, 'Weather Department: In thunder (Cloudshaping + Lapis Block), Calibrated Plate + Lightning Rod (BOTH kept!) + 4 Amethyst → 8× Oritech Fluxite!', util.vector.of(2.5, 2.5, 2.5))
      .colored(PonderPalette.OUTPUT)
      .attachKeyFrame()
      .placeNearTarget()
    scene.idle(90)

    scene.overlay.showOutline(PonderPalette.MEDIUM, 'obs_end', util.select.fromTo(1, 1, 1, 3, 2, 3), 80)
    scene.text(85, 'Rebuild in THE END (Void Observatory — no sky check!): Unlocks 8× Time Crystals (for 1 Shard!), 2× Stellarite & 2× Dragon Scales!', util.vector.of(2.5, 2.5, 2.5))
      .colored(PonderPalette.MEDIUM)
      .attachKeyFrame()
      .placeNearTarget()
    scene.idle(95)
  }

  // Register all 3 custom multiblocks on the CM item AND their iconic companion items!
  event.create(['custommachinery:custom_machine_item'])
    .tag('livingorrery:multiblocks')
    .scene('livingorrery:cm_living_orrery', 'The Living Orrery: Stages I → II → III', 'livingorrery:base_7x7', orreryScene)
    .scene('livingorrery:cm_alchemical_resonator', 'Alchemical, Ember & Echo Resonator', 'livingorrery:base_5x5', resonatorScene)
    .scene('livingorrery:cm_astral_observatory', 'Astral & Void Observatory (+ Stormglass)', 'livingorrery:base_5x5', observatoryScene)

  event.create(['kubejs:orrery_casing', 'kubejs:calibration_plate', 'kubejs:seed_of_new_dawn'])
    .tag('livingorrery:multiblocks')
    .scene('livingorrery:orrery_blueprint', 'The Living Orrery: Stages I → II → III', 'livingorrery:base_7x7', orreryScene)

  event.create(['kubejs:alchemical_catalyst', 'theurgy:mercury_crystal'])
    .tag('livingorrery:multiblocks')
    .scene('livingorrery:resonator_blueprint', 'Alchemical, Ember & Echo Resonator', 'livingorrery:base_5x5', resonatorScene)

  event.create(['kubejs:calibrated_plate', 'minecraft:spyglass'])
    .tag('livingorrery:multiblocks')
    .scene('livingorrery:observatory_blueprint', 'Astral & Void Observatory (+ Stormglass)', 'livingorrery:base_5x5', observatoryScene)

  // ===========================================================================
  // SCENE 4: PURE DAISY -> AURELIA HEART & FOUNDRY HEATING COIL TIP
  // ===========================================================================
  event.create(['kubejs:aurelia_clay', 'kubejs:aurelia_clay_block', 'kubejs:aurelia_heart'])
    .tag('livingorrery:magic_systems')
    .scene('livingorrery:pure_daisy_aurelia', 'Awakening the Aurelia Refractory Heart', 'livingorrery:base_5x5', (scene, util) => {
      scene.configureBasePlate(0, 0, 5)
      scene.encapsulateBounds(util.grid.at(0, 7, 0))
      scene.showStructure()
      scene.idle(10)

      put(scene, util, 2, 1, 2, 'botania:pure_daisy')
      const ring = [[1, 1], [2, 1], [3, 1], [1, 2], [3, 2], [1, 3], [2, 3], [3, 3]]
      ring.forEach(([x, z]) => put(scene, util, x, 1, z, 'kubejs:aurelia_clay_block'))

      scene.text(70, 'Pack Aurelia Clay into Blocks and surround a Botania Pure Daisy — it cannot be smelted in a furnace!', util.vector.of(2.5, 1.8, 2.5))
        .colored(PonderPalette.GREEN)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(80)

      ring.forEach(([x, z]) => put(scene, util, x, 1, z, 'kubejs:aurelia_heart'))
      scene.text(75, 'After 80 ticks they awaken into Aurelia Refractory Hearts, unlocking your Productive Metalworks Foundry Controller! (Plain Clay purifies into Black Fire Bricks!)', util.vector.of(2.5, 1.8, 2.5))
        .colored(PonderPalette.OUTPUT)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(85)

      put(scene, util, 2, 1, 2, 'productivemetalworks:liquid_heating_coil')
      scene.text(70, 'Move to the Foundry. Line its interior floor with liquid coils. Hold W on the Foundry Controller for the full plan.', util.vector.of(2.5, 2.6, 2.5))
        .colored(PonderPalette.RED)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(80)
    })

  // ===========================================================================
  // SCENE 5: THEURGY — SAL AMMONIAC & THREE-VESSEL INCUBATOR
  // ===========================================================================
  event.create(['theurgy:sal_ammoniac_accumulator', 'theurgy:incubator', 'theurgy:liquefaction_cauldron', 'theurgy:pyromantic_brazier'])
    .tag('livingorrery:magic_systems')
    .scene('livingorrery:theurgy_setup', 'Theurgy: Sal Ammoniac & 5× Incubation', 'livingorrery:base_5x5', (scene, util) => {
      scene.configureBasePlate(0, 0, 5)
      scene.encapsulateBounds(util.grid.at(0, 7, 0))
      scene.showStructure()
      scene.idle(10)

      // Left side: Accumulator ON TOP OF Tank
      put(scene, util, 1, 1, 1, 'theurgy:sal_ammoniac_tank')
      put(scene, util, 1, 2, 1, 'theurgy:sal_ammoniac_accumulator')
      scene.text(75, 'Step 1: Stack the Sal Ammoniac Accumulator DIRECTLY ON TOP of the Tank! Pipe Water in (and drop Crystals to supercharge it).', util.vector.of(1.5, 2.5, 1.5))
        .colored(PonderPalette.BLUE)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(85)

      // Back right: Braziers under Calcination Oven & Distiller
      put(scene, util, 3, 1, 1, 'theurgy:pyromantic_brazier')
      put(scene, util, 3, 2, 1, 'theurgy:calcination_oven')
      put(scene, util, 3, 3, 1, 'theurgy:calcination_oven[half=upper]')
      put(scene, util, 4, 1, 1, 'theurgy:pyromantic_brazier')
      put(scene, util, 4, 2, 1, 'theurgy:distiller')
      put(scene, util, 4, 3, 1, 'theurgy:distiller[half=upper]')
      scene.text(75, 'Step 2: Heat a Calcination Oven (Mana Powder → 2× Mineral Salt) and Distiller (2 Sourceberries → 2 Mercury Shards) over Pyromantic Braziers!', util.vector.of(3.8, 2.5, 1.5))
        .colored(PonderPalette.GREEN)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(85)

      put(scene, util, 0, 1, 3, 'theurgy:pyromantic_brazier')
      put(scene, util, 0, 2, 3, 'theurgy:liquefaction_cauldron')
      scene.text(105, 'Liquefy one Raw Iesnium with 50 mB Sal Ammoniac for five Sulfurs. You still need five Salt and five Mercury Shards.', util.vector.of(0.5, 2.5, 3.5))
        .colored(PonderPalette.MEDIUM).attachKeyFrame().placeNearTarget()
      scene.idle(115)
      // Front center: Incubator over Brazier with ALL 3 VESSELS attached horizontally!
      put(scene, util, 2, 1, 3, 'theurgy:pyromantic_brazier')
      put(scene, util, 2, 2, 3, 'theurgy:incubator[north=true,east=true,west=true]')
      put(scene, util, 2, 3, 3, 'theurgy:incubator[half=upper]')
      put(scene, util, 1, 2, 3, 'theurgy:incubator_mercury_vessel')
      put(scene, util, 3, 2, 3, 'theurgy:incubator_salt_vessel')
      put(scene, util, 2, 2, 2, 'theurgy:incubator_sulfur_vessel')
      scene.overlay.showOutline(PonderPalette.OUTPUT, 'theurgy_inc', util.select.fromTo(1, 2, 2, 3, 2, 3), 85)
      scene.text(90, 'Step 3: Attach ALL THREE Vessels horizontally to the Incubator (1 Sulfur + 1 Mineral Salt + 1 Mercury Shard per ingot) → 5× Iesnium Ingots from 1 Raw Iesnium!', util.vector.of(2.5, 2.6, 3.5))
        .colored(PonderPalette.OUTPUT)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(95)
    })

  // ===========================================================================
  // SCENE 6: THEURGY MERCURIAL WIRELESS LOGISTICS
  // ===========================================================================
  event.create(['theurgy:logistics_item_extractor', 'theurgy:logistics_item_inserter', 'theurgy:copper_wire', 'theurgy:mercurial_wand'])
    .tag('livingorrery:magic_systems')
    .scene('livingorrery:theurgy_logistics', 'Hidden Gem: Mercurial Wireless Logistics', 'livingorrery:base_5x5', (scene, util) => {
      scene.configureBasePlate(0, 0, 5)
      scene.encapsulateBounds(util.grid.at(0, 7, 0))
      scene.showStructure()
      scene.idle(10)

      put(scene, util, 1, 1, 2, 'minecraft:chest')
      put(scene, util, 3, 1, 2, 'minecraft:chest')
      put(scene, util, 1, 2, 2, 'theurgy:logistics_item_extractor')
      put(scene, util, 3, 2, 2, 'theurgy:logistics_item_inserter')

      scene.overlay.showBigLine(PonderPalette.OUTPUT, util.vector.of(1.5, 2.3, 2.5), util.vector.of(3.5, 2.3, 2.5), 80)
      scene.text(80, 'Each endpoint costs one Copper Ingot and one Mercury Shard. Place Extractors & Inserters on machines/chests and link them directly with Mercurial Copper Wire.', util.vector.of(2.5, 2.5, 2.5))
        .colored(PonderPalette.OUTPUT)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(90)

      scene.text(75, 'Hold Crouch + Scroll with a Mercurial Wand to choose modes for faces and frequencies — works cleanly on Theurgy Vats, Foundries, and chests!', util.vector.of(2.5, 2.0, 2.5))
        .colored(PonderPalette.BLUE)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(80)
    })

  // ===========================================================================
  // SCENE 7: NATURE'S AURA — TREE OF RITUAL, OFFERING TABLE & BOTTLING AIR
  // ===========================================================================
  event.create(['naturesaura:gold_powder', 'naturesaura:wood_stand', 'naturesaura:offering_table', 'naturesaura:bottle_two_the_rebottling'])
    .tag('livingorrery:magic_systems')
    .scene('livingorrery:natures_aura_rituals', 'Two Gardens and a Bottle', 'livingorrery:base_9x9', (scene, util) => {
      scene.configureBasePlate(0, 0, 9)
      scene.scaleSceneView(0.73)
      scene.encapsulateBounds(util.grid.at(0, 7, 0))
      scene.showStructure()
      scene.idle(12)
      const draw = (rows, blocks) => rows.forEach((row,z) => {
        for(let x=0; x<9; x++) put(scene, util, x, 1, z, blocks[row.charAt(x)] || 'minecraft:air')
      })
      put(scene, util, 4, 0, 4, 'minecraft:dirt')
      draw(['    W    ',' W     W ','   GGG   ','  GG GG  ','W G 0 G W','  GG GG  ','   GGG   ',' W     W ','    W    '],
        {W:'naturesaura:wood_stand',G:'naturesaura:gold_powder','0':'minecraft:oak_sapling'})
      scene.text(125, 'Tree Ritual: 8 stands and 16 Gold Powder on a 9×9 patch. Put the recipe on the stands, then grow the right sapling.', util.vector.of(4.5, 1.4, 4.5))
        .colored(PonderPalette.GREEN).attachKeyFrame().placeNearTarget()
      scene.idle(135)
      const flowers = ['  RRRRR  ',' R     R ','R  RRR  R','R R   R R','R R 0 R R','R R   R R','R  RRR  R',' R     R ','  RRRRR  ']
      flowers.forEach((row,z) => {for(let x=0;x<9;x++) if(row.charAt(x)==='R') put(scene,util,x,0,z,'minecraft:grass_block')})
      draw(flowers,{R:'minecraft:poppy','0':'naturesaura:offering_table'})
      scene.text(125, 'A separate bed: 36 small flowers. Stack Infused Iron on the table and toss ONE Spirit of Calling beside it. Leave the sky clear for deliveries.', util.vector.of(4.5, 1.4, 4.5))
        .colored(PonderPalette.OUTPUT).attachKeyFrame().placeNearTarget()
      scene.idle(135)
      scene.text(110, 'Use Bottle and Cork in open air. Bring Sunlight from home, Ghosts from the Nether and Darkness from the End.', util.vector.of(4.5, 2, 4.5))
        .colored(PonderPalette.MEDIUM).attachKeyFrame().placeNearTarget()
      scene.idle(120)
    })

  // SCENE 8: ARS NOUVEAU — IMBUEMENT, APPARATUS & DOMINION WAND
  // ===========================================================================
  event.create(['ars_nouveau:imbuement_chamber', 'ars_nouveau:enchanting_apparatus', 'ars_nouveau:dominion_wand', 'ars_nouveau:source_jar'])
    .tag('livingorrery:magic_systems')
    .scene('livingorrery:ars_setup', 'Ars Imbuement, Enchanting Apparatus & Source Links', 'livingorrery:base_5x5', (scene, util) => {
      scene.configureBasePlate(0, 0, 5)
      scene.encapsulateBounds(util.grid.at(0, 7, 0))
      scene.showStructure()
      scene.idle(10)

      // Imbuement Chamber + Pedestals
      put(scene, util, 1, 1, 2, 'ars_nouveau:imbuement_chamber')
      put(scene, util, 1, 1, 1, 'ars_nouveau:arcane_pedestal')
      put(scene, util, 1, 1, 3, 'ars_nouveau:arcane_pedestal')
      put(scene, util, 0, 1, 2, 'ars_nouveau:arcane_pedestal')
      put(scene, util, 2, 1, 0, 'ars_nouveau:source_jar')

      scene.text(75, 'Pedestals within one block: Source Gem, Gold Leaf, Verdant Alloy. Imbue Manasteel with 1,500 Source for two Source-Bound Ingots.', util.vector.of(1.5, 1.8, 2.5))
        .colored(PonderPalette.MEDIUM)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(85)

      // Enchanting Apparatus ON TOP OF Arcane Core + Pedestals
      put(scene, util, 3, 1, 2, 'ars_nouveau:arcane_core')
      put(scene, util, 3, 2, 2, 'ars_nouveau:enchanting_apparatus')
      put(scene, util, 3, 1, 1, 'ars_nouveau:arcane_pedestal')
      put(scene, util, 3, 1, 3, 'ars_nouveau:arcane_pedestal')
      put(scene, util, 4, 1, 2, 'ars_nouveau:arcane_pedestal')
      put(scene, util, 2, 1, 2, 'ars_nouveau:arcane_pedestal')

      scene.overlay.showOutline(PonderPalette.BLUE, 'ars_app', util.select.fromTo(3, 1, 2, 3, 2, 2), 80)
      scene.text(80, 'Enchanting Apparatus MUST sit directly on top of an Arcane Core! Use four pedestals for the Catalyst. Clear nearby spare stands first.', util.vector.of(3.5, 2.6, 2.5))
        .colored(PonderPalette.BLUE)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(90)

      putCM(scene, util, 3, 2, 2, 'livingorrery:living_orrery')
      scene.overlay.showBigLine(PonderPalette.OUTPUT, util.vector.of(2.5, 1.5, 0.5), util.vector.of(3.5, 2.5, 2.5), 70)
      scene.text(75, 'Separate example: to feed an Orrery, Resonator or Observatory, right-click a Jar then the controller with a Dominion Wand.', util.vector.of(2.5, 2.2, 1.5))
        .colored(PonderPalette.OUTPUT)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(80)
    })

  // ===========================================================================
  // SCENE 9: ACTUALLY ADDITIONS — RECONSTRUCTOR & 4-STAND EMPOWERER (7x7)
  // ===========================================================================
  event.create(['actuallyadditions:atomic_reconstructor', 'actuallyadditions:empowerer', 'actuallyadditions:display_stand'])
    .tag('livingorrery:tech_systems')
    .scene('livingorrery:aa_empowerer', 'Atomic Reconstructor & 4-Stand Empowerer', 'livingorrery:base_7x7', (scene, util) => {
      scene.configureBasePlate(0, 0, 7)
      scene.scaleSceneView(0.85)
      scene.encapsulateBounds(util.grid.at(0, 7, 0))
      scene.showStructure()
      scene.idle(10)

      // Empowerer center (3,1,3) + 4 Display Stands at EXACT 3-block offset (2 air blocks between!)
      put(scene, util, 3, 1, 3, 'actuallyadditions:empowerer')
      ;[[3, 0], [3, 6], [0, 3], [6, 3]].forEach(([x, z]) => put(scene, util, x, 1, z, 'actuallyadditions:display_stand'))

      scene.overlay.showBigLine(PonderPalette.BLUE, util.vector.of(3.5, 1.5, 0.5), util.vector.of(3.5, 1.5, 3.5), 85)
      scene.overlay.showBigLine(PonderPalette.BLUE, util.vector.of(3.5, 1.5, 6.5), util.vector.of(3.5, 1.5, 3.5), 85)
      scene.overlay.showBigLine(PonderPalette.BLUE, util.vector.of(0.5, 1.5, 3.5), util.vector.of(3.5, 1.5, 3.5), 85)
      scene.overlay.showBigLine(PonderPalette.BLUE, util.vector.of(6.5, 1.5, 3.5), util.vector.of(3.5, 1.5, 3.5), 85)

      scene.text(85, 'The #1 Empowerer Gotcha: Each Display Stand sits EXACTLY 3 blocks away from the Empowerer (leaving 2 empty air blocks between them) — and ALL 4 Stands need FE power!', util.vector.of(3.5, 2.0, 3.5))
        .colored(PonderPalette.BLUE)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(95)

      put(scene, util, 1, 1, 1, 'actuallyadditions:atomic_reconstructor')
      scene.text(75, 'Atomic Reconstructor: Supply FE, toggle Pulse mode with a Redstone Torch, and zap a Source Gem. Split the twinned result in any crafting grid.', util.vector.of(1.5, 1.8, 1.5))
        .colored(PonderPalette.OUTPUT)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(80)
    })

  // ===========================================================================
  // SCENE 10: FORBIDDEN & ARCANUS — ARCANE CRYSTAL OBELISK & 4 FORGE TANKS
  // ===========================================================================
  event.create(['forbidden_arcanus:arcane_crystal_obelisk', 'forbidden_arcanus:blood_test_tube', 'forbidden_arcanus:mundabitur_dust'])
    .tag('livingorrery:magic_systems')
    .scene('livingorrery:fa_obelisk_essences', 'Arcane Crystal Obelisk & Hephaestus Essences', 'livingorrery:base_5x5', (scene, util) => {
      scene.configureBasePlate(0, 0, 5)
      scene.encapsulateBounds(util.grid.at(0, 7, 0))
      scene.showStructure()
      scene.idle(10)

      put(scene, util, 2, 1, 2, 'forbidden_arcanus:arcane_polished_darkstone')
      put(scene, util, 2, 2, 2, 'forbidden_arcanus:arcane_crystal_block')
      put(scene, util, 2, 3, 2, 'forbidden_arcanus:arcane_crystal_block')

      scene.text(75, 'Passive Aureal: Stack 1 Arcane Polished Darkstone + 2 Arcane Crystal Blocks, then Right-Click with Mundabitur Dust to form an Arcane Crystal Obelisk!', util.vector.of(2.5, 2.8, 2.5))
        .colored(PonderPalette.BLUE)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(85)

      scene.text(90, '4 Forge Tank Shortcuts: Hold Blood Test Tube in your OFFHAND while slaying mobs; craft Enchanted Souls (10 Souls each!) via Ender IO, Botania, Ember or Echo Resonator; drop XPetrified Orbs for XP!', util.vector.of(2.5, 2.0, 2.5))
        .colored(PonderPalette.RED)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(95)

      scene.text(70, 'Hold W on the Forge for its native scenes, or on a Clibano Core for our furnace plan.', util.vector.of(2.5, 1.5, 2.5))
        .colored(PonderPalette.GREEN)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(75)
    })

  // ===========================================================================
  event.create(['forbidden_arcanus:clibano_core', 'forbidden_arcanus:obsidiansteel_ingot'])
    .tag('livingorrery:magic_systems')
    .scene('livingorrery:clibano', 'The Little Furnace with a Big Invoice', 'livingorrery:base_5x5', (scene, util) => {
      scene.configureBasePlate(0, 0, 5)
      scene.encapsulateBounds(util.grid.at(0, 7, 0))
      scene.showStructure()
      scene.idle(12)
      const floor = y => {
        for(let x=1; x<=3; x++) for(let z=1; z<=3; z++) {
          if (x===2 && y===2 && z===2) continue
          let block = x!==2 && z!==2 && y!==2 ? 'polished_darkstone' :
            (x===2 && y===2 && z===1 ? 'clibano_core' : 'polished_darkstone_bricks')
          put(scene, util, x, y, z, 'forbidden_arcanus:'+block)
        }
      }
      floor(1)
      scene.text(90, 'Base: Polished Darkstone on the four corners. Fill the cross with Polished Darkstone Bricks.', util.vector.of(2.5, 1.4, 2.5)).colored(PonderPalette.GREEN).attachKeyFrame().placeNearTarget()
      scene.idle(100)
      floor(2)
      scene.text(100, 'Middle: one Core facing out and seven bricks. Keep the very center empty. The furnace needs room to think.', util.vector.of(2.5, 2.5, 1.5)).colored(PonderPalette.BLUE).attachKeyFrame().placeNearTarget()
      scene.idle(110)
      floor(3)
      scene.text(110, 'Copy the base for the roof. Right-click the outside face of the Core with Mundabitur Dust. Total: 8 stone, 17 bricks, 1 Core.', util.vector.of(2.5, 2.5, 1.5)).colored(PonderPalette.OUTPUT).attachKeyFrame().placeNearTarget()
      scene.idle(120)
      scene.text(110, 'Install the Artisan Relic. Use Raw Iron and Obsidian on ordinary fire for Obsidiansteel. Four ingots surround a Nether Star.', util.vector.of(2.5, 2.5, 1.5)).colored(PonderPalette.MEDIUM).attachKeyFrame().placeNearTarget()
      scene.idle(120)
    })

  // SCENE 11: XYCRAFT ADJACENCY EXTRACTORS (ALL 4 REALMS!)
  // ===========================================================================
  event.create(['xycraft_machines:extractor'])
    .tag('livingorrery:tech_systems')
    .scene('livingorrery:xycraft_extractors', 'XyCraft Adjacency Extractors (4 Realms!)', 'livingorrery:base_5x5', (scene, util) => {
      scene.configureBasePlate(0, 0, 5)
      scene.encapsulateBounds(util.grid.at(0, 7, 0))
      scene.showStructure()
      scene.idle(10)

      // Target block center (2,1,2), Extractor above (2,2,2), 2 adjacent catalysts on sides!
      put(scene, util, 2, 1, 2, 'minecraft:magma_block')
      put(scene, util, 1, 1, 2, 'minecraft:lava')
      put(scene, util, 3, 1, 2, 'minecraft:soul_soil')
      put(scene, util, 2, 2, 2, 'xycraft_machines:extractor[direction=down]')

      scene.overlay.showOutline(PonderPalette.RED, 'xy_target', util.select.position(2, 1, 2), 75)
      scene.text(80, 'Face DOWN at Magma. Lava and Soul Soil touch the sides of the Magma. Leave the back clear for output. Contain the lava!', util.vector.of(2.5, 2.5, 2.5))
        .colored(PonderPalette.RED)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(90)

      // Swap to Otherside Soul Dust Extractor!
      put(scene, util, 2, 1, 2, 'deeperdarker:sculk_stone')
      put(scene, util, 1, 1, 2, 'minecraft:sculk')
      put(scene, util, 3, 1, 2, 'deeperdarker:gloomslate')
      scene.text(85, 'Our seven outputs: Clay Balls, Oak Leaves, Otherworld Ashes, Blaze Powder, Ender Pearls, Soul Dust and Echo Shards. Bring samples home!', util.vector.of(2.5, 2.5, 2.5))
        .colored(PonderPalette.BLUE)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(90)
    })

  // ===========================================================================
  // SCENE 12: INDUSTRIAL FOREGOING — WITHER ETHER & WARDEN SOUL STASIS
  // ===========================================================================
  event.create(['industrialforegoing:stasis_chamber', 'industrialforegoing:fluid_laser_base', 'industrialforegoingsouls:soul_laser_base', 'industrialforegoingsouls:soul_surge'])
    .tag('livingorrery:tech_systems')
    .scene('livingorrery:if_stasis_lasers', 'Wither Ether Gas & Warden Soul Stasis', 'livingorrery:base_5x5', (scene, util) => {
      scene.configureBasePlate(0, 0, 5)
      scene.encapsulateBounds(util.grid.at(0, 7, 0))
      scene.showStructure()
      scene.idle(10)

      put(scene, util, 2, 1, 2, 'industrialforegoing:stasis_chamber')
      const laser = (y, id) => {
        put(scene, util, 2, y, 2, id)
        put(scene, util, 0, y, 2, 'industrialforegoing:laser_drill[facing=west]')
        put(scene, util, 4, y, 2, 'industrialforegoing:laser_drill[facing=east]')
      }
      scene.scaleSceneView(0.78)
      laser(6,'industrialforegoing:fluid_laser_base')
      scene.overlay.showOutline(PonderPalette.RED, 'stasis_zone', util.select.fromTo(2, 2, 2, 2, 5, 2), 115)
      scene.text(115, 'Wither feet on powered Stasis. Leave FOUR air blocks, then Fluid Laser Base at +5 with a Purple Lens. Plan containment before summoning!', util.vector.of(2.5, 4, 2.5)).colored(PonderPalette.MEDIUM).attachKeyFrame().placeNearTarget()
      scene.idle(125)
      scene.text(100, 'Power both drills. Their beams point inward across one gap. Bank 400 successful pulls for 4,000 mB of Ether.', util.vector.of(0.5, 6.5, 2.5)).colored(PonderPalette.GREEN).attachKeyFrame().placeNearTarget()
      scene.idle(110)
      ;[0,2,4].forEach(x => put(scene,util,x,6,2,'minecraft:air'))
      laser(5,'industrialforegoingsouls:soul_laser_base')
      scene.text(120, 'Separate Warden rig: THREE air blocks, Soul Laser Base at +4, Blue Lens. Lower the drills too. The live Warden keeps its Heart.', util.vector.of(2.5, 5.5, 2.5)).colored(PonderPalette.BLUE).attachKeyFrame().placeNearTarget()
      scene.idle(130)
    })

  // SCENE 13: server-tested track, positions shifted one cell into the plate
  event.create(['oritech:accelerator_controller', 'oritech:accelerator_ring', 'oritech:accelerator_motor', 'oritech:accelerator_sensor'])
    .tag('livingorrery:tech_systems')
    .scene('livingorrery:oritech_accelerator', 'Two Pilots, One Orbit', 'livingorrery:base_19x19', (scene, util) => {
      scene.configureBasePlate(0, 0, 19)
      scene.scaleSceneView(0.38)
      scene.encapsulateBounds(util.grid.at(0, 7, 0))
      scene.showStructure()
      scene.idle(12)
      const directions = ['east','south','west','north']
      const track = corners => {
        for(let side=0;side<4;side++) for(let i=1;i<16;i+=2) {
          if ((i===1 || i===15)!==corners) continue
          let x = [i,16,16-i,0][side], z = [0,i,16,16-i][side]
          let part = i===11 ? 'motor' : (side===2 && i===5 ? 'sensor' : 'ring')
          let face = directions[(side+(i===1 ? 2 : 0))%4]
          let bend = i===1 ? 2 : i===15 ? 1 : 0
          put(scene,util,x+1,1,z+1,'oritech:accelerator_'+part+'[facing='+face+(part==='ring' ? ',bent='+bend : '')+']')
        }
      }
      track(false)
      scene.text(130, 'Mark a 17×17 square. Leave all four corners empty. Space gates every other block. Budget 27 Guide Rings, 4 powered Motors and a Sensor.', util.vector.of(9.5, 1.5, 1.5)).colored(PonderPalette.GREEN).attachKeyFrame().placeNearTarget()
      scene.idle(140)
      track(true)
      scene.overlay.showOutline(PonderPalette.BLUE,'bend',util.select.fromTo(15,1,1,17,1,3),135)
      scene.text(135, 'At each corner two Rings face out along their sides. Turn them inward diagonally with empty-hand clicks. Keep redstone away from the bends.', util.vector.of(16.5,1.5,1.5)).colored(PonderPalette.BLUE).attachKeyFrame().placeNearTarget()
      scene.idle(145)
      put(scene,util,8,1,2,'oritech:accelerator_controller[facing=south]')
      put(scene,util,10,1,0,'oritech:accelerator_controller[facing=north]')
      scene.overlay.showOutline(PonderPalette.MEDIUM,'controls',util.select.fromTo(8,1,0,10,1,2),125)
      scene.text(125, 'Put Controllers beside two neighboring straight Rings, one inside and one outside, facing away from the track. Start only the inside one.', util.vector.of(9.5,1.5,1.5)).colored(PonderPalette.MEDIUM).attachKeyFrame().placeNearTarget()
      scene.idle(135)
      scene.text(125, 'Read the Sensor with a comparator. Start Redstone, inject Cobble at signal 5+ for two Coils. Try a Mana Plate then Fluix at 8+ for four Rings.', util.vector.of(12.5,1.5,17.5)).colored(PonderPalette.GREEN).attachKeyFrame().placeNearTarget()
      scene.idle(135)
      scene.text(130, 'Start a Singularity. At signal 10, feed one Quantum Imprint to the outside Controller. Check BOTH outputs. Keep the Crest at home.', util.vector.of(10.5,1.5,0.5)).colored(PonderPalette.OUTPUT).attachKeyFrame().placeNearTarget()
      scene.idle(140)
    })

  // SCENE 14: AE2 8-CHANNEL STARTER NETWORK
  // ===========================================================================
  event.create(['ae2:energy_acceptor', 'ae2:controller'])
    .tag('livingorrery:progression_secrets')
    .scene('livingorrery:ae2_starter', 'AE2: 8-Channel Ad-Hoc Grid → ME Controller', 'livingorrery:base_5x5', (scene, util) => {
      scene.configureBasePlate(0, 0, 5)
      scene.encapsulateBounds(util.grid.at(0, 7, 0))
      scene.showStructure()
      scene.idle(10)

      put(scene, util, 1, 1, 2, 'ae2:energy_acceptor')
      put(scene, util, 2, 1, 2, 'ae2:energy_cell')
      put(scene, util, 3, 1, 2, 'ae2:drive')
      scene.overlay.showBigLine(PonderPalette.BLUE, util.vector.of(1.5, 1.5, 2.5), util.vector.of(3.5, 1.5, 2.5), 85)

      scene.text(80, 'No Controller Needed Yet! Link an Energy Acceptor + Energy Cell + ME Drive + Terminal with Fluix Smart Cable for up to 8 channels. Press one batch of four Blank Matrices. Engrave one of each press.', util.vector.of(2.5, 2.0, 2.5))
        .colored(PonderPalette.BLUE)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(90)

      put(scene, util, 2, 1, 2, 'ae2:controller')
      put(scene, util, 2, 2, 2, 'ae2:pattern_provider')
      scene.text(80, 'Graduate to Chapter IV: Slot an ME Controller (32 channels per face!) and Pattern Providers for full auto-crafting, ExtendedAE, AdvancedAE & Replication!', util.vector.of(2.5, 2.6, 2.5))
        .colored(PonderPalette.GREEN)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(85)
    })

  // ===========================================================================
  // SCENE 15: BALANCED 3-TIER TICK ACCELERATION
  // ===========================================================================
  event.create(['tiab:time_in_a_bottle', 'justdirethings:time_wand'])
    .tag('livingorrery:progression_secrets')
    .scene('livingorrery:tick_accel_ladder', 'Balanced 3-Tier Tick Acceleration Ladder', 'livingorrery:base_5x5', (scene, util) => {
      scene.configureBasePlate(0, 0, 5)
      scene.encapsulateBounds(util.grid.at(0, 7, 0))
      scene.showStructure()
      scene.idle(10)

      put(scene, util, 1, 1, 2, 'botania:pure_daisy')
      put(scene, util, 2, 1, 2, 'industrialforegoingsouls:soul_surge')
      putCM(scene, util, 3, 1, 2, 'livingorrery:living_orrery')

      scene.text(80, 'Tier 1 (Ch. II) — Time in a Bottle: Spends real banked play time (up to 16× display, 10h cap). Works on almost any workshop block!', util.vector.of(1.5, 1.8, 2.5))
        .colored(PonderPalette.OUTPUT)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(90)

      scene.text(85, 'Tier 2 (Ch. IV) — Time Wand (up to 32 extra ticks, FE + Time Fluid) & Tier 3 — Warden Soul Surge (+4 passive ticks): Blocked on "matter-from-nothing" machines (HNN, Mineshaft, Replicator, Deep Drill).', util.vector.of(2.5, 1.8, 2.5))
        .colored(PonderPalette.BLUE)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(95)

      scene.overlay.showOutline(PonderPalette.RED, 'tiab_deny', util.select.position(3, 1, 2), 75)
      scene.text(75, 'Protected from these three: Living Orrery, Resonator, Observatory, Hephaestus Forge, Particle Accelerator & Reactor controllers stay progression-pure!', util.vector.of(3.5, 1.8, 2.5))
        .colored(PonderPalette.RED)
        .attachKeyFrame()
        .placeNearTarget()
      scene.idle(80)
    })
})
