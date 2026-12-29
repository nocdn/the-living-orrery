// =============================================================================
// Balanced Parallel Gear Tiers (Startup ItemEvents.modification — KubeJS 2101)
// Harmonizes armor defense/toughness across 4 clear parallel tiers so players
// can pick ANY playstyle (Botania, JDT, Oritech, Deeper & Darker, Nature's Aura,
// Forbidden & Arcanus, Cataclysm) without immortal outliers OR paper suits!
// Preserves all non-armor modifiers (e.g., Oritech Exo movement/flying speed!).
// =============================================================================

const $Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
const $AttributeModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
const $Operation = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
const $EquipmentSlotGroup = Java.loadClass('net.minecraft.world.entity.EquipmentSlotGroup')
const $ItemAttributeModifiers = Java.loadClass('net.minecraft.world.item.component.ItemAttributeModifiers')
const $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

const SLOT_META = {
  head:  { group: $EquipmentSlotGroup.HEAD,  id: $ResourceLocation.withDefaultNamespace('armor.helmet') },
  chest: { group: $EquipmentSlotGroup.CHEST, id: $ResourceLocation.withDefaultNamespace('armor.chestplate') },
  legs:  { group: $EquipmentSlotGroup.LEGS,  id: $ResourceLocation.withDefaultNamespace('armor.leggings') },
  feet:  { group: $EquipmentSlotGroup.FEET,  id: $ResourceLocation.withDefaultNamespace('armor.boots') }
}

const ARMOR_ATTR_IDS = new Set([
  'minecraft:generic.armor',
  'minecraft:generic.armor_toughness',
  'minecraft:generic.knockback_resistance'
])

