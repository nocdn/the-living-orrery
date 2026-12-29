// =============================================================================
// The Living Orrery — Custom Progression Items & Blocks (KubeJS 2101 Startup)
// =============================================================================

StartupEvents.registry('item', event => {
  // Chapter 1: Verdant Foundations
  event.create('aurelia_clay')
    .displayName('Aurelia Clay')
    .tooltip('§eSun-kissed clay laced with Gold Powder & Mystical Petals.')
    .tooltip('§7Pack into a Block and purify beside Botania\'s Pure Daisy to forge an Aurelia Refractory Heart!')

  event.create('verdant_alloy_ingot')
    .displayName('Verdant Alloy Ingot')
    .tooltip('§aCast in a Productive Metalworks Foundry by uniting Molten Gold & Infused Iron (or Copper & Manasteel).')

  event.create('living_brass_frame')
    .displayName('Living Brass Frame')
    .tooltip('§6A resonant structural frame of Livingwood cast in molten metal.')

  event.create('verdant_feast_essence')
    .displayName('Essence of Hearth & Bloom')
    .tooltip('§eSimmered in a Farmer\'s Delight Cooking Pot from a hearty meal, Gold Leaf & Mana Powder.')

  event.create('astronomers_breakfast')
    .displayName("§6The Astronomer's Breakfast")
    .rarity('uncommon')
    .tooltip('§eA warm, berry-glazed feast simmered in a Farmer\'s Delight Cooking Pot.')
    .tooltip('§aGrants Speed & Regeneration — and Botania\'s Gourmaryllis adores it!')
    .food(food => {
      food.nutrition(10)
      food.saturation(0.95)
      food.effect('minecraft:speed', 600, 0, 1.0)
      food.effect('minecraft:regeneration', 160, 0, 1.0)
    })

  event.create('verdant_ring')
    .displayName('§aRing of Verdant Roots')
    .rarity('uncommon')
    .glow(true)
    .tooltip('§2Chapter I Milestone — §7The Orrery controller borrows this ring; the sky keeps it at the very end.')

  // Commissioning & Whimsical Delight
  event.create('calibration_plate')
    .displayName('Orrery Calibration Plate')
    .tooltip('§7Run a safe commissioning cycle inside The Living Orrery to prove your FE & Source links work!')

  event.create('calibrated_plate')
    .displayName('§bCalibrated Resonance Plate')
    .rarity('uncommon')
    .glow(true)
    .tooltip('§aCommissioning verified! §7Reusable setup card for Weather Department Stormglass & Echo template rituals.')

  event.create('scientific_pebble')
    .displayName('§eA Scientifically Significant Pebble')
    .rarity('uncommon')
    .tooltip('§7The proud result of your first entirely controlled "calibration anomaly."')
    .tooltip('§bReusable calibration catalyst for Stage I Sky Ingots & Resonator Control-Group anomalies!')

  // Chapter 2: Arcane Currents & Living Alchemy
  event.create('source_bound_ingot')
    .displayName('Source-Bound Ingot')
    .tooltip('§dManasteel steeped in Ars Nouveau Source inside an Imbuement Chamber.')

  event.create('alchemical_catalyst')
    .displayName('Alchemical Catalyst')
    .tooltip('§5Harmonized bridge of Theurgy Mercury, Occultism Spirit, and Ars Source.')

  event.create('arcane_ring')
    .displayName('§dRing of Arcane Currents')
    .rarity('rare')
    .glow(true)
    .tooltip('§5Chapter II Milestone — §7Attunes The Living Orrery to Source & Spirit.')

  // Chapter 3: Pressure, Beams & Conduits
  event.create('pressurized_mana_plate')
    .displayName('Pressurized Mana-Steel Plate')
    .tooltip('§bForged by imploding Dark Steel and Manasteel inside a PneumaticCraft Pressure Chamber.')

  event.create('harmonic_circuit')
    .displayName('Harmonic Conduit Circuit')
    .tooltip('§3PneumaticCraft PCB wired with Ender IO Capacitors & Empowered Crystals.')

  event.create('blank_press_matrix')
    .displayName('Pressurized Blank Press Matrix')
    .tooltip('§bEngrave cheaply into any of the four AE2 Inscriber Presses!')

  event.create('pressure_ring')
    .displayName('§bRing of Harmonic Pressure')
    .rarity('rare')
    .glow(true)
    .tooltip('§3Chapter III Milestone — §7Balances pressure, beams, conduits, and Gaia\'s will.')

  // Chapter 4: Quantum Networks & The Forged Soul
  event.create('astral_stabilizer')
    .displayName('Astral Stabilizer')
    .rarity('rare')
    .glow(true)
    .tooltip('§9Forged 4 at a time inside the Hephaestus Forge from Bottled Darkness, Aureal, Souls, Iesnium & Convergence.')

  event.create('titans_seal')
    .displayName('§6Seal of the Fallen Titans')
    .rarity('epic')
    .glow(true)
    .maxStackSize(1)
    .tooltip('§cOne Flame, one Deep. Keep the Seal; spend the story!')
    .tooltip('§7Reusable key for Echo of the Cataclysm, Trial of the Astral Convergence & Crest forging.')

  event.create('cataclysmic_crest')
    .displayName('§6Crest of the Fallen Titans')
    .rarity('epic')
    .glow(true)
    .tooltip('§cTwo fallen Titans united — stamp into a safe Quantum Imprint before firing the Accelerator (also unlocks cheap Trial retries!).')

  event.create('quantum_imprint')
    .displayName('§bQuantum Trophy Imprint')
    .rarity('rare')
    .glow(true)
    .tooltip('§3Safe reproducible collision target for Oritech\'s Particle Accelerator (1,000 energy).')

  event.create('quantum_ring')
    .displayName('§3Ring of Quantum Convergence')
    .rarity('epic')
    .glow(true)
    .tooltip('§bChapter IV Milestone — §7Collided at relativistic speeds inside Oritech\'s Accelerator.')

  // Chapter 5 & Grand Finale
  event.create('astral_heart')
    .displayName('§dHeart of the Astral Convergence')
    .rarity('epic')
    .glow(true)
    .tooltip('§5Awarded exclusively by conquering the Trial of the Astral Convergence Gateway!')

  event.create('celestial_keystone')
    .displayName('§eCelestial Keystone')
    .rarity('epic')
    .glow(true)
    .tooltip('§6A Tier 4 Hephaestus Forge relic uniting Eternal Stella, Gaia, and the Astral Heart.')

  event.create('celestial_ring')
    .displayName('§eRing of Celestial Harmony')
    .rarity('epic')
    .glow(true)
    .tooltip('§6Chapter V Milestone — §7Agglomerated with Gaia II\'s Dice of Fate in 500,000 Mana.')

  event.create('seed_of_new_dawn')
    .displayName('§6§lThe Seed of a New Dawn')
    .rarity('epic')
    .glow(true)
    .maxStackSize(1)
    .tooltip('§e★ Pack Finale Trophy ★')
    .tooltip('§aBorn live inside the Awakened Living Orrery from every discipline you mastered.')
    .tooltip('§dReusable catalyst for Epilogue Creative Sandbox rewards!')

  // Exploration Treasure
  event.create('orrery_shard')
    .displayName("§eAstronomer's Orrery Shard")
    .rarity('uncommon')
    .glow(true)
    .tooltip('§7Recovered from dungeons, towers, temples & ruins across the world.')
    .tooltip('§bTransmute in Mana Pools, Spiritfire, or the Alchemical Resonator for rare treasures!')
})

StartupEvents.registry('block', event => {
  event.create('aurelia_clay_block')
    .displayName('Block of Aurelia Clay')
    .soundType('gravel')
    .hardness(1.0)
    .resistance(1.0)
    .tagBlock('minecraft:mineable/shovel')

  event.create('aurelia_heart')
    .displayName('§6Aurelia Refractory Heart')
    .soundType('stone')
    .hardness(2.5)
    .resistance(8.0)
    .requiresTool(true)
    .tagBlock('minecraft:mineable/pickaxe')

  event.create('orrery_casing')
    .displayName('Gilded Orrery Frame')
    .soundType('metal')
    .hardness(3.5)
    .resistance(12.0)
    .requiresTool(true)
    .tagBlock('minecraft:mineable/pickaxe')
})
