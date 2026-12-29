// =============================================================================
// Wayfaring: breezy movement early, several earned creative-flight routes in Ch.III-IV
// =============================================================================
ServerEvents.recipes(event => {
  // Ch.I - Living Brass Glider (Ender IO's glider, a chapter and a half earlier, from Foundry alloy)
  event.shaped('enderio:glider_wing', ['  V', ' VL', 'VLL'], {
    V: 'kubejs:verdant_alloy_ingot', L: '#c:leathers'
  }).id('livingorrery:wayfaring/verdant_glider_wing')
  event.shaped('enderio:glider', [' F ', 'WFW'], {
    F: 'kubejs:living_brass_frame', W: 'enderio:glider_wing'
  }).id('livingorrery:wayfaring/living_brass_glider')

  // Ch.I-II - Jetpack stays early, but it is now OUR jetpack
  event.remove({ id: 'oritech:crafting/basicjetpackalt' })
  event.shaped('oritech:jetpack', ['SLS', 'SFS', 'B B'], {
    S: '#c:ingots/steel', L: '#c:leathers', F: 'kubejs:living_brass_frame', B: 'minecraft:blaze_powder'
  }).id('livingorrery:wayfaring/brass_jetpack')
})
