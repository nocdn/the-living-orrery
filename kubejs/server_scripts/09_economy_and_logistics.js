// =============================================================================
// Economy + Logistics ladder repairs (every nerf is paired with something nicer)
// =============================================================================
ServerEvents.recipes(event => {
  // --- 1. Theurgy: the last rung (rare -> precious) was 4 gold -> 1 NETHERITE / 4 amethyst -> 1 diamond. Now needs a Ch.II catalyst.
  ;[['metals', 'alchemical_niter_metals'], ['gems', 'alchemical_niter_gems'], ['minerals', 'alchemical_niter_other_minerals']].forEach(([name, base]) => {
    event.remove({ id: `theurgy:digestion/${base}_precious_from_rare` })
    event.custom({
      type: 'theurgy:digestion',
      fluid: { amount: 50, ingredient: { fluid: 'theurgy:sal_ammoniac' } },
      ingredients: [
        { count: 8, ingredient: { item: `theurgy:${base}_rare` } },
        { count: 1, ingredient: { item: 'kubejs:alchemical_catalyst' } }
      ],
      result: { type: 'theurgy:item', count: 1, id: `theurgy:${base}_precious` },
      time: 400
    }).id(`livingorrery:economy/precious_${name}`)
  })

  // --- 2. Oritech item/fluid pipes were day-one Pipez (6 planks + 3 nickel). They arrive with the Harmonic Circuit instead, in bulk.
  ;['oritech:crafting/item', 'oritech:crafting/transparentitem', 'oritech:crafting/fluidpipe', 'oritech:compat/enderio/crafting/fluidpipe']
    .forEach(id => event.remove({ id: id }))
  event.shaped('24x oritech:item_pipe', ['NNN', 'PHP', 'NNN'], {
    N: '#c:ingots/nickel', P: '#c:plastics', H: 'kubejs:harmonic_circuit'
  }).id('livingorrery:logistics/oritech_item_pipe')
  event.shaped('24x oritech:fluid_pipe', ['CCC', 'PHP', 'CCC'], {
    C: '#c:ingots/copper', P: '#c:plastics', H: 'kubejs:harmonic_circuit'
  }).id('livingorrery:logistics/oritech_fluid_pipe')
  // (energy_pipe stays early on purpose: the pack bans early universal ITEM pipes, not wires)

  // --- 3. Entangled Block: infinite-range, cross-dimension mirror for 4 pearls. Move to Ch.III as the quest already promises, make 2.
  event.remove({ id: 'entangled:block' })
  event.shaped('2x entangled:block', ['POP', 'OCO', 'POP'], {
    P: 'kubejs:pressurized_mana_plate', O: 'minecraft:ender_pearl', C: '#c:chests/wooden'
  }).id('livingorrery:logistics/entangled_block')

  // --- 4. JDT invulnerability (10 s of TOTAL immunity for 2 shields in Ch.II): Celestigem/Eclipse chestplates only
  ;['ferricore', 'blazegold'].forEach(tier => event.remove({ id: `justdirethings:${tier}_chestplate-invulnerability` }))

  // --- 5. Two Stabilizers were hiding in each Accelerator Controller; the comment (and the player) expected one.
  event.shaped('oritech:accelerator_controller', ['PSP', 'ECE', 'RHB'], {
    S: 'kubejs:astral_stabilizer', P: 'oritech:processing_unit', E: 'justdirethings:eclipsealloy_ingot',
    C: 'oritech:machine_core_5', R: 'oritech:accelerator_ring', H: 'oritech:heisenberg_compensator', B: 'kubejs:pressure_ring'
  }).keepIngredient('kubejs:pressure_ring').id('livingorrery:ch4/oritech_accelerator_controller_v2')
})