ItemEvents.modification(event => {
  const tunePiece = (itemId, slotKey, armor, toughness, kb) => {
    if (!Item.exists(itemId)) return
    const meta = SLOT_META[slotKey]
    event.modify(itemId, item => {
      // These two classes implement gear perks in the default modifier fallback.
      // Read the item hook on a fresh stack, never bake event-driven FE state into defaults.
      let existing = item.getAttributeModifiers()
      if (itemId === 'oritech:exo_leggings' || itemId.startsWith('botania:elementium_')) {
        const stack = Item.of(itemId)
        existing = stack.getItem().getDefaultAttributeModifiers(stack)
      }
      const builder = $ItemAttributeModifiers.builder()
      if (existing != null) {
        const list = existing.modifiers()
        for (let i = 0; i < list.size(); i++) {
          let entry = list.get(i)
          let attrKey = entry.attribute().getRegisteredName()
          if (!ARMOR_ATTR_IDS.has(String(attrKey))) {
            builder.add(entry.attribute(), entry.modifier(), entry.slot())
          }
        }
      }
      if (armor > 0) {
        builder.add($Attributes.ARMOR, new $AttributeModifier(meta.id, armor, $Operation.ADD_VALUE), meta.group)
      }
      if (toughness > 0) {
        builder.add($Attributes.ARMOR_TOUGHNESS, new $AttributeModifier(meta.id, toughness, $Operation.ADD_VALUE), meta.group)
      }
      if (kb > 0) {
        builder.add($Attributes.KNOCKBACK_RESISTANCE, new $AttributeModifier(meta.id, kb, $Operation.ADD_VALUE), meta.group)
      }
      item.setAttributeModifiersWithTooltip(builder.build().modifiers())
    })
  }

  const tuneSet = (ids, defenses, toughness, kb) => {
    // ids = [helmet, chestplate, leggings, boots], defenses = [h, c, l, b]
    const slots = ['head', 'chest', 'legs', 'feet']
    for (let i = 0; i < 4; i++) {
      if (ids[i]) tunePiece(ids[i], slots[i], defenses[i], toughness, kb)
    }
  }

  // ---------------------------------------------------------------------------
  // TIER II — ARCANE VANGUARD (18-20 total armor, 1.0-2.0 toughness)
  // ---------------------------------------------------------------------------
  // Botania Elementium: gently buffed 15 -> 18 (+1.0 toughness) so it's a real Tier II upgrade!
  tuneSet(
    ['botania:elementium_helmet', 'botania:elementium_chestplate', 'botania:elementium_leggings', 'botania:elementium_boots'],
    [3, 7, 5, 3], 1.0, 0.0
  )
  // JDT Blazegold: gently buffed 15 -> 18 (+1.5 toughness) to bridge Ferricore -> Celestigem cleanly!
  tuneSet(
    ['justdirethings:blazegold_helmet', 'justdirethings:blazegold_chestplate', 'justdirethings:blazegold_leggings', 'justdirethings:blazegold_boots'],
    [3, 7, 5, 3], 1.5, 0.0
  )

  // ---------------------------------------------------------------------------
  // TIER III — TITAN-SLAYER (22-24 total armor, 2.5-3.5 toughness)
  // ---------------------------------------------------------------------------
  // Botania Terrasteel: 20 -> 23 (+3.0 toughness, 0.1 KB)
  tuneSet(
    ['botania:terrasteel_helmet', 'botania:terrasteel_chestplate', 'botania:terrasteel_leggings', 'botania:terrasteel_boots'],
    [4, 8, 7, 4], 3.0, 0.1
  )
  // JDT Celestigem: 20 -> 22 (+2.5 toughness, 0.05 KB)
  tuneSet(
    ['justdirethings:celestigem_helmet', 'justdirethings:celestigem_chestplate', 'justdirethings:celestigem_leggings', 'justdirethings:celestigem_boots'],
    [3, 8, 7, 4], 2.5, 0.05
  )
  // Oritech Exo-Suit (+ Exo-Jetpack!): buffed from Iron 15 -> 22 (+2.5 toughness, 0.05 KB) while keeping speed & night vision!
  tuneSet(
    ['oritech:exo_helmet', 'oritech:exo_chestplate', 'oritech:exo_leggings', 'oritech:exo_boots'],
    [3, 8, 7, 4], 2.5, 0.05
  )
  tunePiece('oritech:exo_jetpack', 'chest', 8, 2.5, 0.05)
  tunePiece('oritech:jetpack_exo_elytra', 'chest', 8, 2.5, 0.05)
  // Nature's Aura Depth Armor: 20 -> 23 (+3.0 toughness, retains 0.25/piece KB anchor!)
  tuneSet(
    ['naturesaura:depth_helmet', 'naturesaura:depth_chest', 'naturesaura:depth_pants', 'naturesaura:depth_shoes'],
    [4, 8, 7, 4], 3.0, 0.25
  )
  // Deeper & Darker Warden Armor: stays 24 armor, slightly harmonized toughness 4.0 -> 3.5 (0.1 KB)
  tuneSet(
    ['deeperdarker:warden_helmet', 'deeperdarker:warden_chestplate', 'deeperdarker:warden_leggings', 'deeperdarker:warden_boots'],
    [4, 9, 7, 4], 3.5, 0.1
  )
  // Forbidden & Arcanus Draco Arcanus: rebalanced from OP 30 -> 24 (+3.0 toughness, 0.1 KB) so it sits cleanly in Tier III!
  tuneSet(
    ['forbidden_arcanus:draco_arcanus_helmet', 'forbidden_arcanus:draco_arcanus_chestplate', 'forbidden_arcanus:draco_arcanus_leggings', 'forbidden_arcanus:draco_arcanus_boots'],
    [4, 9, 7, 4], 3.0, 0.1
  )

  // ---------------------------------------------------------------------------
  // TIER IV — ASCENDANT PINNACLE (25-28 total armor, 3.5-4.0 toughness)
  // ---------------------------------------------------------------------------
  // JDT Eclipse Alloy: buffed 20 -> 25 (+3.5 toughness, 0.1 KB) so picking utility/flight doesn't mean wearing paper!
  tuneSet(
    ['justdirethings:eclipsealloy_helmet', 'justdirethings:eclipsealloy_chestplate', 'justdirethings:eclipsealloy_leggings', 'justdirethings:eclipsealloy_boots'],
    [4, 9, 8, 4], 3.5, 0.1
  )
  // Cataclysm Cursium Armor: 28 -> 26 (+3.5 toughness, 0.1 KB) — agile ghost-dodge apex
  tuneSet(
    ['cataclysm:cursium_helmet', 'cataclysm:cursium_chestplate', 'cataclysm:cursium_leggings', 'cataclysm:cursium_boots'],
    [5, 9, 7, 5], 3.5, 0.1
  )
  // Forbidden & Arcanus Tyr Armor: rebalanced from immortal 37 -> 27 (+4.0 toughness, 0.1 KB) — Hephaestus apex peer!
  tuneSet(
    ['forbidden_arcanus:tyr_helmet', 'forbidden_arcanus:tyr_chestplate', 'forbidden_arcanus:tyr_leggings', 'forbidden_arcanus:tyr_boots'],
    [5, 10, 7, 5], 4.0, 0.1
  )
  // Cataclysm Ignitium Armor (+ Elytra Chestplate): gently rebalanced 32 -> 28 (+4.0 toughness, 0.15 KB) — top tank peer!
  tuneSet(
    ['cataclysm:ignitium_helmet', 'cataclysm:ignitium_chestplate', 'cataclysm:ignitium_leggings', 'cataclysm:ignitium_boots'],
    [5, 10, 8, 5], 4.0, 0.15
  )
  tunePiece('cataclysm:ignitium_elytra_chestplate', 'chest', 10, 4.0, 0.15)
})
