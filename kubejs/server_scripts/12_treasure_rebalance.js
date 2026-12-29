// =============================================================================
// Treasure Rebalance: huge ruins stay huge, but they pay in STORY, not in stacks of diamonds.
// 1) When Dungeons Arise diamonds/netherite/notch apples are thinned (they gave ~450 diamonds + 18 netherite pieces per palace)
// 2) Every ruin family pays out themed supplies for the chapter you are in
// 3) Relics drop in ~1 of 9 chests instead of 1 of 3, so finding one is a moment
// =============================================================================
LootJS.modifiers(event => {
  const EMPTY = Item.of('minecraft:air')
  const thin = (chance, max) => stack => {
    if (Math.random() >= chance) return EMPTY
    if (stack.count > max) stack.setCount(1 + Math.floor(Math.random() * max))
    return stack
  }
  const WDA = [/dungeons_arise:chests\/.*/, /dungeons_arise_seven_seas:chests\/.*/]

  WDA.forEach(rx => {
    event.addTableModifier(rx)
      .modifyLoot('minecraft:diamond', thin(0.60, 4))
      .modifyLoot('minecraft:emerald', thin(0.60, 6))
      .modifyLoot('minecraft:netherite_scrap', thin(0.20, 1))
      .modifyLoot('minecraft:netherite_ingot', thin(0.05, 1))
      .modifyLoot(ItemFilter.anyOf('minecraft:diamond_block', 'minecraft:emerald_block', 'minecraft:gold_block'), thin(0.12, 1))
      .modifyLoot(/minecraft:netherite_(helmet|chestplate|leggings|boots|sword|pickaxe|axe|shovel|hoe)/, thin(0.04, 1))
      .modifyLoot(/minecraft:diamond_(helmet|chestplate|leggings|boots|sword|pickaxe|axe|shovel|hoe)/, thin(0.35, 1))
      .replaceLoot('minecraft:enchanted_golden_apple', 'minecraft:golden_apple')
  })

  // Relics keep their own biome/dimension logic; we only thin the 33 % hard-coded roll
  event.addTableModifier(LootType.CHEST).randomChance(0.66)
    .removeLoot(ItemFilter.anyOf('@relics', '@reliquified_ars_nouveau', '@reliquified_lenders_cataclysm'))

  // Themed supplies. rolls = how many picks per chest of that family
  const themed = (regex, chance, picks) => picks.forEach(([id, share]) =>
    event.addTableModifier(regex).randomChance(chance * share).addLoot(id))

  themed(/dungeons_arise:chests\/shiraz_palace\/.*/, 0.6, [           // Desert palace = Theurgy court
    ['3x theurgy:sal_ammoniac_crystal', 0.3], ['2x theurgy:mercury_shard', 0.3], ['2x forbidden_arcanus:arcane_crystal', 0.2], ['kubejs:astronomers_breakfast', 0.1], ['kubejs:orrery_shard', 0.1]])
  themed(/dungeons_arise:chests\/(foundry|mechanical_nest|mining_complex|mining_system|scorched_mines)\/.*/, 0.6, [ // Workshops = metal + parts
    ['3x naturesaura:infused_iron', 0.25], ['kubejs:verdant_alloy_ingot', 0.2], ['2x justdirethings:ferricore_ingot', 0.15], ['2x laserio:logic_chip_raw', 0.15], ['modularrouters:blank_module', 0.15], ['kubejs:orrery_shard', 0.1]])
  themed(/dungeons_arise:chests\/(keep_kayra|infested_temple|plague_asylum|kisegi_sanctuary|abandoned_temple)\/.*/, 0.6, [ // Cursed halls = Occultism/F&A
    ['2x occultism:spirit_attuned_gem', 0.25], ['4x occultism:otherworld_ashes', 0.2], ['2x forbidden_arcanus:arcane_crystal', 0.2], ['forbidden_arcanus:soul', 0.15], ['botania:black_lotus', 0.1], ['kubejs:orrery_shard', 0.1]])
  themed(/dungeons_arise:chests\/(heavenly_challenger|heavenly_conqueror|heavenly_rider)\/.*/, 0.7, [ // Sky ships = Ars/Nature's Aura
    ['3x ars_nouveau:source_gem', 0.3], ['4x naturesaura:gold_leaf', 0.25], ['naturesaura:sky_ingot', 0.2], ['minecraft:phantom_membrane', 0.15], ['kubejs:orrery_shard', 0.1]])
  themed(/dungeons_arise:chests\/aviary\/.*/, 0.8, [                  // End aviary = Chapter IV supplies (it only generates in the End)
    ['2x ae2:fluix_crystal', 0.25], ['minecraft:shulker_shell', 0.2], ['justdirethings:celestigem', 0.2], ['forbidden_arcanus:stellarite_piece', 0.1], ['kubejs:orrery_shard', 0.25]])
  themed(/dungeons_arise_seven_seas:chests\/.*/, 0.5, [
    ['4x minecraft:prismarine_shard', 0.35], ['2x actuallyadditions:palis_crystal', 0.25], ['2x botania:mana_pearl', 0.2], ['kubejs:orrery_shard', 0.2]])
})
