// The 1.4.1 Warden helmet hook tests a nullable stack override on NeoForge.
const OrreryEffects = Java.loadClass('net.minecraft.world.effect.MobEffects')
const OrrerySlot = Java.loadClass('net.minecraft.world.entity.EquipmentSlot')
PlayerEvents.tick(e => {
  const wearer = e.player
  if (wearer.tickCount % 5 !== 0 || wearer.getItemBySlot(OrrerySlot.HEAD).id !== 'deeperdarker:warden_helmet') return
  if (wearer.hasEffect(OrreryEffects.DARKNESS)) wearer.removeEffect(OrreryEffects.DARKNESS)
  if (wearer.hasEffect(OrreryEffects.BLINDNESS)) wearer.removeEffect(OrreryEffects.BLINDNESS)
})
