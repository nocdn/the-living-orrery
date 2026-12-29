// =============================================================================
// Armory & Arsenal — Honest, Split Gear Tier Badges on Hover (KubeJS 2101 Client)
// Armor pieces display full-suit armor targets; weapons & tools display role tags!
// =============================================================================

ItemEvents.modifyTooltips(event => {
  const badge = (items, line) => {
    items.forEach(id => {
      event.add(id, [Text.of(line)])
    })
  }

  // --- TIER I: VERDANT ADVENTURER (Ch. I) ---
  badge(['botania:manasteel_helmet', 'botania:manasteel_chestplate', 'botania:manasteel_leggings', 'botania:manasteel_boots'],
    '§a★ Gear Tier I Suit §7— 15 Armor §8(Floral Mana Self-Repair)')
  badge(['botania:manasteel_sword', 'botania:manasteel_pick', 'botania:manasteel_axe'],
    '§a★ Gear Tier I Tool §7— Verdant Adventurer §8(Mana Self-Repair)')
  badge(['naturesaura:infused_iron_helmet', 'naturesaura:infused_iron_chest', 'naturesaura:infused_iron_pants', 'naturesaura:infused_iron_shoes'],
    '§a★ Gear Tier I Suit §7— 15 Armor §8(Botanist\'s Aura · Withers Attackers)')
  badge(['naturesaura:infused_iron_sword', 'naturesaura:infused_iron_pickaxe', 'naturesaura:infused_iron_axe'],
    '§a★ Gear Tier I Tool §7— Verdant Adventurer §8(Aura Repair)')
  badge(['justdirethings:ferricore_helmet', 'justdirethings:ferricore_chestplate', 'justdirethings:ferricore_leggings', 'justdirethings:ferricore_boots'],
    '§a★ Gear Tier I Suit §7— 15 Armor §8(Modular Utility Upgrades)')
  badge(['justdirethings:ferricore_sword', 'justdirethings:ferricore_pickaxe', 'justdirethings:ferricore_axe', 'justdirethings:bow_ferricore'],
    '§a★ Gear Tier I Tool §7— Verdant Adventurer §8(Modular Utility)')
  badge(['ars_nouveau:sorcerer_hood', 'ars_nouveau:sorcerer_robes', 'ars_nouveau:sorcerer_leggings', 'ars_nouveau:sorcerer_boots'],
    '§a★ Gear Tier I Mage §7— 11 Armor §8(+Mana Pool & Regen)')
  badge(['ars_nouveau:arcanist_hood', 'ars_nouveau:arcanist_robes', 'ars_nouveau:arcanist_leggings', 'ars_nouveau:arcanist_boots'],
    '§a★ Gear Tier I Mage §7— 15 Armor §8(+Mana Pool & Regen)')
  badge(['ars_nouveau:novice_spell_book'], '§a★ Spellbook Tier 1 §7— Arcane Caster')
  badge(['enderio:glider'], '§a★ Wayfaring Tier I §7— Living Brass Glider')

  // --- TIER II: ARCANE VANGUARD (Ch. II-III) ---
  badge(['botania:elementium_helmet', 'botania:elementium_chestplate', 'botania:elementium_leggings', 'botania:elementium_boots'],
    '§b★★ Gear Tier II Suit §7— 18 Armor, +1 Toughness/pc §8(Pixie Paladin)')
  badge(['botania:elementium_sword', 'botania:elementium_pickaxe', 'botania:elementium_axe', 'botania:ender_dagger'],
    '§b★★ Gear Tier II Weapon/Tool §7— Arcane Vanguard §8(Botanical Specialist)')
  badge(['justdirethings:blazegold_helmet', 'justdirethings:blazegold_chestplate', 'justdirethings:blazegold_leggings', 'justdirethings:blazegold_boots'],
    '§b★★ Gear Tier II Suit §7— 18 Armor, +1.5 Toughness/pc §8(Lava Self-Repair)')
  badge(['justdirethings:blazegold_sword', 'justdirethings:blazegold_pickaxe', 'justdirethings:blazegold_axe', 'justdirethings:bow_blazegold'],
    '§b★★ Gear Tier II Tool §7— Arcane Vanguard §8(Lava-Forged Modular)')
  badge(['naturesaura:sky_helmet', 'naturesaura:sky_chest', 'naturesaura:sky_pants', 'naturesaura:sky_shoes'],
    '§b★★ Gear Tier II Suit §7— 20 Armor, +2 Toughness/pc §8(Sky Strider)')
  badge(['naturesaura:sky_sword', 'naturesaura:sky_pickaxe', 'naturesaura:sky_axe'],
    '§b★★ Gear Tier II Tool §7— Arcane Vanguard §8(Sky Strider)')
  badge(['deeperdarker:resonarium_helmet', 'deeperdarker:resonarium_leggings', 'deeperdarker:resonarium_boots'],
    '§b★★ Gear Tier II Suit §7— 20 Armor, +2 Toughness/pc §8(Otherside Scout)')
  badge(['deeperdarker:resonarium_chestplate'],
    '§b★★ Gear Tier II Suit §7— 20 Armor §8(25% Sacrificial Ward Chestplate)')
  badge(['deeperdarker:resonarium_sword', 'deeperdarker:resonarium_pickaxe', 'deeperdarker:resonarium_axe'],
    '§b★★ Gear Tier II Tool §7— Arcane Vanguard §8(Otherside Scout)')
  badge(['pneumaticcraft:pneumatic_helmet', 'pneumaticcraft:pneumatic_chestplate', 'pneumaticcraft:pneumatic_leggings', 'pneumaticcraft:pneumatic_boots'],
    '§b★★ Gear Tier II–III Mech §7— 15 Base Armor §8(Pressure HUD, Shield & Jet Boots)')
  badge(['pneumaticcraft:minigun', 'enderio:dark_steel_sword', 'actuallyadditions:drill_light_blue',
    'ars_nouveau:enchanters_sword', 'ars_nouveau:spell_bow', 'phantasm:crystalline_sword', 'phantasm:crystalline_pickaxe',
    'occultism:iesnium_butcher_knife'],
    '§b★★ Gear Tier II Weapon/Tool §7— Specialist Arsenal')
  badge(['ars_nouveau:apprentice_spell_book'], '§b★★ Spellbook Tier 2 §7— Arcane Vanguard §8(Nether-Tier)')
  badge([
    'ars_elemental:fire_hat', 'ars_elemental:fire_robes', 'ars_elemental:fire_leggings', 'ars_elemental:fire_boots',
    'ars_elemental:aqua_hat', 'ars_elemental:aqua_robes', 'ars_elemental:aqua_leggings', 'ars_elemental:aqua_boots',
    'ars_elemental:earth_hat', 'ars_elemental:earth_robes', 'ars_elemental:earth_leggings', 'ars_elemental:earth_boots',
    'ars_elemental:air_hat', 'ars_elemental:air_robes', 'ars_elemental:air_leggings', 'ars_elemental:air_boots'
  ], '§b★★ Gear Tier II–III Mage §7— 15–20 Armor §8(School Power & Resistance)')

  // --- TIER III: TITAN-SLAYER (Ch. III-IV) ---
  badge([
    'ars_elemental:fire_helmet', 'ars_elemental:fire_chestplate', 'ars_elemental:fire_leggings_heavy', 'ars_elemental:fire_boots_heavy',
    'ars_elemental:aqua_helmet', 'ars_elemental:aqua_chestplate', 'ars_elemental:aqua_leggings_heavy', 'ars_elemental:aqua_boots_heavy',
    'ars_elemental:earth_helmet', 'ars_elemental:earth_chestplate', 'ars_elemental:earth_leggings_heavy', 'ars_elemental:earth_boots_heavy',
    'ars_elemental:air_helmet', 'ars_elemental:air_chestplate', 'ars_elemental:air_leggings_heavy', 'ars_elemental:air_boots_heavy'
  ], '§d★★★ Gear Tier III Battle-Mage §7— 25 Armor §8(Heavy Elemental Plate + Mana)')
  badge(['ars_nouveau:archmage_spell_book'], '§d★★★ Spellbook Tier 3 §7— Archmage §8(Boss-Tier)')
  badge(['botania:terrasteel_helmet', 'botania:terrasteel_chestplate', 'botania:terrasteel_leggings', 'botania:terrasteel_boots'],
    '§d★★★ Gear Tier III Suit §7— 23 Armor, +3 Toughness/pc §8(Passive Mana Regen · 40% KB)')
  badge(['botania:terra_sword', 'botania:terra_pick', 'botania:terra_axe', 'botania:star_sword', 'botania:thunder_sword'],
    '§d★★★ Gear Tier III Weapon/Tool §7— Verdant Legend §8(Botanical Power)')
  badge(['justdirethings:celestigem_helmet', 'justdirethings:celestigem_chestplate', 'justdirethings:celestigem_leggings', 'justdirethings:celestigem_boots'],
    '§d★★★ Gear Tier III Suit §7— 22 Armor while charged §8(Empty = 0! · FE Powered)')
  badge(['justdirethings:celestigem_sword', 'justdirethings:celestigem_pickaxe', 'justdirethings:celestigem_axe', 'justdirethings:celestigem_paxel', 'justdirethings:bow_celestigem'],
    '§d★★★ Gear Tier III Tool §7— Crystalline Modular §8(FE Powered)')
  badge(['oritech:exo_helmet', 'oritech:exo_chestplate', 'oritech:exo_jetpack', 'oritech:jetpack_exo_elytra', 'oritech:exo_leggings', 'oritech:exo_boots'],
    '§d★★★ Gear Tier III Suit §7— 22 Armor, +2.5 Toughness/pc §8(Cyber-Industrial · +20% Speed)')
  badge(['oritech:chainsaw', 'oritech:hand_drill'],
    '§d★★★ Gear Tier III Tool §7— Cyber-Industrial §8(FE Powered)')
  badge(['deeperdarker:warden_helmet', 'deeperdarker:warden_chestplate', 'deeperdarker:warden_leggings', 'deeperdarker:warden_boots'],
    '§d★★★ Gear Tier III Suit §7— 24 Armor, +3.5 Toughness/pc §8(Darkness Immunity & Leg Speed)')
  badge(['deeperdarker:warden_sword', 'deeperdarker:warden_pickaxe', 'deeperdarker:warden_axe', 'deeperdarker:sonorous_staff'],
    '§d★★★ Gear Tier III Weapon/Tool §7— Abyssal Echo')
  badge(['forbidden_arcanus:draco_arcanus_helmet', 'forbidden_arcanus:draco_arcanus_chestplate', 'forbidden_arcanus:draco_arcanus_leggings', 'forbidden_arcanus:draco_arcanus_boots'],
    '§d★★★ Gear Tier III Suit §7— 24 Armor, +3 Toughness/pc §8(Draconic Alchemist · +Aureal Regen)')
  badge(['naturesaura:depth_helmet', 'naturesaura:depth_chest', 'naturesaura:depth_pants', 'naturesaura:depth_shoes'],
    '§d★★★ Gear Tier III Suit §7— 23 Armor, +3 Toughness/pc §8(Depth Anchor · 100% KB Resist)')
  badge(['naturesaura:depth_sword', 'naturesaura:depth_pickaxe', 'naturesaura:depth_axe'],
    '§d★★★ Gear Tier III Tool §7— Depth Guardian')

  // --- TIER IV: ASCENDANT PINNACLE (Ch. IV-V) ---
  badge(['cataclysm:ignitium_helmet', 'cataclysm:ignitium_chestplate', 'cataclysm:ignitium_elytra_chestplate', 'cataclysm:ignitium_leggings', 'cataclysm:ignitium_boots'],
    '§6★★★★ Gear Tier IV Suit §7— 28 Armor, +4 Toughness/pc §8(Blazing Juggernaut)')
  badge(['cataclysm:cursium_helmet', 'cataclysm:cursium_chestplate', 'cataclysm:cursium_leggings', 'cataclysm:cursium_boots'],
    '§6★★★★ Gear Tier IV Suit §7— 26 Armor, +3.5 Toughness/pc §8(Cursed Phantom · Ghost Rebirth)')
  badge(['forbidden_arcanus:tyr_helmet', 'forbidden_arcanus:tyr_chestplate', 'forbidden_arcanus:tyr_leggings', 'forbidden_arcanus:tyr_boots'],
    '§6★★★★ Gear Tier IV Suit §7— 27 Armor, +4 Toughness/pc §8(Aureal Tyrant · Luxury Forge Apex)')
  badge(['justdirethings:eclipsealloy_helmet', 'justdirethings:eclipsealloy_chestplate', 'justdirethings:eclipsealloy_leggings', 'justdirethings:eclipsealloy_boots'],
    '§6★★★★ Gear Tier IV Suit §7— 25 Armor while charged §8(Empty = 0! · Creative Flight & Phase)')
  badge(['advanced_ae:quantum_helmet', 'advanced_ae:quantum_chestplate', 'advanced_ae:quantum_leggings', 'advanced_ae:quantum_boots'],
    '§6★★★★ Gear Tier IV Suit §7— 23 Armor, Max Shred Resist §8(AE2 Quantum Card Apex)')
  badge([
    'cataclysm:the_incinerator', 'cataclysm:bulwark_of_the_flame', 'cataclysm:soul_render', 'cataclysm:cursed_bow',
    'cataclysm:tidal_claws', 'cataclysm:meat_shredder', 'cataclysm:laser_gatling',
    'cataclysm:gauntlet_of_guard', 'cataclysm:gauntlet_of_bulwark', 'cataclysm:gauntlet_of_maelstrom',
    'cataclysm:infernal_forge', 'cataclysm:void_forge', 'cataclysm:astrape', 'cataclysm:ceraunus',
    'justdirethings:eclipsealloy_sword', 'justdirethings:eclipsealloy_pickaxe', 'justdirethings:eclipsealloy_axe',
    'justdirethings:eclipsealloy_paxel', 'justdirethings:bow_eclipsealloy',
    'oritech:promethium_pickaxe', 'oritech:promethium_axe',
    'botania:gaia_terra_sword', 'botania:gaia_terra_pick', 'botania:gaia_terra_axe', 'botania:king_key',
    'deeperdarker:soul_elytra',
    'industrialforegoing:infinity_drill', 'industrialforegoing:infinity_hammer', 'industrialforegoing:infinity_saw',
    'industrialforegoing:infinity_trident', 'industrialforegoing:infinity_launcher'
  ], '§6★★★★ Gear Tier IV Apex §7— Pinnacle Weapon / Relic / Tool')
})
