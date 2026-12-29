// =============================================================================
// Exploration & Authored Structure Loot Enrichment (LootJS 3.7 for 1.21.1)
// Modest global discovery + distinct, thematic rewards in iconic structure treasuries!
// =============================================================================

LootJS.modifiers(event => {
  // 1. Light global discovery across regular chests (keeps every chest feeling surprising, not flooded)
  event.addTableModifier(LootType.CHEST)
    .randomChance(0.14)
    .addLoot('kubejs:orrery_shard')

  event.addTableModifier(LootType.CHEST)
    .randomChance(0.06)
    .addLoot('botania:black_lotus')

  // 2. Curated Thematic Structure Treasuries!
  // When Dungeons Arise — Sky Ship (Overworld Magical & Sky supplies!)
  event.addTableModifier('dungeons_arise:chests/heavenly_conqueror/heavenly_conqueror_treasure')
    .addLoot('2x kubejs:orrery_shard')
    .addLoot('4x ars_nouveau:source_gem')
    .addLoot('4x naturesaura:gold_leaf')
    .addLoot('botania:black_lotus')

  // When Dungeons Arise — End Aviary (Chapter IV End-Tier AE2, Celestigem & Stellarite Salvage!)
  event.addTableModifier('dungeons_arise:chests/aviary/aviary_treasure')
    .addLoot('3x kubejs:orrery_shard')
    .addLoot('4x ae2:fluix_crystal')
    .addLoot('2x justdirethings:celestigem')
    .addLoot('forbidden_arcanus:stellarite_piece')

  // When Dungeons Arise — Bandit Towers (Metalworking & Pressure salvage!)
  event.addTableModifier('dungeons_arise:chests/bandit_towers/bandit_towers_treasure')
    .addLoot('2x kubejs:orrery_shard')
    .addLoot('4x justdirethings:ferricore_ingot')
    .addLoot('4x pneumaticcraft:ingot_iron_compressed')
    .addLoot('2x kubejs:verdant_alloy_ingot')

  // When Dungeons Arise: Seven Seas — Pirate Junk (Nautical Prismarine & Logistics!)
  event.addTableModifier('dungeons_arise_seven_seas:chests/pirate_junk/pirate_junk_treasure')
    .addLoot('2x kubejs:orrery_shard')
    .addLoot('8x minecraft:prismarine_shard')
    .addLoot('4x actuallyadditions:palis_crystal')
    .addLoot('2x kubejs:astronomers_breakfast')

  // YUNG's Better Dungeons — Skeleton Dungeon (Occultism & Spirit supplies!)
  event.addTableModifier('betterdungeons:skeleton_dungeon/chests/middle')
    .addLoot('kubejs:orrery_shard')
    .addLoot('2x occultism:spirit_attuned_gem')
    .addLoot('4x occultism:otherstone')

  // YUNG's Better Desert Temples — Lab (Theurgy Alchemy & Glassware!)
  event.addTableModifier('betterdeserttemples:chests/lab')
    .addLoot('2x kubejs:orrery_shard')
    .addLoot('6x theurgy:sal_ammoniac_crystal')
    .addLoot('2x theurgy:mercury_shard')

  // YUNG's Better Strongholds — Treasure (AE2 & Forbidden & Arcanus Endgame Salvage!)
  event.addTableModifier('betterstrongholds:chests/treasure')
    .addLoot('3x kubejs:orrery_shard')
    .addLoot('6x ae2:fluix_crystal')
    .addLoot('4x forbidden_arcanus:arcane_crystal')

  // Structory — Old Manor (Cozy Hearth, Botanical & Culinary Treasures!)
  event.addTableModifier('structory:harvest/old_manor/treasure')
    .addLoot('2x kubejs:orrery_shard')
    .addLoot('2x kubejs:astronomers_breakfast')
    .addLoot('2x botania:black_lotus')
    .addLoot('4x naturesaura:gold_leaf')
})
