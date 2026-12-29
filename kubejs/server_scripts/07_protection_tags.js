// =============================================================================
// Progression Integrity & Replication Protection Tags (KubeJS 2101)
// Prevents Replication from scanning, disintegrating, or auto-calculating
// progression rings, boss trophies, seals, and creative rewards!
// =============================================================================

ServerEvents.tags('item', event => {
  const protectedItems = [
    // Living Orrery Progression Milestones & Trophies
    'kubejs:aurelia_heart',
    'kubejs:verdant_ring',
    'kubejs:arcane_ring',
    'kubejs:pressure_ring',
    'kubejs:quantum_ring',
    'kubejs:celestial_ring',
    'kubejs:astral_stabilizer',
    'kubejs:titans_seal',
    'kubejs:cataclysmic_crest',
    'kubejs:quantum_imprint',
    'kubejs:astral_heart',
    'kubejs:celestial_keystone',
    'kubejs:seed_of_new_dawn',
    'kubejs:orrery_shard',
    'kubejs:scientific_pebble',
    'kubejs:rune_of_alchemy',
    'kubejs:rune_of_convergence',
    'tiab:time_in_a_bottle',
    // Boss Drops & Unique Relics
    'ars_nouveau:wilden_tribute',
    'botania:life_essence',
    'botania:gaia_ingot',
    'botania:dice',
    'cataclysm:ignitium_ingot',
    'cataclysm:witherite_ingot',
    'cataclysm:cursium_ingot',
    'cataclysm:monstrous_horn',
    'cataclysm:void_core',
    'cataclysm:essence_of_the_storm',
    'minecraft:enchanted_golden_apple',
    'forbidden_arcanus:eternal_stella',
    'forbidden_arcanus:dark_nether_star',
    'forbidden_arcanus:artisan_relic',
    // Creative Rewards
    'botania:creative_pool',
    'botania:corporea_spark_creative',
    'ars_nouveau:creative_source_jar',
    'ae2:creative_energy_cell',
    'ae2:creative_storage_cell',
    'replication:creative_matter_tank'
  ]

  protectedItems.forEach(id => {
    event.add('replication:cant_be_scanned', id)
    event.add('replication:cant_be_disintegrated', id)
    event.add('replication:skip_calculation', id)
  })

  // Hearty Feasts tag for Farmer's Delight Cooking Pot Essence of Hearth & Bloom (Three-World Kitchen!)
  ;[
    'kubejs:astronomers_breakfast',
    'farmersdelight:roast_chicken',
    'farmersdelight:shepherds_pie',
    'farmersdelight:honey_glazed_ham',
    'farmersdelight:stuffed_pumpkin',
    'farmersdelight:steak_and_potatoes',
    'farmersdelight:pasta_with_meatballs',
    'farmersdelight:ratatouille',
    'mynethersdelight:crimson_stroganoff',
    'mynethersdelight:fried_hoglin_chop',
    'mynethersdelight:breakfast_sampler',
    'mynethersdelight:nether_burger',
    'ends_delight:dragon_meat_stew',
    'ends_delight:ender_noodle',
    'ends_delight:enderman_gristle_stew',
    'ends_delight:grilled_shulker'
  ].forEach(id => event.add('livingorrery:hearty_feasts', id))
})

// Protect boss trophies from passive Ars Drygmy farming!
ServerEvents.tags('entity_type', event => {
  ;[
    'ars_nouveau:wilden_boss',
    'botania:doppleganger',
    'cataclysm:ignis',
    'cataclysm:the_harbinger',
    'cataclysm:ender_guardian',
    'cataclysm:ancient_remnant',
    'cataclysm:the_leviathan',
    'cataclysm:netherite_monstrosity',
    'cataclysm:maledictus'
  ].forEach(id => event.add('ars_nouveau:drygmy_blacklist', id))
})

// Protect sensitive Custom Machinery & Hephaestus Forge multiblocks from unsafe tick acceleration!
ServerEvents.tags('block', event => {
  ;[
    'custommachinery:custom_machine_block',
    'forbidden_arcanus:hephaestus_forge_tier_1',
    'forbidden_arcanus:hephaestus_forge_tier_2',
    'forbidden_arcanus:hephaestus_forge_tier_3',
    'forbidden_arcanus:hephaestus_forge_tier_4',
    'forbidden_arcanus:hephaestus_forge_tier_5'
  ].forEach(id => {
    event.add('justdirethings:tick_speed_deny', id)
    event.add('industrialforegoingsouls:cant_accelerate', id)
    event.add('c:tick_acceleration_disallowed', id)
    event.add('tiab:un_acceleratable', id)
  })
})
