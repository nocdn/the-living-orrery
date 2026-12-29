// Experimental melee pass. Test separately from the corrective overlay.
// Preserve normal mining, item types, upgrades and every non-melee entry.
ItemEvents.modification(event => {
  const A = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
  const AM = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
  const OP = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
  const SG = Java.loadClass('net.minecraft.world.entity.EquipmentSlotGroup')
  const IA = Java.loadClass('net.minecraft.world.item.component.ItemAttributeModifiers')
  const RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
  const tune = (id, damage, speed) => {
    event.modify(id, item => {
      const builder = IA.builder()
      const list = item.getAttributeModifiers().modifiers()
      for (let i=0; i<list.size(); i++) {
        const entry = list.get(i)
        const kind = String(entry.attribute().getRegisteredName())
        if (kind !== 'minecraft:generic.attack_damage' && kind !== 'minecraft:generic.attack_speed') {
          builder.add(entry.attribute(), entry.modifier(), entry.slot())
        }
      }
      builder.add(A.ATTACK_DAMAGE, new AM(RL.withDefaultNamespace('base_attack_damage'), damage - 1, OP.ADD_VALUE), SG.MAINHAND)
      builder.add(A.ATTACK_SPEED, new AM(RL.withDefaultNamespace('base_attack_speed'), speed - 4, OP.ADD_VALUE), SG.MAINHAND)
      item.setAttributeModifiersWithTooltip(builder.build().modifiers())
    })
  }
  tune('justdirethings:ferricore_axe', 10.5, 1.0)
  tune('justdirethings:blazegold_axe', 11, 1.1)
  tune('justdirethings:celestigem_axe', 12, 1.2)
  tune('justdirethings:eclipsealloy_axe', 13, 1.3)
  tune('occultism:iesnium_butcher_knife', 8, 1.9)
  tune('botania:thunder_sword', 8, 1.8)
})
// IF computes modifiers per stack. Scale its exponential main-hand bonus only.
// Important: hurtEnemy has a separate fueled AoE calculation. This is not an AoE patch.
const OrreryAttr = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
const OrreryAM = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
const OrreryAdd = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation').ADD_VALUE
const OrreryMain = Java.loadClass('net.minecraft.world.entity.EquipmentSlotGroup').MAINHAND
const OrreryRL = Java.loadClass('net.minecraft.resources.ResourceLocation')
const OrreryHammerDamage = OrreryRL.parse('industrialforegoing:base_attack_damage')
const OrreryHammerSpeed = OrreryRL.parse('industrialforegoing:base_attack_speed')
const OrreryAxeDamage = OrreryRL.parse('minecraft:base_attack_damage')
const OrreryAxeSpeed = OrreryRL.parse('minecraft:base_attack_speed')
NativeEvents.onEvent('net.neoforged.neoforge.event.ItemAttributeModifierEvent', e => {
  const id = String(e.getItemStack().id)
  if (id === 'oritech:promethium_axe') {
    e.replaceModifier(OrreryAttr.ATTACK_DAMAGE, new OrreryAM(OrreryAxeDamage, 12, OrreryAdd), OrreryMain)
    e.replaceModifier(OrreryAttr.ATTACK_SPEED, new OrreryAM(OrreryAxeSpeed, -2.6, OrreryAdd), OrreryMain)
    return
  }
  if (id !== 'industrialforegoing:infinity_hammer') return
  const entries = e.getDefaultModifiers().modifiers()
  for (let i=0; i<entries.size(); i++) {
    let old = entries.get(i).modifier()
    if (!old.id().equals(OrreryHammerDamage)) continue
    let value = 10 + Math.min(6, Math.round(Math.log(Math.max(1, old.amount() - 10)) / Math.LN2))
    e.replaceModifier(OrreryAttr.ATTACK_DAMAGE, new OrreryAM(OrreryHammerDamage, value, OrreryAdd), OrreryMain)
    e.replaceModifier(OrreryAttr.ATTACK_SPEED, new OrreryAM(OrreryHammerSpeed, -2.95, OrreryAdd), OrreryMain)
    return
  }
})
